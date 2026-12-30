/* PERINCIAN TUGAS: padankan jawatan dengan senarai tugas dalam manual. Tiada tugas direka; jika manual tiada, dinyatakan. */
{
const U=DATA.unit,unit=i=>U.find(u=>u.id==i);
/* unit tanpa senarai sendiri -> unit yang memegang senarai bersama */
const INDUK={'2.5.1':'2.5','2.5.5':'2.5.6','2.14':'2.14.15'};U.forEach(u=>{if(/^2\.14\.\d+$/.test(u.id)&&!u.tugas.length)INDUK[u.id]='2.14.15'});
const pecah=u=>{const o=[];for(const[h,t]of u.tugas){let k={h,i:[],u:u.id};for(const x of t)if(x[0]==0){if(k.i.length)o.push(k);k={h:x[1],i:[],u:u.id}}else k.i.push(x);if(k.i.length)o.push(k)}return o};
const cari=(id,re)=>pecah(unit(id)).filter(s=>re.test(s.h));
const nota=(s,n)=>s.map(x=>({...x,n}));
const KOKO={'4.3':'4.3.8','4.4':'4.4.19','4.5':'4.5.19'};
window.PERINCIAN=(u,m)=>{const R=m[0],S=m[3]||'',semua=pecah(u);let a=null;const id=u.id,g=id.split('.').slice(0,2).join('.');
  if(id=='1.9')a=/Operator/.test(R)?[semua[2]]:/Setiausaha/.test(R)?[semua[0]]:/AJK/.test(R)?[semua[1]]:null;
  else if(id=='1.13'){const i=/Penasihat|Ex-/.test(R)?[0]:/^Naib/.test(R)?[2]:/^Yang/.test(R)?[1]:/^Penolong Set/.test(R)?[4]:/^Set/.test(R)?[3]:/Bendahari/.test(R)?[5]:/Audit/.test(R)?[8]:[6,7];a=[{h:'',i:i.map(k=>semua[0].i[k]),u:id}]}
  else if(id=='3.2'){const lpp=/LPP/.test(S)&&/LPP|Setiausaha|AJK/.test(R);a=lpp?[semua[2]]:/^Setiausaha/.test(R)?[semua[1],semua[0]]:[semua[0]]}
  else if(id=='2.3'){const t=u.tugas[0][1],k=t.findIndex((x,i)=>i&&x[0]==1),f=(p,q)=>({h:t[p][1],i:t.slice(p+1,q).map(x=>[x[0]-1,x[1]]),u:id}),D=f(0,k),L=f(k),B={h:'PBS dan PBD',i:u.tugas[1][1],u:id};
    a=/Dalaman/.test(S)?[D]:/SPM|Luaran/.test(S)?[L]:/^PB[SD]$/.test(S)?[B,L]:/PAJSK/.test(S)?[B]:null;return{utama:a||[D,L,B],penuh:a?[D,L,B]:[]}}
  else if(id=='3.14')a=/^Guru/.test(R)?semua:nota([pecah(unit('1.9'))[1]],'Manual tiada senarai khusus untuk Penyelaras Tingkatan dalam unit 3.14. Ini senarai daripada unit 1.9 Pengkalan Data.');
  else if(id=='4.1')a=/^Setiausaha Kokurikulum/.test(R)?cari('4.2',/^Setiausaha Kokurikulum/):/Setiausaha Sukan/.test(R)?cari('4.5.19',/^Setiausaha Majlis/):[];
  else if(id=='4.2'){a=cari('4.2',/^Penyelaras Kokurikulum/);const b={'Badan Beruniform':'4.3.8','Persatuan dan Kelab':'4.4.19','Sukan dan Permainan':'4.5.19'}[R];if(b)a=[...a,...cari(b,/^Ketua Penyelaras/)]}
  else if(KOKO[g]&&u.bidang=='KOKO'){const s=KOKO[g];
    if(id==g)a=/SU Sukan/.test(R)?cari(s,/^Setiausaha Majlis/):nota(pecah(unit(s)),'Senarai tugas bahagian ini dalam manual.');
    else if(/^Ketua Guru Penasihat/.test(R))a=cari(s,/^Ketua Guru Penasihat/);
    else a=nota(cari(s,/^Ketua Guru Penasihat/),'Manual hanya menyenaraikan tugas Ketua Guru Penasihat. Gunakan sebagai rujukan tugas unit.');
    return{utama:a,penuh:[]}}
  if(!a&&!semua.length&&INDUK[id])a=nota(pecah(unit(INDUK[id])),`Senarai tugas bersama ${id=='2.5.1'?'unit 2.5':'bahagian ini'} dalam manual.`);
  const utama=(a||semua).filter(Boolean),khusus=a&&semua.length&&utama.length&&utama.reduce((n,x)=>n+x.i.length,0)<semua.reduce((n,x)=>n+x.i.length,0)&&utama.every(x=>x.u==id);
  return{utama,penuh:khusus?semua:[]}};
}
