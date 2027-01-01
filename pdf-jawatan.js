/* PDF SENARAI JAWATAN (setiap bidang) DAN RINGKASAN TUGAS GURU */
{
const W=595.28,H=841.89,L=42,R=W-42,BW=H-46,HATI=[140,24,28],KRIM=[251,246,230],GARIS=[214,200,180];
const buka=(tajuk,sub,nota)=>{const d=BORANG.dok();let y=0;
  const fon=(z,b,c=[35,20,22])=>{d.setFont('Borang',b?'bold':'normal');d.setFontSize(z);d.setTextColor(...c)};
  const balut=(s,w,z,b)=>{d.setFont('Borang',b?'bold':'normal');d.setFontSize(z);return d.splitTextToSize(String(s||''),w)};
  const muka=()=>{d.addPage();y=46};const perlu=h=>{if(y+h>BW)muka()};
  d.addImage(ASET.lencana,'PNG',L,30,54*ASET.nisbah,54,undefined,'FAST');d.addImage(ASET.logo,'PNG',R-54,30,54,54,undefined,'FAST');
  fon(12,1);d.text('SEKOLAH MENENGAH KEBANGSAAN SERI PAGI',W/2,42,{align:'center'});fon(10);d.text('70450 SEREMBAN, NEGERI SEMBILAN',W/2,55,{align:'center'});
  fon(14,1,HATI);const tj=balut(tajuk,R-L-140,14,1);tj.forEach((s,i)=>d.text(s,W/2,76+i*16,{align:'center'}));y=76+(tj.length-1)*16;if(sub){fon(10.5);balut(sub,R-L-140,10.5).forEach(s=>{y+=14;d.text(s,W/2,y,{align:'center'})})}
  if(nota){fon(9.5,0,[109,90,88]);y+=13;d.text(nota,W/2,y,{align:'center'})}
  y=Math.max(y,86)+10;d.setDrawColor(...HATI);d.setLineWidth(1.5);d.line(L,y,R,y);y+=12;
  const A={
    bar(s,lagi=40){const t=balut(s,R-L-16,11.5,1),h=t.length*14+8;perlu(h+lagi);d.setFillColor(...HATI);d.rect(L,y,R-L,h,'F');fon(11.5,1,[255,255,255]);t.forEach((q,i)=>d.text(q,L+8,y+15+i*14));y+=h},
    sub(s){const t=balut(s,R-L-16,10.5,1),h=t.length*13+7;perlu(h+18);d.setFillColor(...KRIM);d.rect(L,y,R-L,h,'F');fon(10.5,1,HATI);t.forEach((q,i)=>d.text(q,L+8,y+13+i*13));y+=h},
    baris(c,w,tebal=-1,ulang=''){if(ulang&&!c[0]&&y+19>BW)c[0]=ulang+' (samb.)';const t=c.map((s,i)=>balut(s,w[i]-14,10,i==tebal)),h=Math.max(...t.map(q=>q.length))*12.5+6.5;const baru=y+h>BW;if(baru)muka();let x=L;t.forEach((q,i)=>{fon(10,i==tebal);q.forEach((s,k)=>d.text(s,x+8,y+12.5+k*12.5));x+=w[i]});y+=h;d.setDrawColor(...GARIS);d.setLineWidth(.5);d.line(L,y,R,y);return baru},
    senarai(ts){let n=0;for(const[l,s]of ts){if(l==0){A.kecil(s);n=0;continue}const k=l>1?24+(l-2)*12:0,t=balut(s,R-L-34-k,10),h=t.length*12.5+2;perlu(h);fon(10);d.text(l>1?'-':++n+'.',L+8+k,y+11);t.forEach((q,i)=>d.text(q,L+26+k,y+11+i*12.5));y+=h}y+=4},
    kecil(s){const t=balut(s,R-L-16,10.5,1);perlu(t.length*13+22);y+=4;fon(10.5,1,HATI);t.forEach(q=>{y+=12;d.text(q,L+8,y)});y+=3},
    nota(s){const t=balut(s,R-L-16,9.5);perlu(t.length*12+4);fon(9.5,0,[109,90,88]);t.forEach(q=>{y+=12;d.text(q,L+8,y)});y+=4},
    ruang(n){y+=n},
    tamat(){const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);fon(8.5,0,[109,90,88]);d.text('Manual Pengurusan '+DATA.tahun+', SMK Seri Pagi',L,H-24);d.text(`${i} / ${n}`,R,H-24,{align:'right'})}d.setProperties({title:tajuk});return d.output('blob')}};
  return A};
const nm=n=>n=='?'?'(Belum dilantik)':n[0]=='*'?n.slice(1):n;
window.PDFJAWATAN={
  bidang(o){const A=buka((o.tugas?'JAWATAN DAN SENARAI TUGAS ':'SENARAI JAWATAN ')+DATA.tahun+'\n'+o.nama.toUpperCase(),o.ketua,o.tapis?'Ditapis: '+o.tapis:''),w=[170,216,R-L-386];
    for(const u of o.unit){A.bar(u.id+'  '+u.tajuk,u.ahli.length?46:0);let s='',p='';for(const m of u.ahli){if(m[3]!=s){s=m[3];p='';if(s)A.sub(s)}A.baris([m[0]==p?'':m[0],nm(m[1]),m[2]],w,1,m[0]);p=m[0]}
      if(o.tugas)for(const[h,t]of u.tugas){A.kecil(h?'Tugas: '+h:'Senarai tugas');A.senarai(t)}A.ruang(14)}
    return A.tamat()},
  guru(o){const A=buka((o.perinci?'PERINCIAN TUGAS ':'RINGKASAN TUGAS ')+DATA.tahun,o.nama.toUpperCase(),`${o.tugas.length} tugas${o.kelas.length?', guru tingkatan '+o.kelas.join(', '):''}`),w=[290,R-L-290];
    for(const k in o.nk){const l=o.tugas.filter(t=>t.k==k);A.bar(o.nk[k]+` (${l.length})`,20);if(!l.length)A.nota('Tiada tugas dinamakan dalam manual.');l.forEach(t=>A.baris([t.t,t.j.join(' / ')],w,0));A.ruang(12)}
    if(o.perinci)for(const t of o.tugas){A.bar(t.t,60);A.nota('Jawatan: '+t.j.join(' / '));const ada=new Set;let n=0;for(const[id,i]of t.m){const u=DATA.unit.find(u=>u.id==id);for(const g of PERINCIAN(u,u.ahli[i]).utama){const k=g.u+g.h+g.i.length+g.i[0][1];if(ada.has(k))continue;ada.add(k);n++;if(g.n)A.nota(g.n);if(g.h&&g.h!='Guru Tingkatan')A.kecil(g.h);A.senarai(g.i)}}if(!n)A.nota('Manual tidak menyenaraikan tugas khusus untuk jawatan ini.');A.ruang(10)}
    return A.tamat()}};
}
