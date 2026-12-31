/* LI Nexus AI 3D logo stage. Geometry and colours are traced from the logo picture. */
function NexusStage(holder,opt){
  var G=opt.geo,T=THREE,D=11.5,U=130,lite=!!opt.lite;
  function X(x){return (x-768)/U}function Y(y){return (326-y)/U}
  var scene=new T.Scene();scene.background=new T.Color(0x151412);
  var cam=new T.PerspectiveCamera(40,1,.1,120);
  var R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:!!opt.film});
  R.setPixelRatio(opt.ratio||Math.min(window.devicePixelRatio||1,1.75));
  R.toneMapping=T.NoToneMapping;holder.appendChild(R.domElement);
  var tex=new T.TextureLoader().load(opt.tex,opt.onload);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
  var root=new T.Group(),logo=new T.Group();scene.add(root);root.add(logo);
  var uv=G.uv;
  function UVx(x){return (x-uv[0])/uv[2]}function UVy(y){return 1-(y-uv[1])/uv[3]}
  var uS={value:-3},uFlash={value:0};
  var cs="\n#include <colorspace_fragment>\n";
  function capMat(dim){return new T.ShaderMaterial({uniforms:{m:{value:tex},s:uS,f:uFlash,d:{value:dim}},side:T.DoubleSide,
    vertexShader:"varying vec2 u;varying vec3 p;void main(){u=uv;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader:"uniform sampler2D m;uniform float s,f,d;varying vec2 u;varying vec3 p;void main(){vec3 c=texture2D(m,u).rgb*d;float b=exp(-pow((p.x+p.y*.45-s)*3.2,2.));c+=(c*.9+vec3(.14,.1,.08))*b*.8*d;c+=f*vec3(1.,.72,.62);gl_FragColor=vec4(c,1.);"+cs+"}"})}
  var front=capMat(1),back=capMat(.55);
  var side=new T.MeshBasicMaterial({map:tex,vertexColors:true,side:T.DoubleSide});
  var pieces={},zOf={A:.07,B:0,C:0,D:0,E:0},from={A:[-7,3,6,1.6],B:[3,7,-5,-2],C:[-6,-5,3,2.4],D:[7,-3,5,-1.8],E:[-2,-7,-4,2]};
  Object.keys(G.p).forEach(function(k){
    var P=G.p[k],s=new T.Shape(),g=new T.Group(),dep=.46;
    P.forEach(function(q,i){s[i?"lineTo":"moveTo"](X(q[0]),Y(q[1]))});
    var sg=new T.ShapeGeometry(s),po=sg.attributes.position,uvA=sg.attributes.uv;
    for(var i=0;i<po.count;i++)uvA.setXY(i,UVx(po.getX(i)*U+768),UVy(326-po.getY(i)*U));
    var f=new T.Mesh(sg,front);f.position.z=zOf[k];g.add(f);
    var b=new T.Mesh(sg,back);b.position.z=zOf[k]-dep;g.add(b);
    var v=[],c=[],t=[],cx=0,cy=0;
    for(i=0;i<P.length;i++){var a=P[i],n=P[(i+1)%P.length],L=Math.hypot(n[0]-a[0],n[1]-a[1]),N=Math.max(1,Math.round(L/25));
      var lx=-(n[1]-a[1])/L,ly=(n[0]-a[0])/L,sh=.62+.38*Math.abs(ly);
      for(var j=0;j<N;j++){var p0=[a[0]+(n[0]-a[0])*j/N,a[1]+(n[1]-a[1])*j/N],p1=[a[0]+(n[0]-a[0])*(j+1)/N,a[1]+(n[1]-a[1])*(j+1)/N];
        [[p0,0],[p1,0],[p1,1],[p0,0],[p1,1],[p0,1]].forEach(function(q){v.push(X(q[0][0]),Y(q[0][1]),zOf[k]-q[1]*dep);
          t.push(UVx(q[0][0]),UVy(q[0][1]));var m=q[1]?.05:.6*sh;c.push(m,m*.9,m*.84)})}}
    var q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(v,3));q.setAttribute("uv",new T.Float32BufferAttribute(t,2));q.setAttribute("color",new T.Float32BufferAttribute(c,3));
    g.add(new T.Mesh(q,side));logo.add(g);pieces[k]=g;
  });
  /* orbit: depth comes from tilting the drawn ellipse into 3D, corrected so the front view matches the picture */
  function orb(x,y){var pz=((x-735)*.504+(y-310)*.863)/U*1.75;var k=(D-pz)/D;return new T.Vector3(X(x)*k,Y(y)*k,pz)}
  var orbit=new T.Group();logo.add(orbit);
  function lin(c){var o=new T.Color().setRGB(c[0],c[1],c[2],T.SRGBColorSpace);return[o.r,o.g,o.b]}
  var cW=lin([.965,.957,.937]),cC=lin([.91,.6,.54]),cB=lin([.784,.196,.149]);
  Object.keys(G.s).forEach(function(k){
    var O=G.s[k][0],I=G.s[k][1],n=O.length,M=10,v=[],c=[],ix=[];
    for(var i=0;i<n;i++){var a=orb(O[i][0],O[i][1]),b=orb(I[i][0],I[i][1]),m=a.clone().add(b).multiplyScalar(.5),h=a.clone().sub(b).multiplyScalar(.5),w=h.length();
      var e=Math.min(1,Math.min(i,n-1-i)/(n*.32));
      for(var j=0;j<M;j++){var th=j/M*Math.PI*2,ca=Math.cos(th),p=m.clone().addScaledVector(h,ca);p.z+=Math.sin(th)*w*.8;v.push(p.x,p.y,p.z);
        var wt=Math.max(0,Math.min(1,(ca+.15)*1.3))*e;for(var q=0;q<3;q++){var base=cB[q]*(1-e)+cC[q]*e;c.push(base*(1-wt)+cW[q]*wt)}}
      if(i)for(j=0;j<M;j++){var A=(i-1)*M+j,B=(i-1)*M+(j+1)%M;ix.push(A,B,A+M,B,B+M,A+M)}}
    var g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(v,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.setIndex(ix);
    orbit.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
  });
  G.t.forEach(function(L){var c=new T.CatmullRomCurve3(L.map(function(p){return orb(p[0],p[1])}));
    orbit.add(new T.Mesh(new T.TubeGeometry(c,80,.006,5),new T.MeshBasicMaterial({color:0xc83226,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false})))});
  var mid=function(k){return G.s[k][0].map(function(p,i){return[(p[0]+G.s[k][1][i][0])/2,(p[1]+G.s[k][1][i][1])/2]}).filter(function(_,i){return i%9===4})};
  var loop=new T.CatmullRomCurve3(mid("R").concat(mid("L").reverse()).map(function(p){return orb(p[0],p[1])}),true);
  orbit.add(new T.Mesh(new T.TubeGeometry(loop,200,.004,4,true),new T.MeshBasicMaterial({color:0x8a2018,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false})));
  function dot(st){var c=document.createElement("canvas");c.width=c.height=128;var g=c.getContext("2d"),r=g.createRadialGradient(64,64,0,64,64,64);st.forEach(function(s){r.addColorStop(s[0],s[1])});g.fillStyle=r;g.fillRect(0,0,128,128);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
  var dT=dot([[0,"rgba(255,255,255,1)"],[.18,"rgba(246,190,178,.95)"],[.45,"rgba(200,50,38,.4)"],[1,"rgba(200,50,38,0)"]]),gT=dot([[0,"rgba(200,50,38,.5)"],[.4,"rgba(160,36,26,.2)"],[1,"rgba(120,24,16,0)"]]);
  function spr(t,s,o){var m=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,opacity:o==null?1:o,blending:T.AdditiveBlending,depthWrite:false}));m.scale.set(s,s,1);return m}
  var comets=[];for(var i=0;i<3;i++)for(var j=0;j<(lite?10:22);j++){var sp=spr(dT,.34*(1-j/24),(1-j/22)*.7);sp.userData=[i/3,j*.0026];comets.push(sp);orbit.add(sp)}
  /* circuit traces, as drawn left and right of the mark */
  var circ=new T.Group();root.add(circ);var pulses=[];
  G.c.forEach(function(L,li){
    var a=lin([.62,.59,.55]),b=lin([.36,.34,.31]),v=[],c=[];
    for(var i=1;i<L.length;i++){var p=L[i-1],q=L[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=-(q[1]-p[1])/l*1.7,ny=(q[0]-p[0])/l*1.7,k0=(i-1)/(L.length-1),k1=i/(L.length-1);
      if(L.length===2){k0=0;k1=2.2}
      [[p,1,k0],[q,1,k1],[q,-1,k1],[p,1,k0],[q,-1,k1],[p,-1,k0]].forEach(function(z){v.push(X(z[0][0]+nx*z[1]),Y(z[0][1]+ny*z[1]),0);for(var q=0;q<3;q++)c.push(Math.max(0,a[q]*(1-z[2])+b[q]*z[2]))})}
    var g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(v,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));
    circ.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false})));
    var s=spr(dT,li===1||li===4?.3:.25);s.position.set(X(L[0][0]),Y(L[0][1]),.01);if(li<7)circ.add(s);
    var cu=new T.CurvePath();for(i=1;i<L.length;i++)cu.add(new T.LineCurve3(new T.Vector3(X(L[i-1][0]),Y(L[i-1][1]),.02),new T.Vector3(X(L[i][0]),Y(L[i][1]),.02)));
    for(i=0;i<2;i++){var z=spr(dT,.2);z.userData=[cu,li*.37+i*.5];pulses.push(z);circ.add(z)}
  });
  circ.position.z=-.3;
  var halo=spr(gT,9.5,.5);halo.position.z=-2;root.add(halo);
  /* world: hex tunnel, circuit floor, data dust */
  var tun=new T.Group();scene.add(tun);var hx=[];
  function hexLine(r,w){var s=new T.Shape(),h=new T.Path(),i,a;for(i=0;i<6;i++){a=Math.PI/2+i*Math.PI/3;s[i?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r);h[i?"lineTo":"moveTo"](Math.cos(a)*(r-w),Math.sin(a)*(r-w))}s.closePath();h.closePath();s.holes.push(h);return new T.ShapeGeometry(s)}
  var hg=hexLine(8.2,.07),N=9;
  for(i=0;i<N;i++){var h=new T.Mesh(hg,new T.MeshBasicMaterial({color:0x746f66,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));tun.add(h);hx.push(h)}
  var floorM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0}},
    vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader:"varying vec2 p;uniform float t;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}void main(){vec2 g=p*.9;vec2 id=floor(g),f=abs(fract(g)-.5);vec2 w=fwidth(g);float lx=1.-smoothstep(0.,w.x*1.4,.5-f.x),ly=1.-smoothstep(0.,w.y*1.4,.5-f.y);float r=length(p);float fade=exp(-r*.075);float tr=0.;float lane=floor(g.x+.5);float sp=2.+4.*h(vec2(lane,1.));float y=fract((g.y+t*sp)*.06+h(vec2(lane,7.)));tr=lx*pow(y,14.)*step(.45,h(vec2(lane,3.)));float ring=exp(-pow((r-mod(t*3.2,26.))*.9,2.))*(lx+ly)*.5;vec3 c=vec3(.2,.185,.165)*(lx+ly)*.35+vec3(.85,.2,.14)*tr*1.6+vec3(.6,.13,.09)*ring;gl_FragColor=vec4(c*fade,1.);}"});
  var floor=new T.Mesh(new T.PlaneGeometry(90,90),floorM);floor.rotation.x=-Math.PI/2;floor.position.y=-4.6;scene.add(floor);
  var cn=lite?500:1100,pp=new Float32Array(cn*3),seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  for(i=0;i<cn;i++){var an=rnd()*6.283,rr=3.4+rnd()*11;pp[i*3]=Math.cos(an)*rr;pp[i*3+1]=Math.sin(an)*rr*.75;pp[i*3+2]=rnd()*44-36}
  var pg=new T.BufferGeometry();pg.setAttribute("position",new T.BufferAttribute(pp,3));
  var dust=new T.Points(pg,new T.PointsMaterial({size:.1,map:dT,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xb8b1a5,opacity:.8}));scene.add(dust);
  var comp=new T.EffectComposer(R,new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4}));comp.addPass(new T.RenderPass(scene,cam));
  var bloom=new T.UnrealBloomPass(new T.Vector2(256,256),.06,.35,.25);comp.addPass(bloom);comp.addPass(new T.OutputPass());
  var S={rx:0,ry:0,asm:1,dolly:0,y:0,zoom:1,world:1,wide:9.4,tall:4.7};
  S.dom=R.domElement;S.logo=logo;
  S.resize=function(){var w=holder.clientWidth||1,h=holder.clientHeight||1;R.setSize(w,h,false);R.domElement.style.width="100%";R.domElement.style.height="100%";comp.setPixelRatio(R.getPixelRatio());comp.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();S.dirty=1};
  S.setRatio=function(r){R.setPixelRatio(r);S.resize()};
  S.mount=function(el){holder=el;el.appendChild(R.domElement);S.resize()};
  function ez(x){x=Math.max(0,Math.min(1,x));return 1-Math.pow(1-x,4)}
  S.render=function(t){
    /* fit: show the whole mark with its orbit; circuits run off the sides on narrow screens */
    var th=Math.tan(20*Math.PI/180),need=Math.max(S.tall/(2*th),(cam.aspect>1.15?S.wide:5.9)/(2*th*cam.aspect));
    var z=Math.max(D*.55,need)/S.zoom;cam.position.set(0,0,z*(1-S.dolly));cam.lookAt(0,0,-50);
    root.position.y=S.y*z*th;logo.rotation.set(S.rx,S.ry,0);circ.rotation.set(S.rx*.35,S.ry*.3,0);
    var k=0;Object.keys(pieces).forEach(function(n){var e=ez(S.asm*1.7-k*.13),f=from[n],g=pieces[n],r=1-e;g.position.set(f[0]*r,f[1]*r,f[2]*r);g.rotation.set(r*f[3],r*f[3]*1.3,r*f[3]*.6);k++});
    var oa=ez((S.asm-.55)/.4);orbit.scale.setScalar(.4+.6*oa);orbit.rotation.z=(1-oa)*-2.4;orbit.visible=oa>.01;circ.scale.x=Math.max(.001,oa);
    uFlash.value=Math.max(0,1-Math.abs(S.asm-.74)/.12)*.55*(S.asm<1?1:0);
    uS.value=((t*.62)%4.6)*2.6-5+S.ry*2;
    comets.forEach(function(s){s.position.copy(loop.getPointAt(((s.userData[0]+t*.085-s.userData[1])%1+1)%1))});
    pulses.forEach(function(s){var u=(t*.33+s.userData[1])%1;s.position.copy(s.userData[0].getPoint(u));s.material.opacity=Math.sin(u*Math.PI)});
    hx.forEach(function(h,i){var u=((i/N+t*.022)%1);h.position.z=-40+u*46;h.rotation.z=t*.03+(i%2?.05:-.05);h.material.opacity=.34*Math.sin(u*Math.PI)*S.world});
    dust.position.z=(t*.35)%6;dust.material.opacity=.8*S.world;floorM.uniforms.t.value=t;floor.visible=S.world>.02;
    halo.material.opacity=(.27+Math.sin(t*1.4)*.05)*(.3+.7*oa);
    comp.render();
  };
  S.resize();return S;
}
