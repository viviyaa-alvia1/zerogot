const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement,safe=f=>{try{return f()}catch(e){}};
/* FOTO TIM: isi photo di js/config.js (TEAM_PHOTOS). */
const TEAM=[{n:'Rakha Bari Zhafran',i:'Universitas Indonesia',r:'Anggota tim'},{n:'Alvia Setyani Putri',i:'Universitas Indonesia',r:'Anggota tim'},{n:'Muhammad Rizal',i:'Difabel',r:'Anggota tim'},{n:'Yuyun Yuningsih',i:'Universitas Satya Negara Indonesia',r:'Anggota tim'}];
const PAGES=[['home','s-booth','Beranda'],['tutorial','s-tap','Cara pakai'],['simulasi','s-bins','Simulasi booth'],['ai','s-eye','AI Zerogot'],['dasbor','s-chart','Dasbor'],['maggot','s-maggot','Maggot'],['inklusi','s-access','Inklusi'],['peta','s-map','Peta UI'],['tanya','s-chat','Tanya AI'],['tim','s-team','Tim'],['kontak','s-mail','Kontak']];
const CATS=[{n:'Botol & kaleng',col:'#4aa3ff',say:'tutup biru'},{n:'Organik',col:'#3ddc84',say:'tutup hijau'},{n:'Residu',col:'#9ca3af',say:'tutup abu'}];
const ITEMS=[{n:'Botol plastik',s:'i-bottle',c:0,p:96,kg:.03},{n:'Kaleng minuman',s:'i-can',c:0,p:93,kg:.02},{n:'Sisa nasi dan lauk',s:'i-food',c:1,p:95,kg:.25},{n:'Kulit pisang',s:'i-peel',c:1,p:91,kg:.1},{n:'Tisu bekas',s:'i-tissue',c:2,p:88,kg:.01},{n:'Bungkus mi berbumbu',s:'i-wrap',c:2,p:57,kg:.03,amb:1}];
const CARDS=[['01','Pilah','Kamera AI mengenali sampah dan hanya satu tutup yang benar terbuka, dipandu lampu dan suara.','s-booth','simulasi','#3a4fc4,#1c2a78'],['02','Kenali','AI 1 berjalan di perangkat, cepat dan tetap bekerja saat internet lemah.','s-eye','ai','#0f7a8a,#0c3b5e'],['03','Prediksi','AI 2 memprediksi kapan tong penuh dan menyusun rute petugas.','s-chart','dasbor','#7a3fb8,#2c1f6b'],['04','Manfaatkan','Sisa makanan bersih diangkut segar ke biopond maggot BSF.','s-maggot','maggot','#1f8a5a,#0c4a40'],['05','Inklusi','Dirancang bersama penyandang disabilitas: bebas sentuh, bersuara, dan bertaktil.','s-access','inklusi','#b8456a,#4a1f6b']];
const STEPS=[['Selamat datang','Zerogot memilah sampah dengan AI. Kamu tidak perlu akun atau aplikasi.','s-booth'],['Dekati booth','Sensor gerak mengaktifkan kamera dan panduan suara. Ikuti jalur pemandu kuning di lantai.','s-tap'],['Tunjukkan sampahmu','AI 1 mengenali tiga jenis: botol dan kaleng, organik atau sisa makanan, dan residu.','s-eye'],['Ikuti lampu dan suara','Hanya satu tutup terbuka tanpa disentuh. Biru untuk botol dan kaleng, hijau untuk organik, abu untuk residu.','s-bins'],['Kalau AI ragu','Booth bertanya. Pilih kategori lewat tombol taktil atau layar, lalu petugas meninjaunya.','s-access'],['Sampahmu berguna','Data masuk dasbor, AI 2 memprediksi tong penuh, dan sisa makanan segar diangkut ke maggot.','s-maggot']];
const INK=[['Tunanetra dan low vision','Tutup selektif tanpa meraba, panduan suara, tombol taktil dan braille, kontras tinggi, teks dapat diperbesar.'],['Tuli dan gangguan dengar','Lampu LED berwarna, ikon besar sebagai penanda tutup terbuka, notifikasi teks dan getar.'],['Pengguna kursi roda','Tutup terbuka otomatis tanpa sentuh, tinggi lubang buang sesuai jangkauan, ruang manuver cukup.'],['Disabilitas intelektual dan pengguna awam','Antarmuka ikon dan warna, bahasa mudah, panduan suara berkalimat pendek.'],['Literasi digital rendah','Tanpa akun dan tanpa smartphone. Relawan mendampingi di awal peluncuran.'],['Kelompok rentan ekonomi','Booth gratis dan ada peluang menjadi mitra pengelola maggot atau pengumpul.']];
const TOUR=[{p:'home',t:'#nav',h:'Menu halaman',d:'Setiap halaman punya ilustrasinya sendiri. Klik salah satu untuk berpindah halaman.'},{t:'#bV',h:'Panduan suara',d:'Tekan tombol ini agar tutorial, hasil scan, dan kartu inklusi dibacakan.'},{t:'#fzBox',h:'Ukuran teks',d:'A+ memperbesar dan A- memperkecil seluruh teks website.'},{t:'#bC',h:'Mode kontras tinggi',d:'Tekan untuk tampilan hitam dengan teks kuning dan putih yang lebih jelas.'},{t:'#bL',h:'Posisi menu',d:'Pindahkan menu dari samping kiri ke tengah atas, sesuai kenyamananmu.'},{t:'#nx',h:'Geser kartu',d:'Tekan Berikutnya atau Sebelumnya untuk menjelajahi fitur Zerogot. Kartu tengah punya tombol Pelajari.'},{p:'simulasi',t:'#items',h:'Pilih sampah',d:'Tekan salah satu sampah. AI akan memindainya, lalu satu tutup yang benar terbuka.'},{t:'#status',h:'Hasil dan panduan',d:'Di sini muncul hasil scan. Kalau AI ragu, kamu diminta memilih kategori sendiri.'},{p:'dasbor',t:'#boothRows',h:'Status booth',d:'Tekan nama booth untuk melihat prakiraan kapan wadahnya penuh.'},{p:'tanya',t:'#qi',h:'Tanya AI',d:'Bingung sampah ini masuk mana? Ketik namanya, AI akan menyarankan wadah yang tepat.'},{p:'maggot',t:'#kg',h:'Kalkulator maggot',d:'Geser untuk mengubah jumlah organik dan melihat maggot, kasgot, dan pendapatannya.'},{p:'home',h:'Selesai',d:'Kamu siap menjelajah. Tombol Tutorial website di kiri atas selalu bisa dipakai lagi.'}];
let voice=false,fsz=0,busy=false,tI=0,idx=0,st={n:0,kg:0,co:0,fill:[20,35,15]};
function say(t){if(!voice||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.rate=.95;speechSynthesis.speak(u)}
function toggleVoice(){voice=!voice;$('#bV').setAttribute('aria-pressed',voice);$('#bV').textContent='Suara: '+(voice?'hidup':'mati');if(voice)say('Panduan suara aktif.');else safe(()=>speechSynthesis.cancel())}
function fz(d){fsz=Math.max(-2,Math.min(4,fsz+d));R.style.fontSize=(16+fsz*2)+'px'}
function toggleHC(){$('#bC').setAttribute('aria-pressed',R.classList.toggle('hc'))}
function toggleLay(){const t=document.body.classList.toggle('top');$('#bL').textContent='Menu: '+(t?'atas':'kiri')}
/* nav */
$('#nav').innerHTML=PAGES.map(p=>`<button data-p="${p[0]}" onclick="go('${p[0]}')"><svg class="ni"><use href="#${p[1]}"/></svg>${p[2]}</button>`).join('');
function go(p,q){if(!PAGES.some(x=>x[0]===p))p='home';if(location.hash!=='#'+p)location.hash=p;$$('.pg').forEach(s=>s.classList.toggle('on',s.id===p));$$('#nav button').forEach(b=>{b.dataset.p===p?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});window.scrollTo(0,0);if(p==='dasbor')drawDash();if(!q)say(PAGES.find(x=>x[0]===p)[2])}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(h&&$('#'+h)&&!$('#'+h).classList.contains('on'))go(h)});
/* carousel */
$('#trk').innerHTML=CARDS.map(c=>`<article class="cd" style="background:linear-gradient(170deg,${c[5]})"><span class="no">${c[0]}</span><svg class="ill"><use href="#${c[3]}"/></svg><h3>${c[1]}</h3><hr><p>${c[2]}</p><button class="lm" onclick="go('${c[4]}')" tabindex="-1">Pelajari</button></article>`).join('');
$('#pr').innerHTML=CARDS.map(()=>'<i></i>').join('');
function slide(d){idx=(idx+(d||0)+CARDS.length)%CARDS.length;const cs=$$('.cd');cs.forEach((c,i)=>{c.classList.toggle('act',i===idx);c.querySelector('.lm').tabIndex=i===idx?0:-1});$$('#pr i').forEach((e,i)=>e.classList.toggle('on',i===idx));const w=$('.cv').clientWidth;$('#trk').style.transform=`translateX(${w/2-(idx*292+135)}px)`;if(d)say(CARDS[idx][1]+'. '+CARDS[idx][2])}
addEventListener('resize',()=>slide(0));
/* tutorial & inklusi & tim */
$('#tutGrid').innerHTML=STEPS.map((s,i)=>`<div class="card"><svg class="ill" style="height:110px"><use href="#${s[2]}"/></svg><h3>Langkah ${i+1}. ${s[0]}</h3><p>${s[1]}</p><button class="sp" data-t="${s[0]}. ${s[1]}" onclick="say(this.dataset.t)">Dengarkan</button></div>`).join('');
const IS=['s-eye','s-chart','s-access','s-tap','s-team','s-maggot'];
$('#inkGrid').innerHTML=INK.map((x,i)=>`<div class="card"><svg class="ill" style="height:100px"><use href="#${IS[i]}"/></svg><h3>${x[0]}</h3><p>${x[1]}</p><button class="sp" data-t="${x[0]}. ${x[1]}" onclick="say(this.dataset.t)">Dengarkan</button></div>`).join('');
TEAM.forEach(m=>{if(CONFIG.teamPhotos&&CONFIG.teamPhotos[m.n])m.photo=CONFIG.teamPhotos[m.n]});
$('#teamGrid').innerHTML=TEAM.map(m=>`<div class="card tm"><div class="ph">${m.photo?`<img src="${m.photo}" alt="Foto ${m.n}">`:'<svg viewBox="0 0 200 160" role="img" aria-label="Foto belum dipasang"><use href="#s-team"/></svg>'}</div><h3>${m.n}</h3><small>${m.i}</small><br><span class="chip" style="margin-top:8px">${m.r}</span></div>`).join('');
/* intro */
$('#iT').innerHTML='ZEROGOT'.split('').map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('');
$('#iTm').innerHTML=TEAM.map((m,i)=>`<li style="--i:${i}"><b>${m.n}</b><small>${m.i}</small></li>`).join('');
function enter(){$('#intro').classList.add('out');setTimeout(()=>{$('#intro').style.display='none';if(!safe(()=>localStorage.getItem('zg-tour')))tour(0)},1000)}
/* particles */
$('#fx').innerHTML=Array.from({length:16},()=>{const s=8+Math.random()*30;return `<i style="left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${14+Math.random()*18}s;animation-delay:-${Math.random()*20}s"></i>`}).join('');
/* tour */
function tour(i){if(i<0)i=0;if(i>=TOUR.length)return tourEnd();tI=i;const s=TOUR[i];$('#blk').style.display='block';if(s.p)go(s.p,1);
 setTimeout(()=>{if($('#blk').style.display!=='block')return;const el=s.t&&$(s.t),vis=el&&el.offsetParent,sp=$('#spot'),tp=$('#tip'),fg=$('#fing');
  $('#tC').textContent='Langkah '+(i+1)+' dari '+TOUR.length;$('#tH').textContent=s.h;$('#tD2').textContent=s.d;$('#tN').textContent=i===TOUR.length-1?'Selesai':'Lanjut';$('#tB').style.visibility=i?'visible':'hidden';tp.style.display='block';sp.style.display='block';
  say(s.h+'. '+s.d);
  const place=()=>{if($('#blk').style.display!=='block')return;const th=tp.offsetHeight,tw=tp.offsetWidth;if(vis){const r=el.getBoundingClientRect();Object.assign(sp.style,{left:r.left-8+'px',top:r.top-8+'px',width:r.width+16+'px',height:r.height+16+'px'});const below=r.bottom+th+30<innerHeight;tp.style.top=(below?r.bottom+22:Math.max(8,r.top-th-22))+'px';tp.style.left=Math.max(12,Math.min(innerWidth-tw-12,r.left+r.width/2-tw/2))+'px';fg.style.display='block';fg.style.left=(r.left+r.width/2)+'px';fg.style.top=(r.top+r.height/2)+'px'}else{Object.assign(sp.style,{left:'50%',top:'50%',width:'0',height:'0'});tp.style.top=(innerHeight/2-th/2)+'px';tp.style.left=(innerWidth/2-tw/2)+'px';fg.style.display='none'}};
  if(vis){el.scrollIntoView({block:'center',inline:'center'});setTimeout(place,350)}else place()},400)}
function tourEnd(){['#blk','#spot','#tip','#fing'].forEach(s=>$(s).style.display='none');safe(()=>localStorage.setItem('zg-tour','1'));safe(()=>speechSynthesis.cancel())}
addEventListener('keydown',e=>{if(e.key==='Escape')tourEnd()});
/* simulasi */
$('#bins').innerHTML=CATS.map((c,i)=>{const x=46+i*92,g=['gB','gG','gS'][i];return `<rect x="${x}" y="230" width="76" height="106" rx="8" fill="url(#${g})"/><rect id="f${i}" x="${x}" y="336" width="76" height="0" rx="4" fill="#fff" opacity=".3"/><rect class="lid" id="lid${i}" x="${x-3}" y="216" width="82" height="14" rx="4" fill="#eaf4ff"/><text x="${x+38}" y="290" text-anchor="middle" font-size="11" font-weight="700" fill="#0a1b3d">${c.n}</text>`}).join('');
$('#items').innerHTML=ITEMS.map((t,i)=>`<button onclick="run(${i})"><svg viewBox="0 0 60 60"><use href="#${t.s}"/></svg>${t.n}</button>`).join('');
function fills(){st.fill.forEach((v,i)=>{const h=1.04*v,r=$('#f'+i);r.setAttribute('height',h);r.setAttribute('y',336-h)})}
const wait=ms=>new Promise(r=>setTimeout(r,ms)),msg=h=>$('#status').innerHTML=h;
async function run(i){if(busy)return;busy=true;$$('#items button').forEach(b=>b.disabled=true);const t=ITEMS[i];
 $('#it').setAttribute('href','#'+t.s);$('#it').classList.add('show');$('#cam').classList.add('scan');$('#scanl').classList.add('on');msg('Memindai '+t.n.toLowerCase()+'...');say('Memindai.');await wait(1400);$('#cam').classList.remove('scan');$('#scanl').classList.remove('on');
 let c=t.c,note='';
 if(t.amb){msg(`AI ragu (keyakinan ${t.p}%). Bungkus ini masuk ke mana?<div class="cs">${CATS.map((k,j)=>`<button style="background:${k.col};color:#0a1b3d" onclick="pick(${j})">${k.n}</button>`).join('')}</div>`);say('Saya ragu. Pilih kategori: botol dan kaleng, organik, atau residu.');c=await new Promise(r=>window.pick=r);note=' Dipilih pengguna dan ditandai untuk ditinjau petugas.'}
 const k=CATS[c],L=$('#l'+c);$('#aiLast').textContent=t.n+', keyakinan '+t.p+'%';$('#aiBar').style.width=t.p+'%';
 $('#lid'+c).classList.add('open');L.classList.add('on');L.style.fill=k.col;
 msg(`<b>${t.n}</b> masuk ke ${k.n}. ${k.say[0].toUpperCase()+k.say.slice(1)} terbuka.${note}`);say(`${t.n} terdeteksi, ${k.say} terbuka.`);
 st.fill[c]=Math.min(100,st.fill[c]+(c===1?6:3));st.n++;st.kg+=t.kg;if(c===1){st.co+=t.kg*.5;B[0].f=Math.min(100,B[0].f+5)}
 fills();$('#sN').textContent=st.n;$('#sK').textContent=st.kg.toFixed(2);$('#sC').textContent=st.co.toFixed(2);
 $('#log').insertAdjacentHTML('afterbegin',`<li>${t.n} masuk ${k.n}</li>`);
 await wait(2200);$('#lid'+c).classList.remove('open');L.classList.remove('on');$('#it').classList.remove('show');
 $$('#items button').forEach(b=>b.disabled=false);busy=false}
/* dasbor */
const B=[{n:'T1 St. Pondok Cina',f:35,r:9},{n:'T2 Stasiun UI',f:52,r:12},{n:'T3 Balairung',f:28,r:6},{n:'T4 FT',f:60,r:10},{n:'T5 FISIP',f:20,r:8}];let sel=1,msgs=[];
const eta=b=>(100-b.f)/b.r;
function drawDash(){$('#boothRows').innerHTML=B.map((b,i)=>`<div class="row"><button class="sp" style="margin:0" onclick="sel=${i};drawDash()" aria-label="Pilih ${b.n}">${i==sel?'Dipilih':b.n.split(' ')[0]}</button><div><div class="bar"><i class="${b.f>=85?'d':b.f>=65?'w':''}" style="width:${b.f}%"></i></div><small>${b.n.slice(3)}</small></div><b>${Math.round(b.f)}% / ${eta(b).toFixed(1)} jam</b></div>`).join('');
 const b=B[sel];$('#fcT').textContent='Prakiraan '+b.n;let pts=[];for(let h=0;h<=8;h++)pts.push(`${20+h*33},${115-Math.min(100,b.f+b.r*h*(1+(h>2&&h<5?.35:0)))*1.05}`);
 $('#fc').innerHTML=`<line x1="20" x2="290" y1="${115-89}" y2="${115-89}" stroke="#ff7b93" stroke-dasharray="4"/><text x="22" y="${108-89}" font-size="8" fill="#ff7b93">ambang alarm 85%</text><polyline points="${pts.join(' ')}" fill="none" stroke="#3ddc84" stroke-width="3"/><text x="20" y="127" font-size="8" fill="#a9bfdc">sekarang</text><text x="250" y="127" font-size="8" fill="#a9bfdc">+8 jam</text>`;
 $('#fcP').textContent=`Diprediksi penuh dalam sekitar ${eta(b).toFixed(1)} jam, termasuk lonjakan jam makan.`;
 $('#route').innerHTML=[...B].sort((a,c)=>eta(a)-eta(c)).map(x=>`<li>${x.n}, sekitar ${eta(x).toFixed(1)} jam</li>`).join('');
 $('#botMsgs').innerHTML=msgs.length?msgs.map(m=>`<p>${m}</p>`).join(''):'<p>Menunggu alarm...</p>'}
setInterval(()=>{B.forEach(b=>{b.f+=b.r/50*(.5+Math.random());if(b.f>=85&&!b.al){b.al=1;msgs.unshift(`Peringatan: ${b.n} organik ${Math.round(b.f)}%. Angkut segera ke biopond.`);msgs=msgs.slice(0,3)}if(b.f>=100){b.f=5;b.al=0;msgs.unshift(`${b.n} sudah dikosongkan.`);msgs=msgs.slice(0,3)}});if($('#dasbor').classList.contains('on'))drawDash()},2500);
function calc(){const k=+$('#kg').value,n=+$('#nb').value;$('#kgV').textContent=k;$('#nbV').textContent=n;const m=k*n*.25,g=k*n*.3;$('#oM').textContent=Math.round(m).toLocaleString('id-ID');$('#oK').textContent=Math.round(g).toLocaleString('id-ID');$('#oR').textContent='Rp'+Math.round(m*5000+g*1500).toLocaleString('id-ID')}
$('#kg').oninput=$('#nb').oninput=calc;calc();fills();

/* intro scroll */
(function(){const I=$('#intro');$('#ib').innerHTML=Array.from({length:24},()=>{const s=8+Math.random()*34;return `<i style="left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${10+Math.random()*16}s;animation-delay:-${Math.random()*14}s"></i>`}).join('');
I.addEventListener('scroll',()=>{const p=I.scrollTop/Math.max(1,I.scrollHeight-I.clientHeight);$('#depT').textContent=Math.round(p*30)+' m';$('#depB').style.height=p*100+'%'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{root:I,threshold:.15});$$('.rv').forEach(e=>io.observe(e))})();
/* peta */
const TI={1:['St. Pondok Cina','Lalu lintas tinggi dan area makan di sekitarnya, sehingga banyak sisa makanan dan botol.'],2:['Stasiun UI','Pintu masuk utama kampus dengan arus orang paling padat.'],3:['Balairung','Pusat kegiatan dan acara kampus, banyak botol minuman.'],4:['FT','Area fakultas dan kantin dengan jumlah pengguna banyak.'],5:['FISIP','Gedung perkuliahan padat dan lokasi uji aksesibilitas bersama mahasiswa disabilitas.']};
const LP='M110 30H330V380Q330 430 280 430H170L120 400H80Q60 400 60 380V180L90 150H330';
const ST=[['Asrama UI',110,30,'h','b'],['Menwa',330,50,'h','l'],['Stasiun UI',330,100,2,'l'],['FEB',120,150,'f','t'],['FIB',172,150,'f','t'],['FISIP',226,150,5,'t'],['FPsi',282,150,'f','t'],['FH',330,200,'f','l'],['Masjid UI',330,280,'h','l'],['St. Pondok Cina',330,350,1,'l'],['RIK',330,395,'f','l'],['FKM',296,430,'f','b'],['Balairung',232,430,3,'b'],['FIK',172,430,'f','b'],['FMIPA',145,415,'f','t'],['Farmasi',92,400,'f','t'],['Vokasi',60,310,'f','r'],['FT',60,200,4,'r']];
(function(){let h=`<path d="${LP}" fill="none" stroke="#4aa3ff" stroke-width="6" stroke-linejoin="round"/><path transform="translate(8 6)" d="${LP}" fill="none" stroke="#ff7b93" stroke-width="4" stroke-linejoin="round"/>`;
ST.forEach(([n,x,y,k,a])=>{const tx=a==='l'?x-17:a==='r'?x+17:x,ty=a==='t'?y-17:a==='b'?y+26:y+4,an=a==='l'?'end':a==='r'?'start':'middle';
 if(typeof k==='number')h+=`<g class="mk" tabindex="0" role="button" aria-label="T${k} ${n}" onclick="mapSel(${k})" onkeydown="if(event.key==='Enter')mapSel(${k})"><circle class="pulse" cx="${x}" cy="${y}" r="13" fill="#3ddc84"/><circle cx="${x}" cy="${y}" r="13" fill="#3ddc84" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="#04261a" font-weight="800">T${k}</text></g>`;
 else h+=`<circle cx="${x}" cy="${y}" r="6" fill="${k==='h'?'#0a1b3d':'#9bf0bd'}" stroke="#fff" stroke-width="2"/>`;
 h+=`<text x="${tx}" y="${ty}" text-anchor="${an}" fill="#dbe9ff">${n}</text>`});$('#map').innerHTML=h})();
function mapSel(k){const t=TI[k];$('#mapInfo').innerHTML=`<span class="chip">Fase 1, pilot MVP</span><h3>T${k} ${t[0]}</h3><p style="margin:0">${t[1]}</p>`;say(`T${k}, ${t[0]}. ${t[1]}`)}
/* tanya ai */
const KB=[[2,['bungkus','kresek','kantong plastik','sedotan','styrofoam','sterofoam','tisu','rokok','puntung','masker','popok','sendok plastik','garpu plastik','permen karet','berminyak','sachet','kemasan','kertas','gelas kopi','gelas kertas'],'Masuk Residu (tutup abu).'],[0,['botol','kaleng','aqua','gelas plastik','tutup botol'],'Masuk Botol dan kaleng (tutup biru).'],[1,['nasi','lauk','sayur','sayuran','buah','kulit','pisang','jeruk','apel','ampas','kopi','teh','tulang','ayam','ikan','roti','mi','mie','bakso','telur','daun','makanan','sisa','semangka','mangga'],'Masuk Organik (tutup hijau).']];
const TIP=['Kosongkan isinya dan bilas bila sempat. Botol bersih bernilai jual dan membantu biaya operasional.','Pastikan bebas plastik, tisu, dan rokok supaya aman menjadi pakan maggot.','Residu tidak masuk daur ulang maupun maggot, jadi dipisahkan agar tidak mengotori dua aliran lainnya.'];
function kb(q){const t=q.toLowerCase();for(const[c,ks,s]of KB)if(ks.some(k=>new RegExp('(^|[^a-z])'+k+'([^a-z]|$)').test(t))){let j=s+' '+TIP[c];if(/bungkus|kemasan|sachet/.test(t))j+=' Jika masih ada sisa makanan di dalamnya, pisahkan isinya ke wadah Organik.';return{k:c,j}}return{k:2,j:'Saya belum yakin. Bila ragu, buang ke Residu dan sebutkan ke petugas agar sampah itu ditinjau.',u:1}}
function addMsg(w,t){const d=document.createElement('div');d.className='msg '+w;d.textContent=t;$('#chat').append(d);$('#chat').scrollTop=1e5;return d}
async function ask(q){q=q.trim().slice(0,80);if(!q)return;$('#qi').value='';addMsg('u',q);const b=addMsg('b','Sedang berpikir...');let r=null,src='Jawaban cepat dari basis aturan Zerogot';
 try{if(CONFIG.aiEndpoint){const res=await fetch(CONFIG.aiEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({item:q})});const o=await res.json();if(o&&[0,1,2].includes(o.k)&&typeof o.j==='string'){r=o;src='Dijawab oleh AI'}}}catch(e){}
 if(!r)r=kb(q);b.textContent='';const c=CATS[r.k];const chip=document.createElement('span');chip.className='chip';chip.style.cssText='background:'+c.col+';color:#0a1b3d';chip.textContent=c.n;const p=document.createElement('div');p.textContent=r.j;const s=document.createElement('small');s.textContent=src;b.append(chip,p,s);say(c.n+'. '+r.j)}
$('#qb').onclick=()=>ask($('#qi').value);$('#qi').onkeydown=e=>{if(e.key==='Enter')ask($('#qi').value)};
$('#qc').innerHTML=['bungkus mi','kulit jeruk','gelas kopi','botol kecap','tisu bekas','sisa nasi'].map(x=>`<button onclick="ask('${x}')">${x}</button>`).join('');
addMsg('b','Halo, saya Zerogot. Tulis nama sampah yang membuatmu bingung, nanti saya sarankan wadahnya.');
/* kontak dan testimoni */
const EMAIL=CONFIG.email;$('#ctIg').href=CONFIG.instagram;$('#ctIg').textContent='Instagram '+CONFIG.instagramHandle;$('#ftIg').href=CONFIG.instagram;$('#ftIg').textContent='Instagram '+CONFIG.instagramHandle;
if(EMAIL){$('#ctEm').href='mailto:'+EMAIL;$('#ctEm').textContent=EMAIL}else{$('#ctEm').textContent='Email tim (segera ditambahkan)';$('#ctEm').removeAttribute('href')}
let FBL=safe(()=>JSON.parse(localStorage.getItem('zg-fb')||'[]'))||[],rate=5;
const stars=n=>'\u2605'.repeat(n)+'\u2606'.repeat(5-n);
function fbCard(f){const d=document.createElement('div');d.className='card';const s=document.createElement('div');s.style.color='var(--gold)';s.textContent=stars(f.r||5);const q=document.createElement('p');q.textContent='\u201C'+f.m+'\u201D';const w=document.createElement('b');w.textContent=(f.n||'Pengguna')+(f.s?', '+f.s:'');d.append(s,q,w);return d}
function renderFb(){const mk=(el,l)=>{el.replaceChildren(...(l.length?l.map(fbCard):[Object.assign(document.createElement('p'),{textContent:'Belum ada testimoni. Jadilah yang pertama memberi masukan.'})]))};mk($('#fbList'),FBL);mk($('#fbHome'),FBL.slice(0,3))}
function setRate(n){rate=n;$$('#stb button').forEach((b,i)=>b.classList.toggle('on',i<n))}
$('#stb').innerHTML=[1,2,3,4,5].map(i=>`<button type="button" aria-label="${i} bintang" onclick="setRate(${i})">\u2605</button>`).join('');setRate(5);renderFb();
function sendFb(){const m=$('#fm').value.trim();if(m.length<5){$('#fbS').textContent='Tulis masukan minimal beberapa kata.';return}
 FBL.unshift({n:$('#fn').value.trim().slice(0,40),s:$('#fs').value,r:rate,m:m.slice(0,400),t:Date.now()});FBL=FBL.slice(0,30);safe(()=>localStorage.setItem('zg-fb',JSON.stringify(FBL)));
 $('#fm').value='';$('#fbS').textContent='Terima kasih. Masukan tersimpan di browser ini. Untuk masukan yang terkumpul ke tim, hubungkan formulir (lihat README).';renderFb();
 if(CONFIG.feedbackEndpoint)safe(()=>fetch(CONFIG.feedbackEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(FBL[0])}))}



/* suara: bacakan elemen yang sedang difokus (Tab) saat Suara hidup */
let _ft;addEventListener('focusin',e=>{if(!voice)return;const t=e.target,n=(t.getAttribute&&t.getAttribute('aria-label'))||t.textContent||t.placeholder||'';clearTimeout(_ft);_ft=setTimeout(()=>say(n.trim().replace(/\s+/g,' ').slice(0,140)),180)});
/* perintah suara (Chrome/Edge/Safari; butuh https atau localhost) */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
function mic(){const b=$('#bM');if(rec){rec.stop();return}
 rec=new SR();rec.lang='id-ID';rec.interimResults=false;b.setAttribute('aria-pressed','true');b.textContent='Mendengarkan...';
 rec.onresult=e=>cmd(e.results[0][0].transcript.toLowerCase());
 rec.onend=()=>{rec=null;b.setAttribute('aria-pressed','false');b.textContent='Perintah suara'};rec.onerror=()=>{};
 safe(()=>rec.start())}
function cmd(t){const P=[[/tutorial|tur\b|panduan website/,()=>tour(0)],[/suara (hidup|aktif|nyala)/,()=>{if(!voice)toggleVoice()}],[/suara (mati|nonaktif)/,()=>{if(voice)toggleVoice()}],[/kontras/,toggleHC],[/perbesar/,()=>fz(1)],[/perkecil/,()=>fz(-1)],[/menu/,toggleLay],
 [/beranda|home/,()=>go('home')],[/cara pakai/,()=>go('tutorial')],[/simulasi|booth/,()=>go('simulasi')],[/dasbor|prediksi/,()=>go('dasbor')],[/maggot/,()=>go('maggot')],[/inklusi|disabilitas/,()=>go('inklusi')],[/peta/,()=>go('peta')],[/tanya/,()=>go('tanya')],[/\btim\b/,()=>go('tim')],[/kontak/,()=>go('kontak')],[/\bai\b|kecerdasan/,()=>go('ai')]];
 for(const[r,f]of P)if(r.test(t)){f();return}say('Perintah tidak dikenali. Coba ucapkan: buka simulasi, buka dasbor, atau mulai tutorial.')}
if(!SR)$('#bM').style.display='none';
const setHH=()=>R.style.setProperty('--hh',$('header').offsetHeight+'px');setHH();addEventListener('resize',setHH);addEventListener('load',setHH);if(document.fonts)document.fonts.ready.then(setHH);
go(location.hash.slice(1)||'home',1);slide(0);setTimeout(()=>slide(0),300);
