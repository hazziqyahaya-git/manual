/* MODEL 3D BLOK SEKOLAH */
{
const WARNA=window.WARNA={t1:'#f6d743',t2:'#f09cae',t3:'#e2483d',t4:'#c99ae0',t5:'#8fbcea',m:'#4fb3a5',b:'#f29a4a',p:'#f7efd6',k:'#c9d3dc',s:'#a9a49b'};
const ARAS=['B','1','2','3'],TF=1.7,DL=4.4;
const label=(c,d,petang)=>{const g=c.getContext('2d'),W=c.width,H=c.height,n=(petang&&d[4])||d[1],k=/^\d /.test(n)?'t'+n[0]:d[2];
    g.fillStyle=WARNA[k];g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(0,0,W,H*.07);
    g.fillStyle='rgba(40,20,20,.16)';g.fillRect(0,H*.9,W,H*.1);
    g.fillStyle=k=='t3'?'#fff':'#231214';g.textAlign='center';g.textBaseline='middle';
    const w=n.split(' ');let L=[],z=d[0]?H*.23:H*.24;const kelas=/^\d /.test(n);
    if(kelas)L=[w[0],w.slice(1).join(' ')];else{const fit=()=>{L=[''];for(const s of w){const t=(L[L.length-1]+' '+s).trim();if(g.measureText(t).width>W*.82&&L[L.length-1])L.push(s);else L[L.length-1]=t}};
      for(;z>H*.1;z*=.93){g.font=`700 ${z}px "Archivo Narrow",Archivo,"Arial Narrow",Arial,sans-serif`;fit();if(L.length*z*1.08<H*.72&&L.every(s=>g.measureText(s).width<W*.84))break}}
    if(kelas){g.font=`800 ${H*.36}px Archivo,Arial,sans-serif`;g.fillText(L[0],W/2,H*.34);let s=H*.24;do{g.font=`700 ${s}px "Archivo Narrow",Archivo,"Arial Narrow",Arial,sans-serif`;s*=.95}while(g.measureText(L[1]).width>W*.82);g.fillText(L[1],W/2,H*.68)}
    else L.forEach((s,i)=>g.fillText(s,W/2,H*.5+(i-(L.length-1)/2)*z*1.08));
    if(d[0]){g.font=`700 ${H*.13}px Archivo,Arial,sans-serif`;g.textAlign='left';g.fillText(d[0],H*.07,H*.18)}return k};
window.bina3D=(host,cb)=>{
  if(typeof THREE=='undefined')return bina2D(host,cb);
  THREE.ColorManagement.legacyMode=false;
  let R=null;for(const antialias of[true,false])if(!R)try{R=new THREE.WebGLRenderer({antialias,alpha:true})}catch(x){}
  if(!R)return bina2D(host,cb);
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
  const lukis=(r,petang)=>{const k=label(r.c,r.d,petang);r.sisi.color.set(WARNA[k]);r.t.needsUpdate=true};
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

/* PELUKIS TANPA WEBGL: model 3D yang sama untuk komputer tanpa pecutan grafik. Unjuran selari, dilukis dari belakang ke depan */
const bina2D=(host,cb)=>{
  const cv=document.createElement('canvas'),g=cv.getContext('2d');cv.style.cssText='width:100%;height:100%;cursor:grab';host.appendChild(cv);
  const nota=document.createElement('p');nota.className='nota2d';nota.textContent='Paparan 3D ringan (graphics acceleration dimatikan)';host.appendChild(nota);
  let W=1,H=1,dp=1,pilih=null,sesi=0,kini=null,q=0,an=0,kena=[];const v={y:-.36,p:.6,s:10,cx:1,cy:1,cz:1.6,e:0};
  const B={};for(const b in PELAN){const P=PELAN[b];B[b]={b,P,fl:ARAS.map(a=>{const rs=P.aras[a],J=rs.reduce((n,r)=>n+r[3],0),bl=P.balik===true||P.balik?.includes(a)?-1:1;let x=-P.panjang/2;
    return rs.map((d,i)=>{const w=P.panjang*d[3]/J,c=document.createElement('canvas');c.height=144;c.width=Math.round(144*(w-.1)/(TF-.24));const r={d,b,a,i,c,x:bl*(x+w/2),w:w-.1};r.k=label(c,d,0);x+=w;return r})})}}
  const semua=()=>Object.values(B).flatMap(b=>b.fl.flat());
  const pj=(x,y,z)=>{x-=v.cx;y-=v.cy;z-=v.cz;const d=x*Math.sin(v.y)+z*Math.cos(v.y);return[W/2+(x*Math.cos(v.y)-z*Math.sin(v.y))*v.s,H/2-(y*Math.cos(v.p)-d*Math.sin(v.p))*v.s]};
  const gelap=(h,f)=>{const n=parseInt(h.slice(1),16),c=k=>Math.min(255,Math.round((n>>k&255)*f));return`rgb(${c(16)},${c(8)},${c(0)})`};
  const poli=(P,f,r,st)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=f;g.fill();g.strokeStyle=st||f;g.lineWidth=st?3:.6;g.stroke();if(r)kena.push([P,r])};
  const dunia=(P,x,z)=>P.arah=='v'?[P.pusat[0]-z,P.pusat[1]+x]:[P.pusat[0]+x,P.pusat[1]+z];
  /* kotak dalam ruang setempat blok; f(x,z) menukar ke dunia */
  const kotak=(f,x,y,z,w,h,d,col,o={})=>{const T=(a,b,c)=>{const[X,Z]=f(x+a*w/2,z+c*d/2);return pj(X,y+(b>0?h:0),Z)},[ox,oz]=f(0,0);
    const lihat=(a,c)=>{const[X,Z]=f(a,c);return(X-ox)*Math.sin(v.y)+(Z-oz)*Math.cos(v.y)>.001};const st=o.r&&o.r==kini?'#ffe600':0;
    for(const s of[1,-1]){if(lihat(s,0))poli([T(s,1,s),T(s,1,-s),T(s,0,-s),T(s,0,s)],gelap(col,.74),o.r,st);
      if(lihat(0,s)){const q=[T(-s,1,s),T(s,1,s),T(s,0,s),T(-s,0,s)];poli(q,gelap(col,.92),o.r,st);
        if(o.c){const[a,b,,c]=q,w=o.c.width,h=o.c.height;g.save();g.transform((b[0]-a[0])/w,(b[1]-a[1])/w,(c[0]-a[0])/h,(c[1]-a[1])/h,a[0],a[1]);g.drawImage(o.c,0,0);g.restore();if(st)poli(q,'rgba(0,0,0,0)',0,st)}}}
    poli([T(-1,1,1),T(1,1,1),T(1,1,-1),T(-1,1,-1)],gelap(col,1),o.r,st)};
  const tag=(t,x,y,bg,fg,z)=>{g.font=`700 ${z}px Archivo,Arial,sans-serif`;const w=g.measureText(t).width+z*1.4;g.fillStyle=bg;g.fillRect(x-w/2,y-z*.85,w,z*1.7);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y+1)};
  const lukisBlok=o=>{const P=o.P,f=(x,z)=>dunia(P,x,z),L=P.panjang,ex=o.b==pilih?v.e*1.15:0,r={b:o.b};
    const dalam=x=>{const[X,Z]=f(x,0);return X*Math.sin(v.y)+Z*Math.cos(v.y)};
    o.fl.forEach((rs,i)=>{const y=.1+i*(TF+ex);kotak(f,0,y,0,L+.7,.2,DL+1.5,'#f4ecda',{r});
      rs.slice().sort((a,b)=>dalam(a.x)-dalam(b.x)).forEach(m=>kotak(f,m.x,y+.2,0,m.w,TF-.24,DL,WARNA[m.k],{r:m,c:m.c}))});
    const y=.1+4*(TF+ex),w=L/2+.9,d=DL/2+1.2,rg=w-d*.9;kotak(f,0,y-.05,0,w*2,.14,d*2,'#f4ecda',{r});
    const V=[[-w,0,d],[w,0,d],[w,0,-d],[-w,0,-d],[-rg,1.9,0],[rg,1.9,0]].map(([a,b,c])=>{const[X,Z]=f(a,c);return pj(X,y+.09+b,Z)});
    for(const[F,t]of[[[0,1,5,4],1],[[2,3,4,5],.86],[[1,2,5],.94],[[3,0,4],.8]]){const p=F.map(i=>V[i]);let A=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];A+=a[0]*b[1]-b[0]*a[1]});if(A<0)poli(p,gelap('#a8302c',t),r)}
    const[X,Z]=f(0,0),t=pj(X,y+3,Z);label2.push(['BLOK '+o.b,t[0],t[1],'#ffe600','#2b1113',Math.max(11,Math.min(20,v.s*.95))]);
    if(o.b==pilih&&v.e>.5)o.fl.forEach((_,i)=>{const[X,Z]=f(-L/2-1.9,DL/2),t=pj(X,.1+i*(TF+ex)+TF/2,Z);label2.push([i?'ARAS '+i:'BAWAH',Math.max(38,t[0]),t[1],'#232c4f','#fff',Math.max(10,Math.min(14,v.s*.55))])})};
  let label2=[];const POKOK=[[-20,-10],[-20,-4],[-20,3],[-20,9],[-20,14],[4,-13],[9,-14],[15,-13],[20,-10],[21,-4],[22,4],[22,12],[14,-7.6],[-9.6,1],[-7,6],[-9.4,10.4],[4.5,5.8],[15,5.7],[-18,18],[-1.5,18.4],[8,18.4],[16,18.4]];
  const rata=(x,z,w,d,c)=>poli([[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]].map(([a,b])=>pj(a,.1,b)),c);
  const draw=()=>{q=0;g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W,H);kena=[];label2=[];
    kotak((x,z)=>[x+1,z+1.4],0,-1.3,0,46,1.38,38,'#8fae63');for(const j of[[-8.2,5.4,6,18],[1.4,2.6,2.6,24.6],[3.4,14.6,40,3],[-1.4,-5.2,34,1.8],[9.6,3.8,17,2]])rata(...j,'#dccfb2');
    let it=Object.values(B).filter(b=>!pilih||b.b==pilih).map(o=>{const v=o.P.arah=='v',a=o.P.panjang/2,d=DL/2,[x,z]=o.P.pusat;return{x0:x-(v?d:a),x1:x+(v?d:a),z0:z-(v?a:d),z1:z+(v?a:d),f:()=>lukisBlok(o)}});
    if(!pilih){POKOK.forEach(([x,z],i)=>{const s=.8+((i*37)%10)/22;it.push({x0:x-.2,x1:x+.2,z0:z-.2,z1:z+.2,f:()=>{const a=pj(x,.1,z),b=pj(x,2*s,z);g.strokeStyle='#6a4a34';g.lineWidth=.35*s*v.s;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();for(const[c,k,o]of[['#4c7a3a',1.05,0],['#6a9c4e',.72,.22]]){g.fillStyle=c;g.beginPath();g.arc(b[0]-o*v.s,b[1]-o*v.s,k*s*v.s,0,7);g.fill()}}})});
      it.push({x0:-12.9,x1:-3.9,z0:17.4,z1:17.8,f:()=>kotak((x,z)=>[x-8.4,z+17.6],0,.7,0,9,1.7,.3,'#8c181c',{c:papan})})}
    const sx=Math.sin(v.y),sz=Math.cos(v.y),pisah=(a0,a1,b0,b1,k)=>a1<=b0+.01?Math.sign(k):b1<=a0+.01?-Math.sign(k):0,blk=(a,b)=>{ /* a di belakang b */const x=pisah(a.x0,a.x1,b.x0,b.x1,sx),z=pisah(a.z0,a.z1,b.z0,b.z1,sz);return(x>0||z>0)&&x>=0&&z>=0};
    while(it.length){let k=it.findIndex((b,i)=>!it.some((a,j)=>i!=j&&blk(a,b)));if(k<0)k=0;it.splice(k,1)[0].f()}
    label2.forEach(l=>tag(...l))};
  const ask=()=>{q=q||requestAnimationFrame(draw)};
  const papan=document.createElement('canvas');papan.width=1024;papan.height=193;{const p=papan.getContext('2d');p.fillStyle='#8c181c';p.fillRect(0,0,1024,193);p.fillStyle='#ffe600';p.font='800 130px Archivo,Arial,sans-serif';p.textAlign='center';p.textBaseline='middle';p.fillText('SMK SERI PAGI',512,100,980)}
  const pandang=sr=>{cancelAnimationFrame(an);const P=PELAN[pilih],a={...v},b=P?{y:P.arah=='v'?-1.33:-.24,p:.3,s:Math.min(W/21.5,H/19),cx:P.pusat[0],cy:6.6,cz:P.pusat[1],e:1}:{y:-.36,p:.6,s:Math.min(W/57,H/38),cx:1.5,cy:1,cz:1.6,e:0};
    const t0=performance.now(),D=sr||matchMedia('(prefers-reduced-motion:reduce)').matches?1:550;const f=n=>{const k=Math.max(0,Math.min(1,(n-t0)/D)),e=1-Math.pow(1-k,3);for(const i in b)v[i]=a[i]+(b[i]-a[i])*e;draw();if(k<1)an=requestAnimationFrame(f)};an=requestAnimationFrame(f)};
  const saiz=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;W=w;H=h;dp=Math.min(devicePixelRatio||1,2);cv.width=W*dp;cv.height=H*dp;pandang(1)};new ResizeObserver(saiz).observe(host);
  const cari=e=>{const R=cv.getBoundingClientRect(),x=e.clientX-R.left,y=e.clientY-R.top;for(let i=kena.length;i--;){const P=kena[i][0];let d=false;for(let a=0,b=P.length-1;a<P.length;b=a++)if(P[a][1]>y!=P[b][1]>y&&x<(P[b][0]-P[a][0])*(y-P[a][1])/(P[b][1]-P[a][1])+P[a][0])d=!d;if(d)return kena[i][1]}return null};
  const jari=new Map;let gerak=0,jarak=0;const zum=k=>{v.s=Math.max(4,Math.min(90,v.s*k));ask()};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);if(!jari.size)gerak=0;jari.set(e.pointerId,[e.clientX,e.clientY]);jarak=0});
  cv.addEventListener('pointermove',e=>{const p=jari.get(e.pointerId);if(!p){if(e.pointerType=='mouse')cv.style.cursor=cari(e)?'pointer':'grab';return}const dx=e.clientX-p[0],dy=e.clientY-p[1];gerak+=Math.hypot(dx,dy);jari.set(e.pointerId,[e.clientX,e.clientY]);
    if(jari.size==2){const[a,b]=[...jari.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(jarak)zum(d/jarak);jarak=d}else if(gerak>5){cancelAnimationFrame(an);v.y-=dx*.008;v.p=Math.max(.1,Math.min(1.35,v.p+dy*.006));ask()}});
  const lepas=e=>{const ada=jari.delete(e.pointerId);jarak=0;if(ada&&e.type=='pointerup'&&gerak<=6&&!jari.size){const r=cari(e);r&&cb(r)}};cv.addEventListener('pointerup',lepas);cv.addEventListener('pointercancel',lepas);
  cv.addEventListener('wheel',e=>{e.preventDefault();zum(e.deltaY<0?1.1:.91)},{passive:false});
  document.fonts?.ready.then(()=>{semua().forEach(r=>r.k=label(r.c,r.d,sesi));ask()});
  return{blok:b=>{pilih=b;pandang()},sesi:p=>{sesi=p;semua().forEach(r=>r.k=label(r.c,r.d,p));ask()},tanda:(b,a,i)=>{kini=b?B[b].fl[ARAS.indexOf(a)][i]:null;ask()},zum:k=>zum(1/k),semula:()=>pandang(),saiz}};
}
