/* MODEL 3D BLOK SEKOLAH */
{
const WARNA=window.WARNA={t1:'#f6d743',t2:'#f09cae',t3:'#e2483d',t4:'#c99ae0',t5:'#8fbcea',m:'#4fb3a5',b:'#f29a4a',p:'#f7efd6',k:'#c9d3dc',s:'#a9a49b'};
const ARAS=['B','1','2','3'],TF=1.7,DL=4.4;
window.bina3D=(host,cb)=>{
  THREE.ColorManagement.legacyMode=false;
  let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(x){host.classList.add('tiada3d');return null}
  R.setPixelRatio(Math.min(devicePixelRatio||1,2));host.appendChild(R.domElement);
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(32,1,.5,400);
  R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
  S.add(new THREE.HemisphereLight('#fff8ee','#9a7f70',.78));
  const sun=new THREE.DirectionalLight('#fff3dc',.85);sun.position.set(-26,42,34);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:120});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;S.add(sun);
  const O=new THREE.OrbitControls(C,R.domElement);O.enableDamping=false;O.maxPolarAngle=1.45;O.minDistance=14;O.maxDistance=110;O.enablePan=true;
  let q=0;const draw=()=>{q=0;R.render(S,C)},ask=()=>{q=q||requestAnimationFrame(draw)};O.addEventListener('change',ask);
  const mat=(c,o={})=>new THREE.MeshLambertMaterial({color:c,...o}),box=(w,h,d,m,x=0,y=0,z=0,p=S)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b};
  /* tapak */
  box(46,1.2,38,mat('#7a4a3a'),1,-.7,1.4);const G=box(46,.2,38,mat('#7d9b56'),1,0,1.4);G.castShadow=false;
  const jalan=mat('#cfc6b4');[[-8.2,5.4,6,18],[1.4,2.6,2.6,24.6],[3.4,14.6,40,3],[-1.4,-5.2,34,1.8],[9.6,3.8,17,2]].forEach(([x,z,w,d])=>{const j=box(w,.06,d,jalan,x,.12,z);j.castShadow=false});
  const pokok=new THREE.Group();S.add(pokok);const bt=mat('#6a4a34'),dn=[mat('#4c7a3a'),mat('#5d8d44')];
  [[-20,-10],[-20,-4],[-20,3],[-20,9],[-20,14],[4,-13],[9,-14],[15,-13],[20,-10],[21,-4],[22,4],[22,12],[14,-7.6],[7,-7.8],[-9.6,1],[-7,6],[-9.4,10.4],[9.8,5.6],[4.5,5.8],[15,5.7],[-18,18],[-1.5,18.4],[8,18.4],[16,18.4]].forEach(([x,z],i)=>{
    const s=.8+((i*37)%10)/22;const a=new THREE.Mesh(new THREE.CylinderGeometry(.14*s,.2*s,1.3*s,6),bt);a.position.set(x,.7*s,z);
    const b=new THREE.Mesh(new THREE.IcosahedronGeometry(1.05*s,1),dn[i%2]);b.position.set(x,2*s,z);b.castShadow=a.castShadow=true;pokok.add(a,b)});
  /* papan nama */
  const papan=(tx,w,h,bg,fg,z=64)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);g.fillStyle=fg;g.font=`800 ${z}px Archivo,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';
    const l=tx.split('\n');l.forEach((s,i)=>g.fillText(s,512,c.height/2+(i-(l.length-1)/2)*z*1.12,980));const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
  const pn=new THREE.MeshBasicMaterial({map:papan('SMK SERI PAGI',9,1.7,'#8c181c','#ffe600',132)}),mr=mat('#8c181c');
  box(9,1.7,.3,[mr,mr,mr,mr,pn,mr],-8.4,1.5,17.6);box(.35,2.4,.35,mr,-12.6,1.2,17.5);box(.35,2.4,.35,mr,-4.2,1.2,17.5);
  /* bilik */
  const lukis=(r,petang)=>{const c=r.c,g=c.getContext('2d'),W=c.width,H=c.height,n=(petang&&r.d[4])||r.d[1],k=/^\d /.test(n)?'t'+n[0]:r.d[2];
    g.fillStyle=WARNA[k];g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(0,0,W,H*.07);
    g.fillStyle='rgba(40,20,20,.16)';g.fillRect(0,H*.9,W,H*.1);
    g.fillStyle=k=='t3'?'#fff':'#231214';g.textAlign='center';g.textBaseline='middle';
    const w=n.split(' ');let L=[],z=r.d[0]?H*.23:H*.24;const kelas=/^\d /.test(n);
    if(kelas)L=[w[0],w.slice(1).join(' ')];else{const fit=()=>{L=[''];for(const s of w){const t=(L[L.length-1]+' '+s).trim();if(g.measureText(t).width>W*.82&&L[L.length-1])L.push(s);else L[L.length-1]=t}};
      for(;z>H*.1;z*=.93){g.font=`700 ${z}px "Archivo Narrow",Archivo,"Arial Narrow",Arial,sans-serif`;fit();if(L.length*z*1.08<H*.72&&L.every(s=>g.measureText(s).width<W*.84))break}}
    if(kelas){g.font=`800 ${H*.36}px Archivo,Arial,sans-serif`;g.fillText(L[0],W/2,H*.34);let s=H*.24;do{g.font=`700 ${s}px "Archivo Narrow",Archivo,"Arial Narrow",Arial,sans-serif`;s*=.95}while(g.measureText(L[1]).width>W*.82);g.fillText(L[1],W/2,H*.68)}
    else L.forEach((s,i)=>g.fillText(s,W/2,H*.5+(i-(L.length-1)/2)*z*1.08));
    if(r.d[0]){g.font=`700 ${H*.13}px Archivo,Arial,sans-serif`;g.textAlign='left';g.fillText(r.d[0],H*.07,H*.18)}
    r.sisi.color.set(WARNA[k]);r.t.needsUpdate=true};
  const BL={},bilik=[],putih=()=>mat('#fbf6ea',{transparent:true}),genting=()=>mat('#8c2a2a',{transparent:true,side:2});
  for(const b in PELAN){const P=PELAN[b],g=new THREE.Group();g.position.set(P.pusat[0],.1,P.pusat[1]);if(P.arah=='v')g.rotation.y=-Math.PI/2;S.add(g);
    const M=[],B=BL[b]={g,P,ar:[],M,lb:[]};
    ARAS.forEach((a,i)=>{const f=new THREE.Group();f.userData.y=i*TF;f.position.y=i*TF;g.add(f);B.ar.push(f);
      const pu=putih();M.push(pu);box(P.panjang+.7,.2,DL+1.5,pu,0,.1,0,f);
      const rl=mat('#d9c9a8',{transparent:true});M.push(rl);if(i)for(const s of[1,-1])box(P.panjang+.6,.36,.07,rl,0,.38,s*(DL/2+.68),f);
      const rs=P.aras[a],J=rs.reduce((n,r)=>n+r[3],0);let x=-P.panjang/2;const tiang=x=>{for(const s of[1,-1])box(.13,TF-.1,.13,pu,x,TF/2+.1,s*(DL/2+.6),f)};const bl=P.balik===true||P.balik?.includes(a)?-1:1;tiang(x);
      const lm=new THREE.SpriteMaterial({map:papan(a=='B'?'ARAS BAWAH':'ARAS '+a,4,1,'#232c4f','#ffffff',140),depthTest:false}),lb=new THREE.Sprite(lm);lb.scale.set(2.6,.65,1);lb.position.set(x-2.1,TF/2+.1,DL/2);lb.renderOrder=5;lb.visible=false;f.add(lb);B.lb.push(lb);
      rs.forEach(d=>{const w=P.panjang*d[3]/J,h=TF-.24,c=document.createElement('canvas');c.height=192;c.width=Math.round(192*(w-.1)/h);
        const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
        const m=new THREE.MeshLambertMaterial({map:t,transparent:true}),sisi=mat('#fff',{transparent:true});M.push(m,sisi);
        const k=box(w-.1,h,DL,[sisi,sisi,sisi,sisi,m,m],bl*(x+w/2),.2+h/2,0,f);const r={d,b,a,k,c,t,m,sisi};k.userData.r=r;bilik.push(r);lukis(r,0);x+=w;tiang(x)})});
    /* bumbung limas */
    const at=new THREE.Group();at.position.y=4*TF;at.userData.y=4*TF;g.add(at);B.ar.push(at);
    const w=P.panjang/2+.9,d=DL/2+1.2,h=1.9,r=w-d*.9,V=[[-w,0,d],[w,0,d],[w,0,-d],[-w,0,-d],[-r,h,0],[r,h,0]],F=[[0,1,5],[0,5,4],[2,3,4],[2,4,5],[1,2,5],[3,0,4]];
    const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(F.flat().flatMap(i=>V[i]),3));ge.computeVertexNormals();
    const gm=genting();M.push(gm);const ro=new THREE.Mesh(ge,gm);ro.castShadow=true;at.add(ro);const pp=putih();M.push(pp);box(w*2,.14,d*2,pp,0,.02,0,at);
    const tm=new THREE.SpriteMaterial({map:papan('BLOK '+b,4,1,'#ffe600','#2b1113',170),depthTest:true});const sp=new THREE.Sprite(tm);sp.scale.set(4.4,1.1,1);sp.position.y=3;at.add(sp);M.push(tm)}
  /* keadaan */
  let pilih=null,kini=null,an=0;
  const tuju=(p,t,sr)=>{cancelAnimationFrame(an);pokok.visible=!pilih;for(const b in BL)BL[b].lb.forEach(l=>l.visible=b==pilih);const p0=C.position.clone(),t0=O.target.clone(),y0={},o0={};for(const b in BL){y0[b]=BL[b].ar.map(f=>f.position.y);o0[b]=BL[b].M[0].opacity}
    const S0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches||sr?1:750;
    const f=n=>{const k=Math.min(1,(n-S0)/D),e=k<0?0:1-Math.pow(1-k,3);C.position.lerpVectors(p0,p,e);O.target.lerpVectors(t0,t,e);
      for(const b in BL){const s=b==pilih,o=!pilih||s?1:({B:'A',D:'C',E:'AB'}[pilih]||'').includes(b)?0:.07;BL[b].ar.forEach((g,i)=>g.position.y=y0[b][i]+(g.userData.y+(s?i*1.15:0)-y0[b][i])*e);
        const oo=o0[b]+(o-o0[b])*e;BL[b].g.visible=oo>.005;BL[b].M.forEach(m=>{m.opacity=oo;m.depthWrite=oo>.5});BL[b].g.traverse(x=>{if(x.isMesh)x.castShadow=oo>.5})}
      O.update();draw();if(k<1)an=requestAnimationFrame(f)};an=requestAnimationFrame(f)};
  const pandang=sr=>{const as=C.aspect,z=Math.max(1,1.5/as);
    if(!pilih){const t=new THREE.Vector3(2.4,1.5,2.2);return tuju(new THREE.Vector3(-17,34,47).multiplyScalar(Math.max(1.1,1.62/as)).add(t),t,sr)}
    const P=PELAN[pilih],t=new THREE.Vector3(P.pusat[0],6.2,P.pusat[1]),v=P.arah=='v',d=33*z;
    const p=v?new THREE.Vector3(-d*.93,d*.3,d*.24):new THREE.Vector3(-d*.24,d*.3,d*.93);tuju(p.add(t),t,sr)};
  const saiz=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix();pandang(1)};
  new ResizeObserver(saiz).observe(host);
  const garis=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:'#ffe600',depthTest:false}));garis.renderOrder=9;
  const tanda=r=>{kini=r;garis.removeFromParent();if(r){garis.geometry=new THREE.EdgesGeometry(new THREE.BoxGeometry(...Object.values(r.k.geometry.parameters).slice(0,3).map(v=>v+.08)));r.k.add(garis)}bilik.forEach(x=>{x.m.emissive.set(x==r?'#1c1600':'#000')});ask()};
  const rc=new THREE.Raycaster();let dn0;
  const kena=e=>{const b=R.domElement.getBoundingClientRect();rc.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},C);
    const h=rc.intersectObjects(Object.keys(BL).filter(b=>!pilih||b==pilih).map(b=>BL[b].g),true).find(h=>h.object.isMesh);if(!h)return null;
    let o=h.object;if(o.userData.r)return o.userData.r;while(o&&!Object.values(BL).some(b=>b.g==o))o=o.parent;return{b:Object.keys(BL).find(k=>BL[k].g==o)}};
  R.domElement.addEventListener('pointerdown',e=>dn0=[e.clientX,e.clientY]);
  R.domElement.addEventListener('pointerup',e=>{if(!dn0||Math.hypot(e.clientX-dn0[0],e.clientY-dn0[1])>6)return;const r=kena(e);r&&cb(r)});
  R.domElement.addEventListener('pointermove',e=>{if(!e.buttons&&e.pointerType=='mouse')R.domElement.style.cursor=kena(e)?'pointer':'grab'});
  document.fonts?.ready.then(()=>{bilik.forEach(r=>lukis(r,sesi));ask()});let sesi=0;
  return{blok:b=>{pilih=b;pandang()},sesi:p=>{sesi=p;bilik.forEach(r=>lukis(r,p));ask()},tanda:(b,a,i)=>tanda(b?bilik.filter(r=>r.b==b&&r.a==a)[i]:null),zum:k=>{C.position.sub(O.target).multiplyScalar(k).add(O.target);O.update();ask()},semula:()=>pandang(),saiz}};
}
