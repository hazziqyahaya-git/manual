/* MANUAL PENGURUSAN 2027: tab, carian, pelan dan borang */
{
const $=s=>document.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.toLowerCase().replace(/\b(binti|bin|bt|b|a\/p|a\/l|cikgu)\b/g,' ').replace(/['@.]/g,'').replace(/\s+/g,' ').trim();
const cocok=(q,s)=>{const n=norm(s);return norm(q).split(' ').every(k=>n.includes(k))};
const BID={pentadbiran:['PEN','Pengurusan dan Pentadbiran','Azlan bin Mohd Lasim','PK Pentadbiran'],kurikulum:['KUR','Kurikulum','Azlan bin Mohd Lasim','PK Pentadbiran'],hem:['HEM','Hal Ehwal Murid','Rohayu binti Mustafa','PK Hal Ehwal Murid'],kokurikulum:['KOKO','Kokurikulum','Wan Rafik bin Wan Ismail','PK Kokurikulum']};
const U=DATA.unit,unit=id=>U.find(u=>u.id==id),SEMUA=[...DATA.guru,...DATA.staf];
const uniq=a=>[...new Set(a)];

/* ---------- kumpulan: "Semua Ketua Panitia" dan lain-lain ---------- */
const ahliRole=(id,re)=>unit(id).ahli.filter(m=>re.test(m[0])&&m[1][0]!='*'&&m[1]!='?').map(m=>m[1]);
const GKMP=ahliRole('1.1',/Guru Kanan/),KAUN=['Siti Khadijah binti Mustapha','Muhammad Faiz bin Jamaludin','Mohd. Saleh bin Ismail'];
const PT=t=>ahliRole('3.14',new RegExp('^Penyelaras Tingkatan '+(t||'')))
const GT=t=>ahliRole('3.14',new RegExp('^Guru Tingkatan '+(t||'')));
const penasihat=x=>U.filter(u=>u.id.startsWith(x+'.')).flatMap(u=>u.ahli.filter(m=>/^Ketua Guru Penasihat/.test(m[0])).map(m=>m[1]));
const KUMP=[[/^Guru Kanan Mata Pelajaran Bahasa/,()=>GKMP.slice(0,1)],[/Kanan Mata Pelajaran|GKMP|Ketua Bidang/,()=>GKMP],[/Penolong Ketua(-Ketua)? Panitia/,()=>ahliRole('2.2',/^Penolong Panitia/)],[/Ketua Panitia|Ketua-ketua Panitia|Semua Panitia/i,()=>ahliRole('2.2',/^Ketua Panitia/)],
 [/^(Semua )?Kaunselor/,()=>KAUN],[/Penyelaras Tingkatan ?(\d)?/,m=>PT(m[1])],[/^(Semua )?(Guru-)?Guru (Tingkatan|Kelas)( -?Tingkatan)? ?(\d)?/,m=>GT(m[5])],
 [/^Guru Data/,()=>['Muhammad Hazziq bin Yahaya']],[/^Guru Perpustakaan dan Media/,()=>['Nur Aishah binti Roslan']],[/^SU Kurikulum/,()=>['Nadzirah binti Zainal']],[/^SU HEM/,()=>['Nurbaizura binti Ramly']],[/^SU Ko-?kurikulum/i,()=>['Siti Nor Alizahani binti Haji Ismail']],[/^SU Sukan/,()=>['Ahmad Muhammad bin Hamizan']],[/^SU 1M1S/,()=>['Nor Ashikin binti Mohd Yusof']],[/^Setiausaha PIBG/,()=>['Nur Asilah binti Tamby Subyr']],[/^Pengerusi Kelab Guru/,()=>['Siti Rogayah binti Mohd Din']],
 [/^Ketua Guru Disiplin \(Pagi/,()=>['Wan Mohd Hilmi bin Wan Hamidon']],[/^Ketua Guru Disiplin \(Petang/,()=>['Shamsudin bin Jusoh @ Yusof']],
 [/Penasihat Unit Badan Beruniform/,()=>penasihat('4.3')],[/Penasihat Persatuan/,()=>penasihat('4.4')],[/Penasihat Sukan/,()=>penasihat('4.5')]];
const dalamKump=s=>{for(const[r,f]of KUMP){const m=s.match(r);if(m)return f(m)}return[]};

/* ---------- tugas seorang guru ---------- */
const baris=(u,m)=>{let[r,,n,s]=m,t=u.tajuk;const j=n?`${r} (${n})`:r;let x;
  if(u.id=='2.2'&&(x=r.match(/^(Ketua Panitia|Penolong Panitia|Setiausaha Panitia) (.+)$/)))return['Panitia '+x[2],x[1].replace('Penolong Panitia','Penolong Ketua Panitia')];
  if(u.id=='3.14')return[r,r.startsWith('Guru')?'Guru Tingkatan':'Penyelaras'];
  if(['1.25','4.6'].includes(u.id))return[s||t,j];if(u.id=='3.2'&&s)return['Lembaga Pemimpin Pelajar (LPP)',j];if(['2.5.3','3.6.3'].includes(u.id)&&s)return[s,j];
  if(u.id=='2.3'&&s&&!/Logistik|PAJSK/.test(s))return[`${t}: ${s}`,j];if(u.id=='4.2')return[r.startsWith('Penyelaras')?r:'Penyelaras '+r,n?`Penyelaras (${n})`:'Penyelaras'];
  return[t,j]};
const tugasGuru=p=>{const o=[];for(const u of U)for(const m of u.ahli)if(m[1]==p){const[t,j]=baris(u,m),k=u.bidang=='HEM'?'B':u.bidang=='KOKO'?'C':'A',a=o.find(x=>x.k==k&&x.t==t);a?(a.j.includes(j)||a.j.push(j),a.m.push([u.id,u.ahli.indexOf(m)])):o.push({k,t,j:[j],u,m:[[u.id,u.ahli.indexOf(m)]]})}return o};
const tugasKump=p=>{const o=[];for(const u of U){if(u.ahli.some(m=>m[1]==p))continue;for(const m of u.ahli)if(m[1][0]=='*'&&dalamKump(m[1].slice(1)).includes(p)){o.push({k:u.bidang=='HEM'?'B':u.bidang=='KOKO'?'C':'A',t:u.tajuk,j:m[0],g:m[1].slice(1),m:[[u.id,u.ahli.indexOf(m)]]});break}}return o};
const NK={A:'Pentadbiran dan Kurikulum',B:'Hal Ehwal Murid',C:'Kokurikulum'};

/* ---------- carian nama ---------- */
let guru='';const kotak=[];
const buatCari=(h,ph)=>{const id='in-'+h.id;h.innerHTML=`<input id="${id}" type="text" role="combobox" aria-expanded="false" aria-controls="ul-${id}" aria-label="Cari nama guru" placeholder="${ph}" autocomplete="off" spellcheck="false"><ul id="ul-${id}" role="listbox" hidden></ul>`;
  const i=h.firstChild,l=h.lastChild;let s=0,r=[];kotak.push(i);
  const buka=()=>{const q=i.value.trim();r=q&&q!=guru?SEMUA.filter(n=>cocok(q,n)).sort((a,b)=>norm(b).startsWith(norm(q))-norm(a).startsWith(norm(q))||a.localeCompare(b)).slice(0,30):[];s=0;
    l.innerHTML=r.length?r.map((n,k)=>`<li role="option" data-n="${e(n)}" aria-selected="${!k}">${e(n)}<small>${tugasGuru(n).length} tugas</small></li>`).join(''):'<li class="kosong">Nama tidak dijumpai. Cuba sebahagian nama sahaja.</li>';
    l.hidden=!q||q==guru;i.setAttribute('aria-expanded',!l.hidden)};
  const pilih=n=>{l.hidden=true;i.blur();bukaGuru(n)};
  i.oninput=buka;i.onfocus=()=>{i.select();buka()};i.onblur=()=>setTimeout(()=>l.hidden=true,180);
  i.onkeydown=v=>{if(v.key=='Escape')l.hidden=true;if(!r.length)return;if(v.key=='ArrowDown'||v.key=='ArrowUp'){v.preventDefault();s=(s+(v.key=='ArrowDown'?1:-1)+r.length)%r.length;[...l.children].forEach((c,k)=>{c.setAttribute('aria-selected',k==s);k==s&&c.scrollIntoView({block:'nearest'})})}if(v.key=='Enter'){v.preventDefault();pilih(r[s])}};
  l.onpointerdown=v=>{const x=v.target.closest('[data-n]');if(x){v.preventDefault();pilih(x.dataset.n)}}};
buatCari($('#cari1'),'Taip nama cikgu');buatCari($('#cari2'),'Taip nama cikgu');

/* ---------- tab bidang ---------- */
const orang=n=>n=='?'?'<span class="nota">Belum dilantik</span>':n[0]=='*'?`<span class="kum">${e(n.slice(1))}</span>`:SEMUA.includes(n)?`<button class="nama" data-guru="${e(n)}">${e(n)}</button>`:e(n);
const senaraiTugas=ts=>{let h='<ol class="senarai">',b=0,d=0;for(const[l,t]of ts){if(l<=1){if(d)h+='</ul>';d=0;if(b)h+='</li>';h+=l?`<li>${e(t)}`:`</ol><h3>${e(t)}</h3><ol class="senarai">`;b=l}else{if(!d)h+='<ul>';d=1;h+=`<li${l>2?' style="margin-left:18px"':''}>${e(t)}</li>`}}return h+(d?'</ul>':'')+(b?'</li>':'')+'</ol>'};
const ahliHTML=u=>{let s=null,p='',h='';for(const m of u.ahli){if(m[3]!=s){h+=(s!==null?'</dl>':'')+(m[3]?`<h3>${e(m[3])}</h3>`:'')+'<dl class="ahli">';s=m[3];p=''}const pt=`data-pt="${u.id}:${u.ahli.indexOf(m)}"`;h+=`<dt>${m[0]==p?'':`<button class="jaw" ${pt}>${e(m[0])}</button>`}</dt><dd><span>${orang(m[1])}${m[2]?` <small>${e(m[2])}</small>`:''}</span><button class="lt" ${pt} aria-label="Lihat tugas ${e(m[0])}">Lihat tugas</button></dd>`;p=m[0]}return h+(s!==null?'</dl>':'')};
const unitHTML=(u,b)=>`<details class="unit" id="u-${u.id.replaceAll('.','-')}"${b?' open':''}><summary><b>${u.id}</b><h2>${e(u.tajuk)}</h2><span>${uniq(u.ahli.filter(m=>m[1][0]!='*'&&m[1]!='?').map(m=>m[1])).length} orang</span></summary><div class="isi">${ahliHTML(u)}${u.tugas.map(([h,t])=>`<h3>${h?'Tugas: '+e(h):'Senarai tugas'}</h3>${senaraiTugas(t)}`).join('')}${tugasInduk(u)}</div></details>`;
const ptAttr=m=>`data-pt="${m.map(x=>x.join(':')).join(',')}"`;
const tugasInduk=u=>u.tugas.length?'':'<p class="nota">Tekan jawatan atau "Lihat tugas" untuk perincian tugas.</p>';
/* tetingkap perincian tugas */
const dlg=$('#dlg');
const bukaPerincian=s=>{const L=s.split(',').map(x=>{const[i,k]=x.split(':'),u=unit(i);return{u,m:u.ahli[+k]}}),{u,m}=L[0],seg=[],penuh=[],kunci=new Set;
  for(const x of L){const p=PERINCIAN(x.u,x.m);for(const g of p.utama){const k=g.u+g.h+g.i.length+g.i[0]?.[1];if(!kunci.has(k)){kunci.add(k);seg.push(g)}}if(!penuh.length)penuh.push(...p.penuh)}
  const jw=uniq(L.map(x=>x.m[2]?`${x.m[0]} (${x.m[2]})`:x.m[0])),org=uniq(L.map(x=>x.m[1])),anak=U.filter(x=>x.id.startsWith(u.id+'.')&&x.tugas.length),sub=uniq(L.map(x=>x.m[3]).filter(Boolean));
  const bh=g=>`${g.n?`<p class="nota rujuk">${e(g.n)}</p>`:''}${g.h&&g.h!='Guru Tingkatan'?`<h3>${e(g.h)}</h3>`:''}${senaraiTugas(g.i)}`;
  $('#dTajuk').textContent=jw.join(' / ');$('#dUnit').textContent=`${u.id} ${u.tajuk}${sub.length?', '+sub.join(', '):''}`;
  $('#dOrang').innerHTML=org.map(n=>n[0]=='*'?e(n.slice(1)):n=='?'?'Belum dilantik':e(n)).join(', ');
  $('#dIsi').innerHTML=(seg.map(bh).join('')||`<p>Manual Pengurusan 2027 tidak menyenaraikan tugas khusus untuk jawatan ini. Rujuk ${e(Object.values(BID).find(b=>b[0]==u.bidang)[3])} untuk perinciannya.</p>${anak.length?`<h3>Senarai tugas dalam unit di bawahnya</h3>${anak.map(x=>`<p><button class="nama" data-buka="${x.id}">${x.id} ${e(x.tajuk)}</button></p>`).join('')}`:''}`)+(penuh.length?`<details class="penuh"><summary>Senarai tugas penuh unit ini</summary>${penuh.map(bh).join('')}</details>`:'');
  $('#dBuka').dataset.buka=u.id;dlg.showModal();$('#dIsi').scrollTop=0};
dlg.addEventListener('click',v=>{const b=v.target.closest('[data-buka]');if(v.target==dlg||v.target.closest('#dTutup'))dlg.close();else if(b){dlg.close();const x=unit(b.dataset.buka),h=Object.keys(BID).find(h=>BID[h][0]==x.bidang);if(location.hash=='#'+h){$('#bTapis').value='';papar();bukaUnit(x.id)}else{pergi=x.id;location.hash=h}}});
let bid='',unitPapar=[];
const papar=()=>{const[k]=BID[bid],q=$('#bTapis').value.trim(),us=U.filter(u=>u.bidang==k&&(!q||cocok(q,u.id+' '+u.tajuk)||u.ahli.some(m=>cocok(q,m[1]))));unitPapar=us;$('#bStatus').textContent=q?`PDF akan mengandungi ${us.length} unit yang ditapis sahaja.`:'';
  $('#bSenarai').innerHTML=us.map((u,i)=>unitHTML(u,!q&&!i||us.length<3)).join('')||'<p>Tiada padanan. Cuba kata kunci lain.</p>';
  $('#bIndeks').innerHTML=us.map(u=>`<a href="#" data-u="${u.id}"><b>${u.id}</b>${e(u.tajuk.replace(/^Jawatankuasa (Pengurusan )?/,''))}</a>`).join('')};
$('#bTapis').oninput=papar;
const bukaUnit=id=>{const d=$('#u-'+id.replaceAll('.','-'));if(d){d.open=true;d.scrollIntoView({block:'start'})}};
$('#kadBidang').innerHTML=Object.entries(BID).map(([h,[k,t,n,j]])=>`<a href="#${h}"><h2>${t}</h2><p>${e(n)}</p><p>${j}</p><p>${U.filter(u=>u.bidang==k).length} unit dan jawatankuasa</p></a>`).join('');

/* ---------- pelan 3D ---------- */
let M=null,blok='',sesi=0,sel=null;
const namaAras=a=>a=='B'?'Bawah':'Aras '+a,bilikNama=r=>sesi&&r[4]?r[4]:r[1],jenis=r=>{const n=bilikNama(r);return/^\d /.test(n)?'t'+n[0]:r[2]};
const semuaBilik=Object.entries(PELAN).flatMap(([b,p])=>Object.entries(p.aras).flatMap(([a,rs])=>rs.map((r,i)=>({b,a,i,r}))));
const pic=r=>r[5]?unit('1.23').ahli.filter(m=>m[0]==r[5]).map(m=>m[1]):[];
const butir=()=>{if(!sel)return'';const r=sel.r,g=(k,l)=>/^\d /.test(k)?`<p><b>${l}: ${e(k)}</b><br>Guru tingkatan: ${DATA.kelas[k]?orang(DATA.kelas[k]):'tiada dalam senarai guru tingkatan'}</p>`:'',p=pic(r);
  return`<div class="butir"><h2>${e(r[0]?r[0]+' ':'')}${/^\d /.test(r[1])?'Bilik darjah':e(r[1])}</h2><p class="nota">Blok ${sel.b}, ${namaAras(sel.a)}</p>${g(r[1],r[4]?'Sesi pagi':'Kelas')}${r[4]?g(r[4],'Sesi petang'):''}${p.length?`<p>Penyelaras bilik: ${p.map(orang).join(', ')}</p>`:''}</div>`};
const panel=q=>{const P=$('#panel');let h=`<input id="cariBilik" type="search" value="${e(q||'')}" placeholder="Cari kelas atau bilik, cth. 4 GKT" aria-label="Cari kelas atau bilik"><div id="pIsi"></div>`;if(!$('#cariBilik'))P.innerHTML=h;
  if(q===undefined)$('#cariBilik').value='';
  $('#pIsi').innerHTML=q?`<ul class="hasil">${semuaBilik.filter(x=>cocok(q,[x.r[0],x.r[1],x.r[4]].join(' '))).sort((a,b)=>[b.r[1],b.r[4]].some(n=>n&&norm(n)==norm(q))-[a.r[1],a.r[4]].some(n=>n&&norm(n)==norm(q))).map(x=>`<li><button data-b="${x.b}" data-a="${x.a}" data-i="${x.i}"><b>${e(x.r[1])}${x.r[4]?' / '+e(x.r[4]):''}</b><span class="nota">Blok ${x.b}, ${namaAras(x.a)}</span></button></li>`).join('')||'<li>Tiada bilik sepadan.</li>'}</ul>`
  :blok?`<h1>Blok ${blok}</h1><p class="nota">4 aras, ${Object.values(PELAN[blok].aras).flat().length} bilik</p>${butir()}${['3','2','1','B'].map(a=>`<div class="aras"><b>${namaAras(a)}</b><div>${PELAN[blok].aras[a].map((r,i)=>`<button class="bilik ${jenis(r)}" style="background:${WARNA[jenis(r)]}" data-b="${blok}" data-a="${a}" data-i="${i}" aria-pressed="${!!sel&&sel.a==a&&sel.i==i}">${r[0]?r[0]+' ':''}${e(bilikNama(r))}</button>`).join('')}</div></div>`).join('')}`
  :`<h1>Pelan sekolah</h1><p>Tekan mana-mana blok untuk membuka setiap aras. Seret untuk memusing model.</p><div class="blk">${Object.entries(PELAN).map(([b,p])=>{const r=Object.values(p.aras).flat(),k=r.filter(x=>/^\d /.test(x[1])).length;return`<button data-blok="${b}"><b>Blok ${b}</b><span class="nota">${k?k+' bilik kelas, ':''}${r.length-k} bilik lain</span></button>`}).join('')}</div>`;
  $$('#segBlok button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.blok==blok))};
const setBlok=(b,s=null)=>{const tukar=b!=blok;blok=b;sel=s;panel();if(M){tukar&&M.blok(b||null);M.tanda(s&&s.b,s&&s.a,s&&s.i)}};
const setBilik=(b,a,i)=>setBlok(b,{b,a,i:+i,r:PELAN[b].aras[a][i]});
$('#segBlok').innerHTML=['','A','B','C','D','E'].map(b=>`<button data-blok="${b}">${b||'Semua'}</button>`).join('');
const adaPetang=()=>$$('#segSesi button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s==sesi));
$('#segSesi').onclick=v=>{const b=v.target.closest('button');if(!b)return;sesi=+b.dataset.s;adaPetang();M&&M.sesi(sesi);panel()};
$('#zIn').onclick=()=>M&&M.zum(.82);$('#zOut').onclick=()=>M&&M.zum(1.2);$('#zSet').onclick=()=>M&&M.semula();
$('#v-pelan').addEventListener('click',v=>{const b=v.target.closest('[data-blok]'),r=v.target.closest('[data-i]');if(b)setBlok(b.dataset.blok);else if(r){setBilik(r.dataset.b,r.dataset.a,r.dataset.i);$('#panel').scrollTop=0}});
$('#panel').addEventListener('input',v=>v.target.id=='cariBilik'&&panel(v.target.value.trim()));
const klik3D=x=>{if(!x.b)return;if(location.hash!='#pelan'){setBlok(x.b);location.hash='pelan'}else if(x.d&&blok==x.b)setBilik(x.b,x.a,PELAN[x.b].aras[x.a].indexOf(x.d));else setBlok(x.b)};
try{M=bina3D($('#model'),klik3D)}catch(x){$('#model').classList.add('tiada3d')}
panel();

/* ---------- tugas saya ---------- */
let D=null,mod='ringkas',ingat=false,masa=0;const KEY='sp-guru-2027:';
const st={baca(n){for(const s of['localStorage','sessionStorage'])try{const v=window[s].getItem(KEY+n);if(v){ingat=s[0]=='l';return JSON.parse(v)}}catch(x){}return null},
  simpan(){if(!D)return;const v=JSON.stringify(D);try{sessionStorage.setItem(KEY+guru,v);sessionStorage.setItem(KEY+'_',guru)}catch(x){}try{ingat?localStorage.setItem(KEY+guru,v):localStorage.removeItem(KEY+guru)}catch(x){}},
  padam(){for(const s of['localStorage','sessionStorage'])try{window[s].removeItem(KEY+guru)}catch(x){}}};
const auto=n=>{const o={A:[],B:[],C:[]};tugasGuru(n).forEach(t=>o[t.k].push({t:t.t.toUpperCase(),j:t.j.join(' / ').toUpperCase(),on:1}));return o};
const baru=n=>({nama:n.toUpperCase(),kp:'',lahir:'',jantina:'',agama:'',kaum:'',warga:'MALAYSIA',jpn:'',ikhtisas:'',akademik:'',opsyen:'',mula:'',alamat:'',tel:'',emel:'',gambar:'',mp:Array.from({length:6},()=>['','','']),sek:Array.from({length:3},()=>['','']),tugas:auto(n)});
/* tugas daripada manual sentiasa terkini; pilihan dan tambahan guru dikekalkan */
const gabung=(d,n)=>{const a=auto(n);for(const k in a){const L=d.tugas?.[k]||[];a[k].forEach(t=>{const x=L.find(y=>!y.s&&(y.o||y.t)==t.t);if(x){t.on=x.on;if(x.o){t.o=x.o;t.t=x.t}if(x.oj){t.oj=x.oj;t.j=x.j}}});a[k].push(...L.filter(y=>y.s))}return{...baru(n),...d,tugas:a}};
const bukaGuru=(n,hash=1)=>{guru=n;ingat=false;kotak.forEach(i=>i.value=n);const s=st.baca(n);D=s?gabung(s,n):baru(n);try{sessionStorage.setItem(KEY+'_',n)}catch(x){}lukisGuru();if(hash){location.hash=='#tugas'?scrollTo(0,0):location.hash='tugas'}};
const lukisGuru=()=>{$('#tKosong').hidden=true;const T=$('#tIsi');T.hidden=false;const ts=tugasGuru(guru),kl=Object.keys(DATA.kelas).filter(k=>DATA.kelas[k]==guru),kd=kl.map(k=>{const x=semuaBilik.find(x=>x.r[1]==k||x.r[4]==k);return`Guru tingkatan ${k}`+(x?`, Blok ${x.b} ${namaAras(x.a)}${x.r[0]?' ('+x.r[0]+')':''}`:'')});
  T.innerHTML=`<div class="lebar profil"><div><h2>${e(guru)}</h2><p>${ts.length} tugas${kd.length?'. '+e(kd.join('; ')):''}</p></div><div class="tabs" role="group" aria-label="Paparan"><button class="btn" data-mod="ringkas" aria-pressed="${mod=='ringkas'}">Ringkasan tugas</button><button class="btn" data-mod="borang" aria-pressed="${mod=='borang'}">Isi borang dan muat turun</button></div></div><div id="mIsi"></div>`;
  mod=='ringkas'?ringkasan(ts):borang()};
const ringkasan=ts=>{const g=tugasKump(guru);$('#mIsi').innerHTML=`<div class="lebar pdfT"><button class="btn" data-pdft="0">PDF ringkasan tugas</button><button class="btn" data-pdft="1">PDF dengan perincian tugas</button><span class="nota" id="tStatus" role="status"></span></div><div class="lebar ringkas">${Object.keys(NK).map(k=>{const l=ts.filter(t=>t.k==k);return`<div><h3>${NK[k]}</h3>${l.map(t=>`<article><b>${e(t.t)}</b><span>${e(t.j.join(' / '))}</span><button ${ptAttr(t.m)}>Lihat perincian tugas</button></article>`).join('')||'<p class="nota">Tiada tugas dinamakan dalam manual.</p>'}</div>`}).join('')}</div>${g.length?`<div class="kumpulan"><div class="lebar"><h3>Terlibat melalui kumpulan</h3><p class="nota">Nama cikgu tidak disebut, tetapi kumpulan cikgu disenaraikan. Tugas ini tidak dimasukkan ke dalam borang secara automatik. Tugas untuk "Semua Guru" tidak disenaraikan di sini.</p><ul>${g.map(x=>`<li><button class="nama" ${ptAttr(x.m)}>${e(x.t)}</button> <span class="nota">(${e(x.j)}, ${e(x.g)})</span></li>`).join('')}</ul></div></div>`:''}`};
const inp=(k,l,o={})=>`<label${o.f?' class="f"':''}>${l}<input id="f-${k}" data-f="${k}" value="${e(D[k])}" ${o.list?`list="l-${o.list}"`:''} ${o.x||''} autocomplete="off"></label>`;
const tgHTML=k=>`<h4>${k}. ${NK[k]}</h4><div class="br tg h"><span></span><span>Tugas</span><span>Jawatan</span></div>${D.tugas[k].map((t,i)=>`<div class="br tg${t.on?'':' off'}"><input type="checkbox" id="c-${k}${i}" data-tk="${k}" data-i="${i}" data-c="on" ${t.on?'checked':''} aria-label="Masukkan tugas ini"><input type="text" id="t-${k}${i}" data-tk="${k}" data-i="${i}" data-c="t" value="${e(t.t)}" aria-label="Tugas"><input type="text" id="j-${k}${i}" data-tk="${k}" data-i="${i}" data-c="j" value="${e(t.j)}" aria-label="Jawatan"></div>`).join('')}<button type="button" class="kecil" data-tambah="${k}">Tambah tugas</button>`;
const mpHTML=()=>D.mp.map((r,i)=>`<div class="br mp">${r.map((v,c)=>`<input type="text" id="mp${i}${c}" data-mp="${i}" data-c="${c}" value="${e(v)}" ${c==1?'list="l-kelas"':''} aria-label="${['Mata pelajaran','Tingkatan','Jumlah masa'][c]} ${i+1}">`).join('')}</div>`).join('');
const skHTML=()=>D.sek.map((r,i)=>`<div class="br sk">${r.map((v,c)=>`<input type="text" id="sk${i}${c}" data-sk="${i}" data-c="${c}" value="${e(v)}" aria-label="${['Nama sekolah','Tahun'][c]} ${i+1}">`).join('')}</div>`).join('');
const dl=(id,a)=>`<datalist id="l-${id}">${a.map(x=>`<option value="${x}">`).join('')}</datalist>`;
const borang=()=>{$('#mIsi').innerHTML=`<div class="lebar borang"><form id="frm">
<label class="ingat"><input type="checkbox" id="ingat" ${ingat?'checked':''}><span><b>Ingat maklumat saya pada peranti ini.</b> Biarkan kosong jika guna komputer yang dikongsi. Maklumat yang diisi tidak dihantar ke mana-mana pelayan.</span></label>
<fieldset><legend>Gambar</legend><div class="gambar"><canvas id="cv" width="432" height="568" aria-label="Pratonton gambar, seret untuk laraskan"></canvas><div><input type="file" id="fail" accept="image/*" hidden><button type="button" class="btn" id="pilihG">Pilih gambar</button> <button type="button" class="kecil" id="buangG" ${D.gambar?'':'hidden'}>Buang gambar</button><p class="nota" id="notaG">Gambar pasport. Selepas pilih, seret gambar dan laraskan saiz.</p><input type="range" id="zumG" min="1" max="3" step="0.01" value="1" aria-label="Besarkan gambar" hidden></div></div></fieldset>
<fieldset><legend>Maklumat diri (1 hingga 11)</legend><div class="g">${inp('nama','1. Nama',{f:1})}${inp('kp','2. No. kad pengenalan',{x:'inputmode="numeric" maxlength="14" placeholder="12 digit"'})}${inp('lahir','3. Tarikh lahir',{x:'placeholder="Diisi sendiri daripada No. KP"'})}
<label>4. Jantina<select id="f-jantina" data-f="jantina">${['','LELAKI','PEREMPUAN'].map(x=>`<option${x==D.jantina?' selected':''}>${x}</option>`).join('')}</select></label>${inp('agama','5. Agama',{list:'agama'})}${inp('kaum','6. Kaum',{list:'kaum'})}${inp('warga','7. Warganegara')}${inp('jpn','8. No. rujukan JPN')}${inp('ikhtisas','9. Kelulusan ikhtisas / tempat',{f:1})}${inp('akademik','10. Kelulusan akademik / tempat',{f:1})}${inp('opsyen','11. Opsyen',{f:1})}</div></fieldset>
<fieldset><legend>Mata pelajaran dan kelas mengajar</legend><div class="br mp h"><span>Mata pelajaran</span><span>Tingkatan</span><span>Masa</span></div><div id="mpK">${mpHTML()}</div><button type="button" class="kecil" data-baris="mp">Tambah baris</button></fieldset>
<fieldset><legend>Perkhidmatan (12 dan 13)</legend><div class="g">${inp('mula','12. Tarikh mula berkhidmat',{f:1,x:'placeholder="cth. 1 MAC 2022"'})}</div><h4>13. Sekolah pernah berkhidmat</h4><div class="br sk h"><span>Nama sekolah</span><span>Tahun</span></div><div id="skK">${skHTML()}</div><button type="button" class="kecil" data-baris="sek">Tambah baris</button></fieldset>
<fieldset><legend>14. Tugas-tugas khas</legend><p class="nota" style="margin:0">Diisi sendiri daripada manual 2027. Buang tanda untuk keluarkan daripada borang, atau ubah perkataannya.</p><div id="tgK">${'ABC'.split('').map(tgHTML).join('')}</div></fieldset>
<fieldset><legend>Hubungan (15 hingga 17)</legend><div class="g"><label class="f">15. Alamat rumah<textarea id="f-alamat" data-f="alamat" rows="3">${e(D.alamat)}</textarea></label>${inp('tel','16. No. telefon',{x:'inputmode="tel"'})}${inp('emel','17. E-mel',{x:'inputmode="email"'})}</div></fieldset>
<button type="button" class="kecil" id="kosongkan">Kosongkan borang ini</button>
${dl('agama',['ISLAM','BUDDHA','HINDU','KRISTIAN','SIKH'])}${dl('kaum',['MELAYU','CINA','INDIA','ORANG ASLI'])}${dl('kelas',Object.keys(DATA.kelas).sort())}</form>
<div class="bawah"><button type="button" class="btn" id="lompat">Lihat pratonton</button><button type="button" class="btn u" id="muat2">Muat turun PDF</button></div><div class="lihat"><div class="tindak"><button class="btn u" id="muat">Muat turun PDF</button><span class="nota">Pratonton di bawah sama dengan PDF</span></div><p class="status" id="status" role="status"></p><div class="kertas" id="kertas"></div></div></div>`;lukisG();lihat()};
const data4=()=>({...D,tahun:DATA.tahun,tugas:Object.fromEntries(Object.entries(D.tugas).map(([k,v])=>[k,v.filter(t=>t.on&&(t.t||t.j)).map(t=>[t.t,t.j])]))});
const WAJIB=[['kp','2'],['lahir','3'],['jantina','4'],['agama','5'],['kaum','6'],['warga','7'],['jpn','8'],['ikhtisas','9'],['akademik','10'],['opsyen','11'],['mula','12'],['alamat','15'],['tel','16'],['emel','17']];
const lihat=()=>{const K=$('#kertas');if(!K)return;const s=K.scrollTop;K.innerHTML=BORANG.svg(data4());K.scrollTop=s;const b=WAJIB.filter(([k])=>!String(D[k]).trim()).map(x=>x[1]);if(!D.gambar)b.unshift('gambar');$('#status').textContent=b.length?'Belum diisi: '+b.join(', ')+'. Boleh dimuat turun bila-bila masa.':'Semua bahagian sudah diisi.'};
const ubah=()=>{st.simpan();clearTimeout(masa);masa=setTimeout(lihat,160)};
const BLN=['JANUARI','FEBRUARI','MAC','APRIL','MEI','JUN','JULAI','OGOS','SEPTEMBER','OKTOBER','NOVEMBER','DISEMBER'];
const dariKP=v=>{const s=v.replace(/\D/g,'');if(s.length!=12)return;const y=+s.slice(0,2),b=+s.slice(2,4),h=+s.slice(4,6),Y=y>new Date().getFullYear()%100?1900+y:2000+y,t=new Date(Y,b-1,h);if(t.getMonth()!=b-1||t.getDate()!=h)return;D.lahir=`${h} ${BLN[b-1]} ${Y}`;D.jantina=+s[11]%2?'LELAKI':'PEREMPUAN';$('#f-lahir').value=D.lahir;$('#f-jantina').value=D.jantina};
const T=$('#tIsi');
T.addEventListener('input',v=>{const x=v.target,s=x.dataset;if(s.f){D[s.f]=x.value;if(s.f=='kp')dariKP(x.value)}else if(s.mp)D.mp[s.mp][s.c]=x.value;else if(s.sk)D.sek[s.sk][s.c]=x.value;
  else if(s.tk){const t=D.tugas[s.tk][s.i];if(s.c=='on'){t.on=x.checked?1:0;x.parentElement.classList.toggle('off',!x.checked)}else{if(!t.s&&s.c=='t'&&!t.o)t.o=t.t;if(!t.s&&s.c=='j')t.oj=1;t[s.c]=x.value}}
  else if(x.id=='ingat')ingat=x.checked;else if(x.id=='zumG'){z=+x.value;potong();return}else return;ubah()});
T.addEventListener('submit',v=>v.preventDefault());
T.addEventListener('click',async v=>{const x=v.target.closest('button');if(!x)return;const s=x.dataset;
  if(s.pdft){const p=+s.pdft,kl=Object.keys(DATA.kelas).filter(k=>DATA.kelas[k]==guru);return muatSenarai(x,$('#tStatus'),()=>PDFJAWATAN.guru({nama:guru,kelas:kl,tugas:tugasGuru(guru),nk:NK,perinci:p}),`${p?'PERINCIAN':'RINGKASAN'}_TUGAS_${namaFail(guru)}_${DATA.tahun}.pdf`)}
  if(s.mod){mod=s.mod;lukisGuru()}
  else if(s.tambah){D.tugas[s.tambah].push({t:'',j:'',on:1,s:1});$('#tgK').innerHTML='ABC'.split('').map(tgHTML).join('');$(`#t-${s.tambah}${D.tugas[s.tambah].length-1}`).focus()}
  else if(s.baris){D[s.baris].push(s.baris=='mp'?['','','']:['','']);$('#mpK').innerHTML=mpHTML();$('#skK').innerHTML=skHTML()}
  else if(x.id=='pilihG')$('#fail').click();else if(x.id=='buangG'){D.gambar='';img=null;lukisG();$('#buangG').hidden=$('#zumG').hidden=true;ubah()}
  else if(x.id=='kosongkan'){if(x.dataset.ya){st.padam();ingat=false;img=null;D=baru(guru);borang()}else{x.dataset.ya=1;x.textContent='Tekan sekali lagi untuk padam semua yang diisi'}}
  else if(x.id=='lompat')$('.lihat').scrollIntoView();else if(x.id=='muat2'){$('.lihat').scrollIntoView();muat($('#muat'))}else if(x.id=='muat')muat(x)});
const simpanFail=async(b,n)=>{if(window.claude?.use){const d=await claude.use('downloads');if(!d)throw Error('Muat turun tidak tersedia dalam paparan ini.');await d.save({filename:n,data:b})}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}};
const muatSenarai=async(x,S,buat,n)=>{x.disabled=true;S.textContent='Menyediakan PDF...';await new Promise(r=>setTimeout(r,30));try{await simpanFail(buat(),n);S.textContent='PDF disediakan: '+n}catch(q){S.textContent='PDF belum dimuat turun. '+(q.message||'')+' Cuba tekan sekali lagi.'}x.disabled=false};
const namaFail=s=>s.toUpperCase().replace(/[^A-Z0-9 ]/g,'').trim().replace(/\s+/g,'_');
$('#bPdf').addEventListener('click',v=>{const x=v.target.closest('button');if(!x)return;const t=x.dataset.pdf=='tugas',q=$('#bTapis').value.trim(),b=BID[bid];
  muatSenarai(x,$('#bStatus'),()=>PDFJAWATAN.bidang({nama:b[1],ketua:b[3]+': '+b[2],unit:unitPapar,tugas:t,tapis:q}),`${t?'JAWATAN_DAN_TUGAS':'JAWATAN'}_${namaFail(b[1])}${q?'_'+namaFail(q):''}_${DATA.tahun}.pdf`)});
const muat=async x=>{const S=$('#status');x.disabled=true;S.textContent='Menyediakan PDF...';try{
    const b=BORANG.pdf(data4()),n=(D.nama||guru).toUpperCase().replace(/[^A-Z0-9 ]/g,'').trim().replace(/\s+/g,'_')+'_'+DATA.tahun+'.pdf';
    await simpanFail(b,n);S.textContent='PDF disediakan: '+n}catch(q){S.textContent='PDF belum dimuat turun. '+(q.message||'')+' Cuba tekan sekali lagi.'}x.disabled=false};
/* gambar */
let img=null,z=1,gx=.5,gy=.35;
const lukisG=()=>{const c=$('#cv');if(!c)return;const g=c.getContext('2d');g.fillStyle='#fbf6e6';g.fillRect(0,0,432,568);
  if(img){const s=Math.max(432/img.width,568/img.height)*z,w=img.width*s,h=img.height*s;g.fillStyle='#fff';g.fillRect(0,0,432,568);g.drawImage(img,-(w-432)*gx,-(h-568)*gy,w,h)}
  else if(D.gambar){const i=new Image;i.onload=()=>g.drawImage(i,0,0,432,568);i.src=D.gambar}else{g.fillStyle='#8a7672';g.font='600 34px Archivo,Arial';g.textAlign='center';g.fillText('Tiada gambar',216,292)}};
const potong=()=>{lukisG();D.gambar=$('#cv').toDataURL('image/jpeg',.86);ubah()};
T.addEventListener('change',v=>{if(v.target.id!='fail')return;const f=v.target.files[0];if(!f)return;const i=new Image;i.onload=()=>{img=i;z=1;gx=.5;gy=.35;$('#zumG').value=1;$('#zumG').hidden=$('#buangG').hidden=false;$('#notaG').textContent='Seret gambar untuk laraskan kedudukan.';potong();URL.revokeObjectURL(i.src)};i.onerror=()=>$('#notaG').textContent='Fail ini tidak dapat dibuka. Guna gambar JPG atau PNG.';i.src=URL.createObjectURL(f);v.target.value=''});
let tr=null;T.addEventListener('pointerdown',v=>{if(v.target.id=='cv'&&img){tr=[v.clientX,v.clientY,gx,gy];v.target.setPointerCapture(v.pointerId)}});
T.addEventListener('pointermove',v=>{if(!tr)return;const s=Math.max(432/img.width,568/img.height)*z,k=4,w=img.width*s-432,h=img.height*s-568,c=x=>Math.min(1,Math.max(0,x));if(w>1)gx=c(tr[2]-(v.clientX-tr[0])*k/w);if(h>1)gy=c(tr[3]-(v.clientY-tr[1])*k/h);lukisG()});
T.addEventListener('pointerup',()=>{if(tr){tr=null;potong()}});

/* ---------- navigasi ---------- */
let pergi='';
document.addEventListener('click',v=>{const pt=v.target.closest('[data-pt]');if(pt)return bukaPerincian(pt.dataset.pt);const g=v.target.closest('[data-guru]'),u=v.target.closest('[data-u]');if(g){mod='ringkas';bukaGuru(g.dataset.guru)}if(u){v.preventDefault();bukaUnit(u.dataset.u)}});
const laluan=()=>{const h=location.hash.slice(1)||'utama',p=BID[h]?'bidang':['utama','pelan','tugas'].includes(h)?h:'utama';
  for(const s of['utama','bidang','pelan','tugas'])$('#v-'+s).hidden=s!=p;
  $$('#nav a').forEach(a=>{const y=a.hash=='#'+(BID[h]?h:p);y?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(y&&a.parentElement.scrollWidth>a.parentElement.clientWidth)a.parentElement.scrollLeft=a.hash=='#utama'?0:a.offsetLeft-a.parentElement.offsetLeft-120});
  if(p=='utama'||p=='pelan'){$(p=='utama'?'#pentas1':'#pentas2').prepend($('#model'));if(p=='utama'&&blok)setBlok('');M&&M.saiz()}
  scrollTo(0,0);if(BID[h]){bid=h;$('#bTapis').value='';$('#bTajuk').textContent=BID[h][1];$('#bKetua').textContent=`${BID[h][3]}: ${BID[h][2]}`;papar();if(pergi){const x=pergi;pergi='';requestAnimationFrame(()=>bukaUnit(x))}}};
addEventListener('hashchange',laluan);
/* fon borang untuk pratonton */
for(const[w,k]of[['400','R'],['700','B']]){const f=new FontFace('Borang',`url(data:font/ttf;base64,${ASET[k]})`,{weight:w});document.fonts.add(f);f.load()}
try{const n=sessionStorage.getItem(KEY+'_');if(n&&SEMUA.includes(n))bukaGuru(n,0)}catch(x){}
laluan();
}
