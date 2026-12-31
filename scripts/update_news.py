#!/usr/bin/env python3
"""Rebuilds the headline list on /news/ from public RSS feeds. Runs daily from GitHub Actions.

Shows only the headline, outlet, date and link. If one feed is down, its last good
headlines stay. If every feed is down, nothing changes and the run fails.
To change sources or topics, edit SOURCES and the word lists below.
"""
import datetime as dt
import html
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent
PAGE, STATE = ROOT / "news/index.html", ROOT / "news/feed.json"
START, END = "<!-- headlines:start -->", "<!-- headlines:end -->"
ET_ZONE = ZoneInfo("America/New_York")
MAX_TOTAL, MAX_PER_SOURCE, MAX_AGE_DAYS, MIN_TOTAL = 10, 4, 30, 3

AI = r"\bA\.?I\b|chatbot|chatgpt|openai|gemini|claude|copilot"
OWNER = AI + r"|\breviews?\b|google (business|ads|maps)|\blocal (search|seo|business)|missed calls?|receptionist|\bscams?\b"
# TechCrunch covers all of tech, so keep to tools people use, prices and safety.
TOOLS = (r"chatgpt|claude|gemini|copilot|chatbot|google|\bvoice\b|\bphone|\bcalls?\b|small business|\bscams?\b|"
         r"cheaper|pric(e|ier|ing)|security|works with|customer|review|receptionist|hackers?")
SCAM = (r"business|warranty|contractor|repair|\bhome\b(?! scams)|review|\bA\.?I\b|invoice|voice|phone|robocall|"
        r"\btexts?\b|\bfees?\b|energy|solar|pretending|impersonat")
# Topics that don't belong on a page for shop owners.
SKIP = re.compile(r"\b(trump|biden|republicans?|democrats?|congress|election|border|war|military|weapons?|deaths?|dead|"
                  r"dies|kill\w*|murder\w*|suicid\w*|sex\w*|porn\w*|nud\w*|abus\w*|rape\w*|shooting|sponsored|webinar|"
                  r"podcast|newsletter|disrupt|crypto\w*|korean?|china|chinese|medical|lawsuit|sues|raises|valuation|"
                  r"funding|startups?|founders|investors?|ipo|robots?|chips?|scoops|federal|capitalist|santa|christmas|"
                  r"wordpress|mueller|algorithms?|tuples|ppc|seos?|crowdfunding|charit\w+|passport|work-from-home|"
                  r"job scams|seasonal work|shoppers)\b", re.I)

SOURCES = [  # name, feed, allowed link host, words a headline must contain (None = any), icon
    ("TechCrunch", "https://techcrunch.com/category/artificial-intelligence/feed/", "techcrunch.com", TOOLS, "bolt"),
    ("Small Business Trends", "https://smallbiztrends.com/feed", "smallbiztrends.com", OWNER, "doc"),
    ("Search Engine Journal", "https://www.searchenginejournal.com/feed/", "searchenginejournal.com", OWNER, "star"),
    ("FTC Consumer Alerts", "https://consumer.ftc.gov/blog/gd-rss.xml", "ftc.gov", SCAM, "lock"),
]
ICONS = {
    "bolt": '<path d="M27 4L10 27h13l-3 17 18-25H25z"/>',
    "doc": '<path d="M10 5h19l9 9v29H10z"/><path d="M17 22h14M17 29h14M17 36h9"/>',
    "star": '<path d="M24 5l6 13 14 1-11 9 4 15-13-8-13 8 4-15-11-9 14-1z"/>',
    "lock": '<path d="M9 21h30v22H9zM15 21v-7a9 9 0 0 1 18 0v7"/><path d="M24 29v6"/>',
}


def fetch(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (compatible; LINexusNews/1.0; +https://linexusai.tech/news/)",
        "Accept": "application/rss+xml, application/xml, text/xml"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read(8_000_000)


def when(text):
    text = (text or "").strip()
    try:
        d = parsedate_to_datetime(text)
        return d if d.tzinfo else d.replace(tzinfo=dt.timezone.utc)
    except (TypeError, ValueError):
        pass
    try:  # the FTC writes "December 21, 2026 | 11:19AM"
        return dt.datetime.strptime(re.sub(r"\s+", " ", text), "%B %d, %Y | %I:%M%p").replace(tzinfo=ET_ZONE)
    except ValueError:
        return None


def good_link(url, host):
    p = urlsplit(url)
    return p.scheme == "https" and p.hostname and (p.hostname == host or p.hostname.endswith("." + host))


def wanted(title, words):
    return not SKIP.search(title) and (not words or re.search(words, title, re.I))


def merge(new, old, words, now):
    """Keep earlier good stories until they age out, since feeds only list the newest few."""
    links, out = set(), []
    for i in new + old:
        recent = now - dt.datetime.fromisoformat(i["date"]) < dt.timedelta(days=MAX_AGE_DAYS)
        if i["link"] not in links and recent and wanted(i["title"], words):
            links.add(i["link"])
            out.append(i)
    return out


def parse(raw, name, host, words):
    out = []
    items = list(ET.fromstring(raw).iter("item"))
    if not items:
        raise ValueError("no stories in feed")
    for it in items:
        # Some feeds put markup or double-escaped characters in titles.
        title = re.sub(r"<[^>]+>", "", html.unescape(it.findtext("title") or ""))
        title = re.sub(r"\s+", " ", title).strip()
        title = re.sub(r"\s+via @\w+.*$", "", title)  # drop "via @outlet, @author"
        link, date = (it.findtext("link") or "").strip(), when(it.findtext("pubDate"))
        if not title or len(title) > 200 or not date or not good_link(link, host):
            continue
        if not wanted(title, words):
            continue
        out.append({"title": title, "link": link, "source": name, "date": date.isoformat()})
    return out


def pick(by_source, now):
    chosen, seen = [], set()
    for items in by_source.values():
        n = 0
        for i in sorted(items, key=lambda i: dt.datetime.fromisoformat(i["date"]), reverse=True):
            age = now - dt.datetime.fromisoformat(i["date"])
            key = re.sub(r"\W+", "", i["title"].lower())
            if n >= MAX_PER_SOURCE or key in seen or not dt.timedelta(days=-1) < age < dt.timedelta(days=MAX_AGE_DAYS):
                continue
            seen.add(key)
            chosen.append(i)
            n += 1
    chosen.sort(key=lambda i: dt.datetime.fromisoformat(i["date"]), reverse=True)
    return chosen[:MAX_TOTAL]


def nice(d):
    d = d.astimezone(ET_ZONE)
    return f"{d:%B} {d.day}, {d.year}"


def render(items):
    icon = {s[0]: ICONS[s[4]] for s in SOURCES}
    return "\n".join(
        f'<div><svg class="ic" viewBox="0 0 48 48" aria-hidden="true">{icon[i["source"]]}</svg>'
        f'<h3><a href="{html.escape(i["link"])}" target="_blank" rel="noopener">{html.escape(i["title"])}</a></h3>'
        f'<p class="w">{html.escape(i["source"])}<br>{nice(dt.datetime.fromisoformat(i["date"]))}</p></div>'
        for i in items)


def main():
    now = dt.datetime.now(dt.timezone.utc)
    state = json.loads(STATE.read_text("utf-8")) if STATE.exists() else {}
    by_source, worked = {}, 0
    for name, url, host, words, _ in SOURCES:
        old = state.get(name, [])
        try:
            by_source[name] = merge(parse(fetch(url), name, host, words), old, words, now)
            worked += 1
            print(f"{name}: {len(by_source[name])} usable headlines")
        except Exception as e:  # one bad feed must not stop the rest
            by_source[name] = merge([], old, words, now)
            print(f"::warning::{name} failed ({e}); keeping its last good headlines")
    items = pick(by_source, now)
    if not worked or len(items) < MIN_TOTAL:
        sys.exit(f"{worked} feeds worked and {len(items)} headlines were usable, so the page was left alone")
    page = PAGE.read_text("utf-8")
    if page.count(START) != 1 or page.count(END) != 1:
        sys.exit("headline markers are missing from news/index.html")
    head, rest = page.split(START)
    page = f"{head}{START}\n{render(items)}\n{END}{rest.split(END)[1]}"
    page, n = re.subn(r'(<span id="checked">)[^<]*', lambda m: m[1] + nice(now), page)
    if n != 1:
        sys.exit("date marker is missing from news/index.html")
    PAGE.write_text(page, "utf-8")
    STATE.write_text(json.dumps(by_source, indent=1, ensure_ascii=False) + "\n", "utf-8")
    print(f"wrote {len(items)} headlines")


if __name__ == "__main__":
    main()
