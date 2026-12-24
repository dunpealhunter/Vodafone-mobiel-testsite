/* 3D-animatie: simkaart plaatsen. Gebruik: SimAnim(element, merk).
   Een model toevoegen: zet een regel in MODELLEN.
   rand: L/R/B/T (links, rechts, onder, boven; scherm naar je toe). pos: plek langs die rand, 0-1 (van boven of van links).
   goud: 1 = goudkleurige kant naar het scherm, -1 = naar de achterkant. diep: 1 = schuine hoek aan de binnenkant van de lade. */
window.SimAnim=(()=>{
const IK=[['L',.22,7],['L',.302,10.4],['L',.383,10.4],['R',.33,17]],IO=[['L',.154,7],['L',.243,10.4],['L',.332,10.4],['R',.33,17]],AS=[['R',.25,20],['R',.385,11]],AP=[['R',.30,10],['R',.45,20]];
const MODELLEN={
iphone:[
 {n:'iPhone 15 t/m 18',rand:'L',pos:.565,goud:1,kn:IK,cam:'eil',p:'Linkerkant, net onder de volumeknoppen.'},
 {n:'iPhone 12 en 13',rand:'L',pos:.77,goud:1,kn:IO,cam:'noot',p:'Linkerkant, laag: ruim onder de volumeknoppen.'},
 {n:'iPhone 11 en XR',rand:'R',pos:.73,goud:-1,kn:IO,cam:'noot',p:'Rechterkant, laag: ruim onder de aan-uitknop.'},
 {n:'iPhone X, XS en 11 Pro',rand:'R',pos:.49,goud:-1,kn:IO,cam:'noot',p:'Rechterkant, halverwege: onder de aan-uitknop.'}],
samsung:[
 {n:'S21 t/m S26, A36, A56',rand:'B',pos:.235,goud:1,diep:1,kn:AS,cam:'gat',mic:1,r:10,kl:0x7f8b9c,p:'Onderkant, links van de USB-C-poort. Geldt ook voor de Plus- en FE-modellen.'},
 {n:'S22 t/m S26 Ultra',rand:'B',pos:.79,goud:1,diep:1,kn:AS,cam:'gat',mic:1,r:5.5,kl:0x6f7278,p:'Onderkant, rechts van de USB-C-poort.'},
 {n:'A16, A17, A26, Z Flip',rand:'L',pos:.2,goud:-1,diep:1,kn:AS,cam:'gat',r:9,kl:0x8794ad,p:'Linkerkant, bovenaan.'},
 {n:'A35, A54, A55, S20',rand:'T',pos:.22,goud:-1,diep:1,kn:AS,cam:'gat',r:9,kl:0x8b87a8,p:'Bovenkant, links.'}],
pixel:[
 {n:'Pixel 10 en 11',rand:'T',pos:.24,goud:1,diep:1,kn:AP,cam:'gat',r:11,kl:0x8f97b8,p:'Bovenkant, links.'},
 {n:'Pixel 9 en 9 Pro',rand:'B',pos:.77,goud:1,diep:1,kn:AP,cam:'gat',mic:1,r:11,kl:0x8a9a8c,p:'Onderkant, rechts van de USB-C-poort.'},
 {n:'Pixel 9a',rand:'B',pos:.23,goud:1,diep:1,kn:AP,cam:'gat',mic:1,r:11,kl:0x8a8fae,p:'Onderkant, links van de USB-C-poort.'},
 {n:'Pixel 6 t/m 8',rand:'L',pos:.72,goud:1,kn:AP,cam:'gat',r:9,kl:0x8c8f8a,p:'Linkerkant, laag.'}],
xiaomi:[
 {n:'Xiaomi 14 en 15, Redmi Note 14 en 15',rand:'B',pos:.23,goud:1,diep:1,kn:AS,cam:'gat',mic:1,r:9,kl:0x7e9484,p:'Onderkant, links van de USB-C-poort.'}],
oneplus:[
 {n:'OnePlus en OPPO',rand:'B',pos:.23,goud:1,diep:1,kn:AS,cam:'gat',mic:1,r:9,kl:0x6d8a9c,p:'Onderkant, naast de USB-C-poort. Zit hij niet links, kijk dan rechts van de poort.'}]};
const T=[0,4.6,9.6,15.6,19.6,24];
function teksten(m){const mic=m.mic?' Let op: het losse ronde gaatje ernaast is de microfoon. Prik daar niet in.':'',g=m.goud>0?'naar het scherm toe':'naar de achterkant van de telefoon';
 return [['Zoek de simlade','Zet je telefoon uit. Zoek een smal, langwerpig klepje met een klein gaatje erin. '+m.p],
 ['Open de lade','Steek de simpen of een rechtgebogen paperclip recht in het gaatje van het klepje. Duw rustig door tot de lade naar buiten komt en trek hem eruit.'+mic],
 ['Leg de simkaart in de lade',`Leg de goudkleurige kant ${g}. Draai de kaart tot de schuine hoek past in de lade; hij past maar op één manier.`+(m.cam=='gat'?' Staat er een afbeelding of ‘SIM 1’ op de lade, volg die dan.':'')],
 ['Schuif de lade terug','Houd de lade in dezelfde stand en duw hem helemaal naar binnen, tot hij gelijk ligt met de rand. Gebruik geen kracht.'],
 ['Zet je telefoon aan','Vul de pincode van je simkaart in. Zie je Vodafone NL en streepjes bovenin, dan kun je bellen.']]}
const css=`.sx .mod{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 14px}.sx button{font:600 16px Figtree,sans-serif;color:inherit;cursor:pointer}
.sx .mod button{min-height:46px;padding:4px 16px;border:0;border-radius:23px;background:var(--tint)}.sx .mod button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.sx .plek{font-weight:700;font-size:18px;margin-bottom:10px}
.sx .stage{position:relative;height:min(62vh,560px);min-height:380px;border-radius:26px;overflow:hidden;background:light-dark(#ffd6c9,#3a2620)}
.sx canvas{display:block;width:100%;height:100%}.sx .lijn{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.sx .lb{position:absolute;left:0;top:0;padding:5px 12px;border-radius:16px;background:#1d1412;color:#fff;font-weight:700;font-size:15px;white-space:nowrap;pointer-events:none;opacity:0}
.sx .uit{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto 1fr;gap:4px 14px;align-items:start;margin:10px 0 12px;min-height:112px}
.sx .uit b{grid-row:span 2;width:48px;height:48px;border-radius:50%;background:var(--hero);display:grid;place-items:center;font-size:24px;font-weight:800}
.sx .uit h3{font-size:22px;margin:0;line-height:1.2}.sx .uit p{margin:0}
.sx .bal{display:flex;gap:8px}.sx .bal button{min-height:48px;padding:0 18px;border-radius:24px;border:1.5px solid var(--ink);background:none}.sx .bal .v{background:var(--ink);color:var(--bg)}.sx .bal button:disabled{opacity:.3}
.sx .vg{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:6px 0}.sx .vg button{height:44px;padding:0;border:0;background:none;display:flex;align-items:center}
.sx .vg i{display:block;width:100%;height:8px;border-radius:4px;background:var(--line);overflow:hidden}.sx .vg i::after{content:"";display:block;height:100%;width:calc(var(--p,0)*100%);background:var(--hit)}
@media(max-width:700px){.sx .stage{height:52vh;border-radius:20px}.sx .bal button{flex:1;padding:0 8px}.sx .mod button{flex:1 1 46%;padding:6px 8px;font-size:15px}.sx .lb{font-size:13px;padding:4px 10px}.sx .uit{min-height:172px}}`;
const W=71.5,H=149.6,D=8,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),e=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
let inst=null;
function laad(){return laad.p=laad.p||new Promise((ok,fout)=>{if(window.THREE)return ok();const s=document.createElement('script');s.src='three.min.js';s.onload=()=>window.THREE?ok():fout();s.onerror=()=>{laad.p=null;fout()};document.head.append(s)})}
function maak(){
const root=document.createElement('div');root.className='sx';root.innerHTML=`<style>${css}</style><div class="mod" role="group" aria-label="Kies je model"></div><p class="plek"></p><div class="stage"><svg class="lijn" aria-hidden="true"></svg></div><div class="vg"></div><div class="uit" aria-live="polite"><b></b><h3></h3><p></p></div><div class="bal"><button type="button">Vorige</button><button type="button" class="v">Pauze</button><button type="button">Volgende</button></div>`;
const q=s=>root.querySelector(s),st=q('.stage'),[bV,bS,bN]=root.querySelectorAll('.bal button'),svg=q('.lijn');
let m,X,t=0,speelt=false,stap=-1,laatst=-1;const rust=matchMedia('(prefers-reduced-motion:reduce)').matches,seg=(a,b)=>e((t-a)/(b-a));
const r=new THREE.WebGLRenderer({antialias:true,alpha:true});
r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
st.prepend(r.domElement);r.domElement.setAttribute('role','img');r.domElement.setAttribute('aria-label','Animatie: simkaart in de simlade van de telefoon leggen');
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,1,1500);
{const es=new THREE.Scene();es.background=new THREE.Color(0x8c8481);
 const pl=(c,i,x,y,z,w,h)=>{const a=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));a.position.set(x,y,z);a.lookAt(0,0,0);es.add(a)};
 pl(0xffffff,5,0,60,20,80,50);pl(0xfff1ea,3.2,-70,10,30,30,90);pl(0xfff1ea,3.2,70,10,30,30,90);pl(0xffffff,1.5,0,0,90,30,80);pl(0xfff1ea,2,0,-62,34,70,24);pl(0x3a3230,1,0,-90,0,150,150);
 const g=new THREE.PMREMGenerator(r);sc.environment=g.fromScene(es,.03).texture}
const L=new THREE.DirectionalLight(0xffffff,1.1);L.castShadow=true;L.shadow.mapSize.set(2048,2048);Object.assign(L.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:20,far:500});L.shadow.bias=-.0006;L.shadow.radius=3;sc.add(L,L.target);
const DS=THREE.DoubleSide,mat=(c,me,ro)=>new THREE.MeshStandardMaterial({color:c,metalness:me,roughness:ro,side:DS}),vlak=c=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).convertSRGBToLinear(),toneMapped:false,transparent:true,side:DS});
const alu=mat(0,.85,.33),alu2=mat(0,.88,.26),zw=mat(0x07080a,.1,.5),glas=mat(0x060709,.25,.09),rugm=mat(0xa9b7c6,.1,.25),goud=mat(0xe2ae3c,1,.27),staal=mat(0x9aa3ad,.95,.24),wit=mat(0xffffff,0,.45),zwart=new THREE.MeshBasicMaterial({color:0,side:DS}),lijnm=new THREE.MeshBasicMaterial({color:0x6b4a0d,side:DS}),vodarood=mat(0xc40d0d,0,.5);vodarood.color.convertSRGBToLinear();
const rr=(w,h,a)=>{const s=new THREE.Shape(),x=-w/2,y=-h/2;a=Math.min(a,w/2,h/2);s.moveTo(x+a,y);s.lineTo(x+w-a,y);s.absarc(x+w-a,y+a,a,-Math.PI/2,0);s.lineTo(x+w,y+h-a);s.absarc(x+w-a,y+h-a,a,0,Math.PI/2);s.lineTo(x+a,y+h);s.absarc(x+a,y+h-a,a,Math.PI/2,Math.PI);s.lineTo(x,y+a);s.absarc(x+a,y+a,a,Math.PI,1.5*Math.PI);return s};
const ex=(s,d,b=0,cs=24)=>{const g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:4,curveSegments:cs});g.translate(0,0,-(d-2*b)/2);return g};
const ms=(g,a,p)=>{const o=new THREE.Mesh(g,a);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const leeg=g=>{while(g.children.length){const c=g.children[0];g.remove(c);c.traverse(o=>o.geometry?.dispose())}};
const tel=new THREE.Group(),lijf=new THREE.Group(),plek=new THREE.Group(),naad=new THREE.Group(),lade=new THREE.Group(),sim=new THREE.Group(),sg=new THREE.Group(),pen=new THREE.Group();
sc.add(tel);tel.add(lijf,plek);plek.add(naad,lade,sim,pen);sim.add(sg);
const cv=document.createElement('canvas');cv.width=690;cv.height=1470;const cx=cv.getContext('2d'),tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;const schm=new THREE.MeshBasicMaterial({map:tx,toneMapped:false});
function scherm(aan){const g=cx.createLinearGradient(0,0,500,1470);g.addColorStop(0,'#2f6fe0');g.addColorStop(.5,'#6d5fd8');g.addColorStop(1,'#ff8465');cx.globalAlpha=1;cx.fillStyle='#050608';cx.fillRect(0,0,690,1470);cx.globalAlpha=aan;cx.fillStyle=g;cx.fillRect(0,0,690,1470);cx.fillStyle='#fff';cx.textAlign='center';cx.font='700 170px Figtree,sans-serif';cx.fillText('9:41',345,400);
 const y=m.cam=='eil'?150:m.cam=='noot'?125:120;cx.textAlign='left';cx.font='700 34px Figtree,sans-serif';cx.fillText('Vodafone NL',50,y);for(let i=0;i<4;i++)cx.fillRect(552+i*20,y-10-i*8,13,10+i*8);cx.globalAlpha=1;tx.needsUpdate=true}
/* kaart: schuine hoek bij (0,+h); daarna gespiegeld of gedraaid zodat de kaart fysiek klopt */
let F=p=>p;const KP=b=>{const l=12.3+b/2,h=4.4+b/2,c=2.1;return [[b/2,-h],[-l,-h],[-l,h],[-c,h],[b/2,h-c]].map(F)};
const vorm=(C,p,dx=0)=>{const s=new C();p.forEach(([x,y],i)=>i?s.lineTo(x+dx,y):s.moveTo(x+dx,y));s.closePath();return s};
let kx=3.4,ll=18.6,h1,h2;
const pin=ms(new THREE.CylinderGeometry(.42,.42,15,20),staal,pen);pin.rotation.z=Math.PI/2;pin.position.x=7.5;const oog=ms(new THREE.TorusGeometry(5.6,1.05,16,60),staal,pen);oog.scale.set(1.35,1,.8);oog.position.x=22.6;oog.rotation.x=.5;
const ring=new THREE.Mesh(new THREE.TorusGeometry(11,.75,14,64),vlak(0xd92a10));ring.rotation.y=Math.PI/2;plek.add(ring);
const kruis=new THREE.Group();tel.add(kruis);{const k=vlak(0xd92a10);[1,-1].forEach(a=>{const o=new THREE.Mesh(new THREE.BoxGeometry(5.4,.75,.2),k);o.rotation.z=a*Math.PI/4;kruis.add(o)});kruis.k=k}
function bouw(){
 const v=m.rand,q=m.r||11.5;leeg(lijf);leeg(naad);leeg(lade);leeg(sg);
 alu.color.set(m.kl||0x7d95b0);alu2.color.set(m.kl||0x7d95b0).offsetHSL(0,0,.09);rugm.color.set(m.kl||0xa9b7c6);
 ms(ex(rr(W,H,q),D,.55,40),alu,lijf);ms(ex(rr(W-1.5,H-1.5,q-.7),.5,.2,40),glas,lijf).position.z=D/2;ms(ex(rr(W-1.5,H-1.5,q-.7),.5,.2,40),rugm,lijf).position.z=-D/2;
 {const g=new THREE.ShapeGeometry(rr(W-4.6,H-4.6,Math.max(2,q-2.1)),40),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/(W-4.6)+.5,p.getY(i)/(H-4.6)+.5);const s=new THREE.Mesh(g,schm);s.position.z=D/2+.27;lijf.add(s)}
 {const [w,h,y]=m.cam=='eil'?[20,5.8,7.6]:m.cam=='noot'?[34,7,4.5]:[4,4,7.4],c=new THREE.Mesh(new THREE.ShapeGeometry(rr(w,h,3),20),zwart);c.position.set(0,H/2-y,D/2+.3);lijf.add(c)}
 m.kn.forEach(([k,y,l])=>{const b=ms(ex(rr(2.9,l,1.45),1.3,.3),alu2,lijf);b.rotation.y=Math.PI/2;b.position.set((k=='L'?-1:1)*(W/2+.1),H/2-y*H,0)});
 /* onderkant: USB-C, luidspreker, microfoon */
 const bij=v=='B'?Math.sign(m.pos-.5):0,o=(w,h,x,a=zw)=>{const u=ms(ex(rr(w,h,h/2),.12),a,lijf);u.rotation.x=Math.PI/2;u.position.set(x,-H/2-.01,0);return u};
 o(9,3.1,0);if(bij)o(11,1.5,-bij*17);
 kruis.visible=false;if(m.mic){const x=(m.pos-.5)*W-bij*10.2;const u=ms(new THREE.CircleGeometry(.62,20),zwart,lijf);u.rotation.x=Math.PI/2;u.position.set(x,-H/2-.08,0);kruis.position.set(x,-H/2-.5,0);kruis.rotation.x=Math.PI/2}
 /* plaats van de lade; plaatselijk: +x naar buiten, y langs de rand, z naar het scherm */
 plek.rotation.z=v=='B'?-Math.PI/2:v=='T'?Math.PI/2:0;let sx=v=='L'?-1:1,sy=1;if(v=='B'&&m.pos>.5)sy=-1;if(v=='T'&&m.pos<.5)sy=-1;plek.scale.set(sx,sy,1);
 if(v=='L'||v=='R')plek.position.set(sx*W/2,H/2-m.pos*H,0);else plek.position.set((m.pos-.5)*W,(v=='T'?1:-1)*H/2,0);
 const klopt=sx*sy*m.goud==-1;F=([x,y])=>{if(!klopt)y=-y;if(m.diep){x=-12.3-x;y=-y}return[x,y]};
 kx=m.diep?7.4:3.4;ll=m.diep?21.6:18.6;
 const n=ms(ex(rr(3.5,16.1,1.75),.12),zw,naad);n.rotation.y=Math.PI/2;n.position.x=.01;
 {const s=rr(3,15.6,1.5),h=new THREE.Path();h.absarc(0,-6.1,.66,0,Math.PI*2,true);s.holes.push(h);const f=ms(ex(s,1.2,.12),alu2,lade);f.rotation.y=Math.PI/2;f.position.x=-.5;const d=new THREE.Mesh(new THREE.CircleGeometry(.75,24),zwart);d.rotation.y=Math.PI/2;d.position.set(-.35,-6.1,0);lade.add(d)}
 {const s=vorm(THREE.Shape,[[0,-5.9],[1-ll,-5.9],[-ll,-4.9],[-ll,4.9],[1-ll,5.9],[0,5.9]]);s.holes.push(vorm(THREE.Path,KP(.35),-kx));ms(ex(s,1.05,.08),staal,lade).position.x=-.9;
  const o=vorm(THREE.Shape,KP(.35)),i=KP(-1.4);o.holes.push(vorm(THREE.Path,i));const a=ms(ex(o,.2),staal,lade);a.position.set(-kx-.9,0,-m.goud*.42)}
 ms(ex(vorm(THREE.Shape,KP(0)),.67,.06),wit,sg);
 {const z=m.goud*.345,b=ms(ex(rr(9.4,7.6,1),.06),goud,sg);b.position.set(-6.15,0,z);const l=(w,h,x,y)=>{const a=new THREE.Mesh(new THREE.PlaneGeometry(w,h),lijnm);a.position.set(-6.15+x,y,z+m.goud*.045);sg.add(a)};
  l(3.1,.13,-3.1,1.25);l(3.1,.13,-3.1,-1.25);l(3.1,.13,3.1,1.25);l(3.1,.13,3.1,-1.25);l(.13,7.5,-1.55,0);l(.13,7.5,1.55,0);l(3.1,.13,0,2.2);
  ms(ex(rr(8,5.4,.6),.05),vodarood,sg).position.set(-6.15,0,-z)}
 const [a,b]=[F([-2.1,4.4]),F([0,2.3])],hk=(p,dx,uit)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(3.5,.5,1.25),vlak(0xd92a10)),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,nx=Math.sign(mx+6.15),ny=Math.sign(my);o.position.set(mx+dx+nx*uit,my+ny*uit,0);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);p.add(o);return o};
 h1=hk(sg,0,.1);h2=hk(lade,-kx-.9,.25);h1.hoek=[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const zon=v=='B'?[-60,-70,220]:[-90,160,220];L.position.set(...zon)}
const namen=['Simlade','','Gaatje','Schuine hoek','',"Microfoon: niet hier"],lab=namen.map(n=>{const d=document.createElement('div');d.className='lb';d.textContent=n;st.append(d);const ns='http://www.w3.org/2000/svg',l=document.createElementNS(ns,'line'),c=document.createElementNS(ns,'circle');l.setAttribute('stroke','#1d1412');l.setAttribute('stroke-width',2.5);c.setAttribute('r',4.5);c.setAttribute('fill','#d92a10');c.setAttribute('stroke','#fff');c.setAttribute('stroke-width',2);svg.append(l,c);return{d,l,c}});
const V=new THREE.Vector3();
function label(i,obj,p,dx,dy,o){const a=lab[i];o=cl(o);a.d.style.opacity=o;a.l.style.opacity=a.c.style.opacity=o;if(!o)return;obj.localToWorld(V.set(...p)).project(cam);const w=st.clientWidth,h=st.clientHeight,x=(V.x+1)*w/2,y=(1-V.y)*h/2,k=w<600?.62:1,bw=a.d.offsetWidth,bh=a.d.offsetHeight,U=cl(x+dx*k,bw/2+6,w-bw/2-6),Y=cl(y+dy*k,bh/2+6,h-bh/2-6);
 a.d.style.transform=`translate(${U-bw/2}px,${Y-bh/2}px)`;a.l.setAttribute('x1',x);a.l.setAttribute('y1',y);a.l.setAttribute('x2',U);a.l.setAttribute('y2',Y);a.c.setAttribute('cx',x);a.c.setAttribute('cy',y)}
function beeld(){if(!m||!st.clientWidth)return;
 const v=m.rand,s=v=='L'?-1:v=='R'?1:Math.sign(m.pos-.5),P=plek.position,a=st.clientWidth/st.clientHeight,ver=Math.max(1,1.05/a),zij=v=='L'||v=='R',b=v=='T'?1:-1;
 const o=(u,l,z)=>zij?[P.x+s*u,P.y+l,z]:[P.x-s*l*.8,P.y+b*u,z],ov=zij?[[s*208,P.y*.4+30,248],[s*12,P.y*.08,0]]:[[s*46,b*205,250],[0,b*8,0]];
 const K=[[0,[s*50,18,312],[s*4,0,0]],[1.2,[s*50,18,312],[s*4,0,0]],[3.6,...ov],[4.6,...ov],[6.2,o(88,20,66),o(9,-1,0)],[9.2,o(84,24,76),o(14,0,0)],[10.8,o(zij?42:52,30,92),o(zij?17:13,zij?2:9,0)],[15.4,o(zij?42:52,24,92),o(zij?16:12,zij?1:7,0)],[17.2,o(74,24,88),o(8,0,0)],[19.4,o(80,22,90),o(4,0,0)],[21.6,[s*36,10,315],[0,0,0]],[24,[s*30,8,315],[0,0,0]]];
 let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const A=K[i],B=K[i+1],k=e((t-A[0])/(B[0]-A[0])),tg=[0,1,2].map(j=>mix(A[2][j],B[2][j],k)),ps=[0,1,2].map(j=>tg[j]+(mix(A[1][j],B[1][j],k)-tg[j])*ver);
 cam.aspect=a;cam.updateProjectionMatrix();cam.position.set(...ps);cam.lookAt(...tg);
 const ver2=ll+4.4,uit=2.4*seg(7.55,7.8)+(ver2-2.4)*seg(8.3,9.5)-ver2*seg(16.2,18.6);lade.position.x=uit;
 pen.position.set(mix(48,2,seg(5.2,6.7))-3.6*seg(7.1,7.6)+60*seg(7.9,8.7),-6.1,0);pen.visible=t>5&&t<8.8;
 const kom=seg(10,11.2),dr=seg(11.5,12.7),zak=seg(13.4,14.6);sim.visible=t>9.9;
 sim.position.set(uit-kx-.9+mix(34,0,kom),mix(30,17,kom)*(1-zak),mix(26,13,kom)*(1-zak));sim.rotation.set(mix(-.25,0,zak),0,mix(-1.25,0,dr));
 const aan=seg(1.6,2.2)*(1-seg(5,5.5)),pu=1+.09*Math.sin(t*5);ring.visible=aan>0;ring.material.opacity=aan;ring.scale.set(pu*.55,pu,1);ring.position.x=.5;
 const ho=seg(11.2,11.6)*(1-seg(14.5,15));h1.visible=h2.visible=ho>0;h1.material.opacity=h2.material.opacity=ho;
 const f=(x,y)=>seg(x,x+.35)*(1-seg(y-.35,y)),mi=m.mic?f(5.6,7.7):0;kruis.visible=mi>0;kruis.k.opacity=mi;
 const w=Math.round(seg(20.6,21.6)*20)/20;if(w!=laatst){laatst=w;scherm(w)}
 r.render(sc,cam);
 label(0,plek,[.5,2,0],zij?s*105:s*120,zij?70:b*-66,f(2.2,5.2));
 const usb=v=='B',iph=m.kn[0][0]=='L'&&v=='L';lab[1].d.textContent=usb?'USB-C-poort':'Volumeknoppen';label(1,tel,usb?[0,-H/2,0]:[-W/2-.6,H/2-(m.kn[1][1]+m.kn[2]?.[1]||0)/2*H,0],usb?-s*100:-95,usb?70:-46,usb||iph?f(2.5,5):0);
 label(2,lade,[.2,-6.1,0],zij?s*-40:s*70,zij?95:b*-80,f(5.7,7.4));
 label(3,sg,[...h1.hoek,.4],zij?(m.diep?-s*100:s*105):-s*95,zij?(m.diep?-24:-30):b>0?72:-72,f(11.3,14.9));
 lab[4].d.textContent=m.goud>0?'Goudkleurige kant':'Goudkleurige kant zit achterop';label(4,sg,m.goud>0?[-6.5,-1.5,.4]:[-6.5,0,.4],zij?(m.diep?s*125:s*-70):-s*150,zij?(m.diep?-40:-105):b>0?-34:44,f(11.6,14.9));
 label(5,tel,m.mic?[kruis.position.x,-H/2,0]:[0,0,0],-s*95,-85,mi);
 let n=0;while(n<4&&t>=T[n+1])n++;if(n!=stap){stap=n;q('.uit b').textContent=n+1;q('.uit h3').textContent=X[n][0];q('.uit p').textContent=X[n][1];bV.disabled=!n;bN.disabled=n==4}
 [...q('.vg').children].forEach((c,j)=>c.firstChild.style.setProperty('--p',cl((t-T[j])/(T[j+1]-T[j]))));bS.textContent=t>=24?'Opnieuw':speelt?'Pauze':'Afspelen'}
function ga(x,sp){t=x;if(sp!=null)speelt=sp;beeld()}
function kies(x){m=x;X=teksten(m);laatst=stap=-1;q('.plek').textContent=m.p;[...q('.mod').children].forEach(b=>b.setAttribute('aria-pressed',b._m==m));bouw();ga(0,!rust)}
q('.vg').append(...[1,2,3,4,5].map((n,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Stap '+n);b.append(document.createElement('i'));b.onclick=()=>ga(T[i],!rust);return b}));
bS.onclick=()=>t>=24?ga(0,true):ga(t,!speelt);bV.onclick=()=>ga(T[Math.max(0,stap-(t-T[stap]<1.2?1:0))],!rust);bN.onclick=()=>ga(T[Math.min(4,stap+1)],!rust);
let zicht=true,vor=0;const io=new IntersectionObserver(x=>zicht=x[x.length-1].isIntersecting);io.observe(st);
const ro=new ResizeObserver(()=>{if(!st.clientWidth)return;r.setPixelRatio(Math.min(2,devicePixelRatio||1));r.setSize(st.clientWidth,st.clientHeight,false);beeld()});ro.observe(st);
document.fonts?.ready.then(()=>{laatst=-1;beeld()});
const lus=n=>{const d=Math.min(.05,(n-vor)/1000);vor=n;if(speelt&&zicht&&st.clientWidth){t=Math.min(24,t+d);if(t>=24)speelt=false;beeld()}requestAnimationFrame(lus)};if(!window.__stil)requestAnimationFrame(lus);
return{root,merk(k){const l=MODELLEN[k];q('.mod').replaceChildren(...l.map(x=>{const b=document.createElement('button');b.type='button';b.textContent=x.n;b._m=x;b.onclick=()=>kies(x);return b}));q('.mod').hidden=l.length<2;kies(l[0])},ga,kies:(k,i)=>kies(MODELLEN[k][i])}}
return async(el,merk)=>{
 try{await laad();if(!inst)inst=maak();if(!el.isConnected)return;if(inst.root.parentNode!=el){el.replaceChildren(inst.root)}if(inst.nu!=merk){inst.nu=merk;inst.merk(merk)}window.__sim=inst}
 catch(f){console.error(f);const d=document.createElement('div');d.innerHTML='<p><b>De animatie kan hier niet worden getoond.</b> Volg de stappen in de tekst.</p>';const l=document.createElement('ol');MODELLEN[merk].forEach(m=>{const p=document.createElement('p');p.textContent=m.n+': '+m.p;d.append(p)});teksten(MODELLEN[merk][0]).forEach(([a,b],i)=>{if(!i)b=b.split(' Zoek')[0]+' Zoek een smal klepje met een klein gaatje.';const n=document.createElement('li');n.textContent=a+'. '+b;l.append(n)});d.append(l);el.replaceChildren(d)}};
})();
