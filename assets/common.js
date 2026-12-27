/* Shared by every page: menu, booking clicks, illustrations, and visit counting.
   Visit counting stays off until NX_COUNTER holds our GoatCounter address, e.g. "https://CODE.goatcounter.com/count". It uses no cookies. */
const NX_COUNTER="";
let nxLast="";
function nxSend(o){if(window.goatcounter&&goatcounter.count)goatcounter.count(o);else if(NX_COUNTER)(window.nxQ=window.nxQ||[]).push(o)}
function nxTrack(n){nxSend({path:n,title:n,event:true})}
function nxView(h){const p=location.pathname+(h&&h!=="home"?"#"+h:"");if(p!==nxLast){nxLast=p;nxSend({path:p})}}
if(NX_COUNTER){window.goatcounter={no_onload:true,endpoint:NX_COUNTER};const s=document.createElement("script");s.async=true;s.src="https://gc.zgo.at/count.js";s.onload=()=>(window.nxQ||[]).splice(0).forEach(nxSend);document.head.append(s)}
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest('a[href*="cal.com"]');if(a)nxTrack("book-click")});
if(window.NX&&!document.getElementById("defs"))document.body.insertAdjacentHTML("afterbegin",'<svg id="defs" width="0" height="0" style="position:absolute" aria-hidden="true">'+NX.DEFS+'</svg>');
if(window.NX)document.querySelectorAll("svg[data-scene]").forEach(s=>{s.innerHTML=NX[s.dataset.scene](1.5,s.dataset.ok?{ok:1}:{})});
if(document.body.dataset.sub){nxView("");const m=document.getElementById("menuBtn"),l=document.getElementById("links");m.onclick=()=>m.setAttribute("aria-expanded",l.classList.toggle("open"))}
