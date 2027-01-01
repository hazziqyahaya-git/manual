/* BORANG MAKLUMAT GURU: satu susun atur, dilukis ke pratonton (SVG) dan PDF (jsPDF) */
{
const W=595.28,H=841.89,L=66,R=529,T=66,B=776;
let doc0;
const newDoc=()=>{const d=new jspdf.jsPDF({unit:'pt',format:'a4',compress:true});
  d.addFileToVFS('R.ttf',ASET.R);d.addFont('R.ttf','Borang','normal');
  d.addFileToVFS('B.ttf',ASET.B);d.addFont('B.ttf','Borang','bold');d.setFont('Borang','normal');return d};
const up=s=>(s||'').toUpperCase();
const susun=d=>{
  doc0=doc0||newDoc();const m=doc0,P=[];let p,y;
  const wrap=(s,w,z,b)=>{m.setFont('Borang',b?'bold':'normal');m.setFontSize(z);
    return String(s??'').split('\n').flatMap(q=>m.splitTextToSize(q.trim()||' ',w))};
  const page=()=>{p=[];P.push(p);p.push(['r',L-4,T-4,R-L+8,B-T+8,2.2],['r',L,T,R-L,B-T,.6]);y=T+24};
  const t=(s,x,yy,z=11,b=0,a='l')=>p.push(['t',String(s),x,yy,z,b,a]);
  const need=h=>{if(y+h>B-8)page()};
  const field=(n,label,val)=>{
    const a=wrap(label,140,11),v=wrap(': '+(val||''),R-10-266,11),h=Math.max(a.length,v.length)*14;need(h+2);
    t(n,90,y);a.forEach((s,i)=>t(s,118,y+i*14));v.forEach((s,i)=>t(s,266,y+i*14));y+=h+1.5};
  const table=(x,cols,head,rows,min,z=10)=>{
    const lh=z+2.2,line=h=>{let X=x;for(const w of cols){p.push(['r',X,y,w,h,.7]);X+=w}};
    const row=(c,b,al)=>{const s=c.map((v,i)=>wrap(v,cols[i]-9,z,b)),h=Math.max(...s.map(q=>q.length))*lh+5.5;
      if(y+h>B-8){page();if(!b)row(head,1,cols.map(()=>'c'))}
      line(h);let X=x;s.forEach((q,i)=>{const o=(h-q.length*lh)/2+z*.86;q.forEach((r,k)=>r.trim()&&t(r,al[i]=='c'?X+cols[i]/2:X+5,y+o+k*lh,z,b,al[i]));X+=cols[i]});y+=h};
    y-=9;need(46);row(head,1,cols.map(()=>'c'));
    const r=rows.slice();while(r.length<min)r.push(cols.map(()=>''));
    r.forEach((c,i)=>row([(i+1)+'.',...c.slice(1)],0,['c','l',...cols.slice(2).map(()=>'c')]));y+=15};
  page();
  p.push(['i','lencana',84,T+9,60*ASET.nisbah,60],['i','logo',R-78,T+9,60,60]);
  t('SEKOLAH MENENGAH KEBANGSAAN SERI PAGI',W/2,T+22,14,1,'c');t('70450 SEREMBAN, NEGERI SEMBILAN',W/2,T+41,14,1,'c');
  t('MAKLUMAT GURU '+d.tahun,W/2,T+72,12.5,1,'c');
  p.push(['r',W/2-37,T+82,74,96,.8]);if(d.gambar)p.push(['i',d.gambar,W/2-34.5,T+84.5,69,91]);else t('GAMBAR',W/2,T+134,9,0,'c');
  y=T+202;
  field('1.','NAMA',up(d.nama));field('2.','NO KAD PENGENALAN',d.kp);field('3.','TARIKH LAHIR',up(d.lahir));field('4.','JANTINA',up(d.jantina));
  field('5.','AGAMA',up(d.agama));field('6.','KAUM',up(d.kaum));field('7.','WARGANEGARA',up(d.warga));field('8.','NO. RUJUKAN JPN',up(d.jpn));
  field('9.','KELULUSAN IKHTISAS / TEMPAT',up(d.ikhtisas));field('10.','KELULUSAN AKADEMIK / TEMPAT',up(d.akademik));field('11.','OPSYEN',up(d.opsyen));
  y+=4;need(60);t('MATA PELAJARAN DAN KELAS MENGAJAR',W/2+18,y,11,0,'c');y+=14;
  table(112,[28,214,98,66],['BIL','MATA PELAJARAN','TINGKATAN','JUMLAH MASA'],d.mp.filter(r=>r.some(Boolean)).map(r=>['',up(r[0]),up(r[1]),up(r[2])]),6);
  field('12.','TARIKH MULA BERKHIDMAT',up(d.mula));
  need(60);t('13.',90,y);t('NAMA SEKOLAH PERNAH BERKHIDMAT / TAHUN :',118,y);y+=14;
  table(112,[28,308,70],['BIL','NAMA SEKOLAH','TAHUN'],d.sek.filter(r=>r.some(Boolean)).map(r=>['',up(r[0]),up(r[1])]),3);
  page();t('14.',86,y,11);t('TUGAS-TUGAS KHAS',112,y,11);y+=16;
  [['A.','PENTADBIRAN / KURIKULUM','A',8],['B.','HAL EHWAL MURID (HEM)','B',4],['C.','KOKURIKULUM','C',5]].forEach(([n,h,k,min])=>{
    need(60);t(n,112,y);t(h,128,y);y+=14;
    table(100,[28,262,122],['BIL','TUGAS','JAWATAN'],d.tugas[k].map(r=>['',up(r[0]),up(r[1])]),min,9.5)});
  const al=wrap(': '+(d.alamat||''),R-10-266,11).length*14;need(al+48);
  field('15.','ALAMAT RUMAH',d.alamat);y+=8;field('16.','NO TELEFON',d.tel);field('17.','E-MEL',d.emel);
  P.forEach((q,i)=>P.length>1&&q.push(['t',`${i+1} / ${P.length}`,W/2,B+18,8,0,'c']));
  return P};
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const src=k=>k.startsWith('data:')?k:ASET[k];
window.BORANG={dok:newDoc,
  svg:d=>susun(d).map((p,i)=>`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Pratonton muka surat ${i+1}">`+p.map(o=>o[0]=='t'
    ?`<text x="${o[2]}" y="${o[3]}" font-size="${o[4]}"${o[5]?' font-weight="700"':''}${o[6]=='c'?' text-anchor="middle"':''}>${e(o[1])}</text>`
    :o[0]=='r'?`<rect x="${o[1]}" y="${o[2]}" width="${o[3]}" height="${o[4]}" fill="none" stroke="#000" stroke-width="${o[5]}"/>`
    :`<image href="${src(o[1])}" x="${o[2]}" y="${o[3]}" width="${o[4]}" height="${o[5]}"/>`).join('')+'</svg>').join(''),
  pdf:d=>{const D=newDoc();D.setProperties({title:'Maklumat Guru '+d.tahun+' - '+d.nama});
    susun(d).forEach((p,i)=>{i&&D.addPage();p.forEach(o=>{
      if(o[0]=='t'){D.setFont('Borang',o[5]?'bold':'normal');D.setFontSize(o[4]);D.text(o[1],o[2],o[3],o[6]=='c'?{align:'center'}:{})}
      else if(o[0]=='r'){D.setLineWidth(o[5]);D.rect(o[1],o[2],o[3],o[4])}
      else D.addImage(src(o[1]),src(o[1]).includes('jpeg')?'JPEG':'PNG',o[2],o[3],o[4],o[5],undefined,'FAST')})});
    return D.output('blob')}};
}
