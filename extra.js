// 3D background
try{const R=new THREE.WebGLRenderer({canvas:$('bg'),alpha:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,60);C.position.z=12;R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight,false);
const g=new THREE.BufferGeometry(),a=new Float32Array(1500);for(let i=0;i<1500;i++)a[i]=(Math.random()-.5)*26;g.setAttribute('position',new THREE.BufferAttribute(a,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.07,transparent:true,opacity:.8})));
const O=[].map((_,i)=>{const col=[0xf2b84b,0xe0334d,0x6ea8ff][i%3],m=new THREE.Mesh(i%3==1?new THREE.BoxGeometry(.6,.6,.6):new THREE.OctahedronGeometry(.5),new THREE.MeshBasicMaterial({color:col,wireframe:true,transparent:true,opacity:.55}));m.position.set((i%2?1:-1)*(1.8+Math.random()*2),(Math.random()-.5)*16,-Math.random()*5);S.add(m);return m});
(function f(t){const p=g.attributes.position;for(let i=1;i<1500;i+=3){a[i]-=.012;if(a[i]<-13)a[i]=13}p.needsUpdate=true;O.forEach((m,i)=>{m.rotation.x=t/1400+i;m.rotation.y=t/1100;m.position.y+=Math.sin(t/900+i)*.004});C.position.y=-scrollY/900;R.render(S,C);requestAnimationFrame(f)})(0)}catch(e){}
// Jingle Bells (public domain) synthesised
let ac,on=false,timer;const M='E1 E1 E2 E1 E1 E2 E1 G1 C1 D1 E4 F1 F1 F1 F1 F1 E1 E1 E1 E1 D1 D1 E1 D2 G2'.split(' '),Hz={C:523,D:587,E:659,F:698,G:784};
function play(){let t=ac.currentTime+.1;for(const n of M){const d=n.slice(1)*.24;[1,2].forEach(h=>{const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=Hz[n[0]]*h;v.gain.setValueAtTime(.09/h/h,t);v.gain.exponentialRampToValueAtTime(.001,t+d*.95);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d)});t+=d}timer=setTimeout(play,(t-ac.currentTime)*1000)}
function music(x){on=x;clearTimeout(timer);ac&&ac.close();ac=null;if(on){ac=new(window.AudioContext||window.webkitAudioContext)();play()}$('mus').textContent=on?'🔊':'🔇'}
$('mus').onclick=e=>{e.stopPropagation();music(!on)};['gl','skip','open'].forEach(i=>$(i).addEventListener('click',()=>on||music(true),{once:true}));
// cards
const K=[['تذكرة قطر الصعيد','المحطة الجاية: ٢٠٢٧','#8d0d22','#fff1d6','🚂'],['جواب بعلم الوصول','من السما إلى قلبك','#1b3f9c','#eef3ff','✉️'],['نتيجة الحيطة','١ يناير ٢٠٢٧','#0d6b4f','#f4fff8','📅'],['بطاقة تموين النعمة','تصرف طول السنة','#8a5a00','#ffe9a8','🎁'],['دعوة فرح','سنة جديدة سعيدة','#6b1f7c','#fbeaff','🔔'],['جرنال الصبح','خبر عاجل: بداية جديدة','#111827','#ece6d6','📰']];
function star(x,X,Y,r,c){x.fillStyle=c;x.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.3:r,t=i*Math.PI/4;x.lineTo(X+q*Math.sin(t),Y-q*Math.cos(t))}x.fill()}
function card(c,i,v,n){c.width=900;c.height=1100;const x=c.getContext('2d'),[h,sub,m,bg,ic]=K[i],g=x.createLinearGradient(0,0,0,360);x.fillStyle=bg;x.fillRect(0,0,900,1100);g.addColorStop(0,'#07103a');g.addColorStop(1,m);x.fillStyle=g;x.fillRect(0,0,900,340);
for(let k=0;k<45;k++)star(x,(k*197)%900,(k*89)%310+15,4+k%4*3,'#ffd27a99');x.save();x.shadowColor='#ffd27a';x.shadowBlur=45;logo.complete&&x.drawImage(logo,370,20,160,184);x.restore();txt(x,h,255,62,'#ffe29a','Aref Ruqaa');txt(x,sub,303,30,'#fff');
x.fillStyle=bg;for(let X=0;X<=900;X+=60){x.beginPath();x.arc(X,340,22,0,7);x.fill()}
x.strokeStyle=m;x.lineWidth=5;x.strokeRect(34,385,832,680);x.lineWidth=2;x.strokeRect(48,399,804,652);[[48,399],[852,399],[48,1051],[852,1051]].forEach(p=>star(x,...p,30,'#e8a22c'));
txt(x,ic,490,75,m);txt(x,n||'........',590,64,m,'Aref Ruqaa');wrap(x,'«'+v[0]+'»',700,50,'#07103a');txt(x,v[1],920,34,m);
for(let k=0,X=70;k<34;k++){const w=2+k*7%5;x.fillStyle='#07103a';x.fillRect(X,960,w,65);X+=w+4}
x.save();x.translate(710,985);x.rotate(-.18);x.strokeStyle=x.fillStyle='#b3132b';x.lineWidth=5;x.strokeRect(-105,-42,210,78);txt(x,'نعمة ٢٠٢٧',12,36,'#b3132b','Lalezar',0);x.restore()}
tk=()=>card($('tk'),st,V[vi],$('name').value.trim());
$('styles').innerHTML=K.map((k,i)=>`<button class="s${i?'':' on'}">${k[4]} ${k[0]}</button>`).join('');st=0;
[...$('styles').children].forEach((b,i,A)=>b.onclick=()=>{A.forEach(o=>o.classList.remove('on'));b.classList.add('on');st=i;tk()});$('name').oninput=tk;logo.onload=tk;
// frosted window with sparkles + share verse
let wv;const W=$('wipe').firstElementChild;W.insertAdjacentHTML('afterbegin','<img src="logo.png" alt="">');
const old=snow;snow=()=>{old();wv=[$('wv').textContent.slice(1,-1),$('wr').textContent];$('snow').height=330;const c=$('snow'),x=c.getContext('2d'),g=x.createLinearGradient(0,0,c.width,330);g.addColorStop(0,'#bcd4f5');g.addColorStop(.5,'#eef6ff');g.addColorStop(1,'#9fbce8');x.fillStyle=g;x.fillRect(0,0,c.width,330);for(let k=0;k<90;k++)star(x,Math.random()*c.width,Math.random()*330,3+Math.random()*9,'#fff');txt(x,'امسح التلج بصباعك ✨',175,26,'#07103a','Aref Ruqaa',c.width/2)};$('again').onclick=snow;snow();
$('again').insertAdjacentHTML('afterend','<button id="shv">شارك آيتك</button>');$('shv').onclick=()=>{const c=document.createElement('canvas');card(c,4,wv,'');save(c,'verse-2027.png')};
setInterval(()=>{const s=document.createElement('span');s.textContent='✦';s.style.cssText=`position:absolute;pointer-events:none;color:#e8a22c;left:${Math.random()*92}%;top:${Math.random()*85}%;font-size:${12+Math.random()*18}px;transition:1.2s;z-index:2`;$('wipe').append(s);setTimeout(()=>s.style.opacity=0,100);setTimeout(()=>s.remove(),1400)},350);
// envelope + preview
function envelope(to,from,i){const v=V[i%V.length],E=$('env');E.innerHTML='<div><div class="envl"><div class="paper"></div><div class="flap"></div></div><h2></h2><p></p><button>ادخل الموقع</button></div>';E.querySelector('.paper').textContent='«'+v[0]+'» '+v[1];E.querySelector('h2').textContent='كل سنة وإنت طيب يا '+to;E.querySelector('p').textContent=from?'من: '+from:'';E.querySelector('button').onclick=()=>{E.hidden=true;on||music(true)};E.hidden=false;setTimeout(()=>E.querySelector('.envl').classList.add('o'),900)}
const oe=enter;enter=()=>{if($('intro').done)return;oe();if(P.get('to'))envelope(P.get('to'),P.get('from'),+P.get('v')||0)};$('skip').onclick=()=>{on||music(true);enter()};
$('make').insertAdjacentHTML('afterend','<button class="s" id="pv">عاين الظرف</button>');$('pv').onclick=()=>envelope($('to').value.trim()||'صاحبي',$('from').value.trim(),rnd());
// 5s video
$('saveph').insertAdjacentHTML('afterend','<button id="vid">نزّل فيديو ٥ ثواني</button>');
$('vid').onclick=async e=>{const c=$('ph'),b=e.target;if(!c.captureStream||!window.MediaRecorder){b.textContent='متصفحك مش بيدعم الفيديو';return}const type=['video/mp4','video/webm'].find(t=>MediaRecorder.isTypeSupported(t)),r=new MediaRecorder(c.captureStream(30),{mimeType:type}),parts=[],x=c.getContext('2d');b.disabled=true;b.textContent='بسجل…';r.ondataavailable=d=>parts.push(d.data);
r.onstop=()=>{ph();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(parts,{type}));a.download='2027.'+type.split('/')[1];a.textContent='حمّل الفيديو';a.className='b';$('studio').append(a);b.disabled=false;b.textContent='نزّل فيديو ٥ ثواني'};
r.start();const t0=performance.now();(function f(){const t=performance.now()-t0;ph();for(let k=0;k<60;k++)star(x,(k*173+Math.sin(t/500+k)*30)%1080,(k*131+t*.18*(1+k%3))%1350,7+k%4*4,k%3?'#fff':'#ffd27a');t<5000?requestAnimationFrame(f):r.stop()})()};
document.fonts.load('700 40px "Aref Ruqaa"').then(tk);tk();

// ---- v3 ----
// Christmas 3D objects
try{const cv=document.createElement('canvas');cv.id='xm';cv.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;border-radius:0;margin:0';document.body.prepend(cv);
const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,60);C.position.z=10;R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight,false);S.add(new THREE.AmbientLight(0xffffff,.65));const L=new THREE.DirectionalLight(0xffffff,.7);L.position.set(3,4,6);S.add(L);
const sprite=e=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='100px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(e,64,70);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(1,1,1);return s};
const st=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.22:.52,t=i*Math.PI/5;st[i?'lineTo':'moveTo'](r*Math.sin(t),r*Math.cos(t))}
const star3=()=>new THREE.Mesh(new THREE.ExtrudeGeometry(st,{depth:.14,bevelSize:.05,bevelThickness:.05}),new THREE.MeshStandardMaterial({color:0xffc83d,emissive:0x6a4300}));
const cane=()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,64);x.fillStyle='#d5142f';for(let i=-64;i<64;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i+16,0);x.lineTo(i+80,64);x.lineTo(i+64,64);x.fill()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(7,1);const V3=(a,b)=>new THREE.Vector3(a,b,0);return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(.1,-.8),V3(.1,0),V3(.1,.45),V3(-.12,.72),V3(-.4,.6),V3(-.45,.35)]),50,.11,10),new THREE.MeshStandardMaterial({map:t}))};
const ball=()=>new THREE.Mesh(new THREE.SphereGeometry(.42,20,16),new THREE.MeshPhongMaterial({color:[0xe0334d,0xf2b84b,0x4aa8ff][Math.random()*3|0],shininess:140,specular:0xffffff,transparent:true,opacity:.75}));
const make=[ball,star3,cane,ball,()=>sprite('🧦'),()=>sprite('👢'),()=>sprite('🍬'),()=>sprite('🎄'),()=>sprite('🎁'),()=>sprite('🔔'),()=>sprite('🍭')];
const O=[...Array(18)].map((_,i)=>{const m=make[i%make.length](),side=i%2?1:-1;m.position.set(side*(1.6+Math.random()*1.3),7-i*.8,-Math.random()*3);S.add(m);return m});
(function f(t){O.forEach((m,i)=>{m.position.y-=.008+i%3*.003;if(m.position.y<-8)m.position.y=8;if(m.isSprite)m.material.rotation=Math.sin(t/700+i)*.25;else{m.rotation.y=t/900+i;m.rotation.z=Math.sin(t/800+i)*.3}});R.render(S,C);requestAnimationFrame(f)})(0)}catch(e){}
// cards: six different shapes
const names=['🚂 تذكرة القطر','💌 جواب','🪪 بطاقة السنة','☕ قهوة ٢٠٢٧','⚽ ماتش السنة','🎁 كارت الهدية'];
function wr(x,t,X,y,s,max,col){x.font=`700 ${s}px Amiri`;let l='';const L=[];for(const w of t.split(' ')){if(x.measureText(l+' '+w).width>max&&l){L.push(l);l=w}else l+=(l?' ':'')+w}L.push(l);L.forEach((v,i)=>txt(x,v,y+i*s*1.6,s,col,'Amiri',X))}
function box(x,X,Y,w,h,r,c){x.fillStyle=c;x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.fill()}
const em=(x,e,X,Y,s)=>txt(x,e,Y,s,'#000','serif',X);
card=(c,i,v,n)=>{c.width=1000;c.height=760;const x=c.getContext('2d'),who=n||'........',q='«'+v[0]+'»',T=(t,X,y,s,col,f)=>txt(x,t,y,s,col,f||'Marhey',X);
box(x,0,0,1000,760,46,['#fdf0d0','#b3132b','#0f4c5c','#4a2c1d','#127a3e','#5b1a78'][i]);
if(i==0){box(x,0,0,1000,150,46,'#8d0d22');T('قطر الصعيد السريع',500,98,58,'#ffe29a','Rakkas');em(x,'🚂',110,105,80);em(x,'🎄',890,105,80);T('من: ٢٠٢٦',790,235,44,'#8d0d22');T('إلى: ٢٠٢٧',210,235,44,'#0d6b4f');T('⟵',500,235,50,'#333');T('الراكب: '+who,500,330,46,'#07103a');wr(x,q,500,430,48,820,'#3b2410');T(v[1],500,620,32,'#8d0d22');x.setLineDash([14,14]);x.strokeStyle='#8d0d22';x.lineWidth=4;x.beginPath();x.moveTo(40,660);x.lineTo(960,660);x.stroke();x.setLineDash([]);T('الدرجة: نعمة  •  الرصيف: رجاء  •  الكرسي: جنبه',500,720,30,'#333')}
if(i==1){for(let X=-40;X<1040;X+=80){box(x,X,0,40,24,4,'#fff');box(x,X,736,40,24,4,'#fff')}box(x,60,70,880,620,20,'#fffaf0');box(x,90,100,150,180,8,'#1b3f9c');em(x,'🕊️',165,210,90);T('طابع ٢٠٢٧',165,262,22,'#fff');T('إلى الغالي',600,160,34,'#888');T(who,600,240,60,'#b3132b','Rakkas');wr(x,q,500,390,50,780,'#1d2a55');T(v[1],500,590,32,'#b3132b');T('المرسل: السما ❤',300,655,30,'#555')}
if(i==2){box(x,40,120,920,600,30,'#f4fbff');T('بطاقة شخصية لسنة ٢٠٢٧',500,85,46,'#fff','Rakkas');box(x,690,160,230,270,20,'#cfe6f0');logo.complete&&x.drawImage(logo,715,170,180,207);T('الاسم',370,200,28,'#777');T(who,370,265,52,'#0f4c5c');T('المهنة: ابن الملك 👑',370,340,32,'#333');T('الصلاحية: طول العمر',370,400,32,'#333');wr(x,q,500,500,44,840,'#0f4c5c');T(v[1],500,680,30,'#b3132b')}
if(i==3){em(x,'☕',500,150,120);T('قهوة ٢٠٢٧',500,235,62,'#ffdca8','Rakkas');box(x,80,270,840,440,30,'#fff4e2');T('طلبك يا '+who,500,345,42,'#4a2c1d');wr(x,q,500,440,46,760,'#2b1608');T(v[1],500,620,30,'#a0521c');T('المشروب: فرح سادة  •  الحساب: مدفوع',500,680,28,'#555')}
if(i==4){x.strokeStyle='#ffffff55';x.lineWidth=5;x.strokeRect(30,30,940,700);x.beginPath();x.arc(500,380,150,0,7);x.stroke();T('ماتش السنة',500,110,60,'#fff','Rakkas');box(x,150,145,700,120,24,'#07103a');T('إنت  ٣٦٥  —  ٠  اليأس',500,225,50,'#ffe29a','Lalezar');T('الكابتن: '+who+' ⚽',500,340,44,'#fff');box(x,70,385,860,265,24,'#ffffffee');wr(x,q,500,465,44,780,'#0b4d27');T(v[1],500,705,30,'#ffe29a')}
if(i==5){box(x,455,0,90,760,0,'#f2b84b');box(x,60,130,880,560,34,'#fff');em(x,'🎀',500,145,150);T('هدية متغلفة باسم',500,250,32,'#888');T(who,500,335,62,'#5b1a78','Rakkas');wr(x,q,500,450,48,780,'#2a0a3a');T(v[1],500,640,32,'#b3132b');em(x,'🎄',130,660,90);em(x,'🍬',870,660,80)}
T('خدمة أول الشهداء استفانوس للشباب بقوص',500,i==1?718:743,20,[1,2,3,4,5].includes(i)?'#fff':'#8d0d22')};
$('styles').innerHTML=names.map((k,i)=>`<button class="s${i?'':' on'}">${k}</button>`).join('');st=0;[...$('styles').children].forEach((b,i,A)=>b.onclick=()=>{A.forEach(o=>o.classList.remove('on'));b.classList.add('on');st=i;tk()});
$('shv').onclick=()=>{const c=document.createElement('canvas');card(c,1,wv,'');save(c,'verse-2027.png')};
// photo frame
ph=()=>{if(!im)return;const x=$('ph').getContext('2d'),s=Math.max(1080/im.width,1350/im.height)*$('zoom').value,w=im.width*s,h=im.height*s;ox=Math.max(-(w-1080)/2,Math.min((w-1080)/2,ox));oy=Math.max(-(h-1350)/2,Math.min((h-1350)/2,oy));x.drawImage(im,(1080-w)/2+ox,(1350-h)/2+oy,w,h);
x.strokeStyle=col;x.lineWidth=36;x.strokeRect(18,18,1044,1314);x.strokeStyle='#ffd76a';x.lineWidth=8;x.strokeRect(44,44,992,1262);
x.strokeStyle='#1d5c32';x.lineWidth=14;x.beginPath();for(let X=0;X<=1080;X+=20)x.lineTo(X,60+Math.abs(Math.sin(X/110))*55);x.stroke();for(let X=55;X<1080;X+=115){const y=82+Math.abs(Math.sin(X/110))*55;x.save();x.shadowColor=x.fillStyle=['#ff4d5e','#ffd23f','#4dd2ff','#7dff8a'][(X/115|0)%4];x.shadowBlur=30;x.beginPath();x.ellipse(X,y,14,22,0,0,7);x.fill();x.restore()}
const g=x.createLinearGradient(0,1000,0,1350);g.addColorStop(0,col+'00');g.addColorStop(.55,col+'ee');x.fillStyle=g;x.fillRect(22,1000,1036,328);
em(x,'🎄',130,1110,190);em(x,'🎁',960,1110,130);em(x,'🧦',80,300,110);em(x,'🔔',1000,300,100);em(x,'🍭',985,960,90);
txt(x,'كل سنة وإنتم طيبين',1215,70,'#fff','Rakkas',540);txt(x,'✦ ٢٠٢٧ ✦',1300,70,'#ffe29a','Lalezar',540);x.drawImage(logo,40,1175,130,150)};
$('zoom').oninput=ph;
// share without QR, small dedication
$('qr2').remove();$('share').insertAdjacentHTML('afterend','<a class="b" target="_blank" href="https://wa.me/?text='+encodeURIComponent('🎄 كل سنة وإنتم طيبين\n'+base)+'">واتساب</a><button id="cp2">انسخ اللينك</button>');$('cp2').onclick=e=>copy(base,e.target);
['Rakkas','Marhey','Lalezar','Amiri'].forEach(f=>document.fonts.load('700 40px '+f,'سنة').then(()=>{tk();ph()}));tk();

// ---- v4 ----
// music + beat
const TR=['m1.mp3','m2.mp3','m3.mp3'],au=new Audio();au.loop=true;au.preload='none';let tr=0,an,buf,AC;
music=x=>{on=x;if(x){if(!AC&&window.AudioContext){AC=new AudioContext();an=AC.createAnalyser();an.fftSize=256;buf=new Uint8Array(128);AC.createMediaElementSource(au).connect(an);an.connect(AC.destination)}AC&&AC.resume();if(!au.src)au.src=TR[tr];au.play().catch(()=>{on=false;$('mus').textContent='🔇'})}else au.pause();$('mus').textContent=x?'🔊':'🔇'};
document.body.insertAdjacentHTML('beforeend','<button id="nx" aria-label="غيّر الأغنية">⏭</button><div class="notes l"><i>♪</i><i>♫</i><i>♩</i><i>♬</i></div><div class="notes r"><i>♫</i><i>♪</i><i>♬</i><i>♩</i></div>');
$('nx').onclick=()=>{tr=(tr+1)%3;au.src=TR[tr];music(true)};
addEventListener('click',e=>{if(!on&&!e.target.closest('#mus'))music(true)},{once:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)au.pause();else if(on)au.play()});
const NT=[...document.querySelectorAll('.notes i')];let avg=0,b=0;
(function f(t){let v=0;if(an&&on){an.getByteFrequencyData(buf);for(let i=1;i<9;i++)v+=buf[i];v/=2040}avg+=(v-avg)*.04;b=Math.max(b*.86,Math.min(1,Math.max(0,v-avg)*6));
document.documentElement.style.setProperty('--b',b.toFixed(3));NT.forEach((n,i)=>n.style.transform=on?`translateX(${(i<4?1:-1)*(8+Math.sin(t/350+i)*8+b*26)}px)`:'');requestAnimationFrame(f)})(0);
// verses: each card its own, choosable
const cvs=K.map((_,i)=>(vi+i*3)%V.length),sec=$('tk').parentNode;
$('tk').insertAdjacentHTML('afterend','<div><button class="s" id="pr">→</button><span id="pos"></span><button class="s" id="nxc">←</button></div><select id="sel">'+V.map((v,i)=>`<option value="${i}">${v[1]} — ${v[0].slice(0,28)}…</option>`).join('')+'</select><br>');
const base4=card;card=(c,i,v,n)=>{const t=document.createElement('canvas');base4(t,i,v,n);c.width=1000;c.height=960;const x=c.getContext('2d');box(x,0,0,1000,260,46,'#10185a');for(let k=0;k<30;k++)star(x,(k*211)%1000,(k*71)%190+10,4+k%3*4,'#ffd27a88');x.save();x.shadowColor='#ffd27a';x.shadowBlur=40;x.drawImage(logo,415,10,170,170*logo.height/logo.width||195);x.restore();x.drawImage(t,0,200)};
tk=()=>{vi=cvs[st];card($('tk'),st,V[vi],$('name').value.trim());$('sel').value=vi;$('pos').textContent=` ${names[st]} (${st+1} من ${names.length}) `};
const go=i=>$('styles').children[(i+names.length)%names.length].click();$('pr').onclick=()=>go(st-1);$('nxc').onclick=()=>go(st+1);
$('next').onclick=()=>{cvs[st]=(cvs[st]+1)%V.length;tk()};$('sel').onchange=e=>{cvs[st]=+e.target.value;tk()};
let sx;$('tk').onpointerdown=e=>sx=e.clientX;$('tk').onpointerup=e=>{const d=e.clientX-sx;if(Math.abs(d)>45)go(st+(d>0?1:-1))};$('name').oninput=tk;
const sn=snow;let lv=-1;snow=()=>{let k;do k=rnd();while(k==lv);lv=k;const r=Math.random;Math.random=()=>(k+.5)/V.length;const c=V[k];Math.random=r;sn();$('wv').textContent='«'+c[0]+'»';$('wr').textContent=c[1];wv=c};$('again').textContent='شباك جديد';$('again').onclick=snow;snow();
const en=envelope;envelope=(...a)=>{en(...a);$('env').querySelector('h2').insertAdjacentHTML('beforebegin','<img src="logo.png" width="100" alt="">')};
// photo frames
const hold=document.createElement('canvas');hold.width=1080;hold.height=1350;{const x=hold.getContext('2d');x.fillStyle='#fdf0d0';x.fillRect(0,0,1080,1350);em(x,'📷',540,600,200);txt(x,'صورتك هنا',760,90,'#8d0d22','Rakkas',540);txt(x,'اختار صورة من الموبايل',850,42,'#555','Marhey',540)}
im=hold;let fr=0;const f0=ph;
ph=()=>{if(!fr)return f0();const x=$('ph').getContext('2d'),s=Math.max(1080/im.width,1350/im.height)*$('zoom').value,w=im.width*s,h=im.height*s;ox=Math.max(-(w-1080)/2,Math.min((w-1080)/2,ox));oy=Math.max(-(h-1350)/2,Math.min((h-1350)/2,oy));x.drawImage(im,(1080-w)/2+ox,(1350-h)/2+oy,w,h);
x.beginPath();x.rect(0,0,1080,1350);x.moveTo(70,1120);x.lineTo(70,560);x.arc(540,560,470,Math.PI,0);x.lineTo(1010,1120);x.closePath();x.fillStyle=col;x.fill('evenodd');if(fr==2){x.fillStyle='#00001455';x.fill('evenodd')}x.lineWidth=22;x.strokeStyle=fr==1?'#fff':'#ffd76a';x.stroke();
if(fr==1){x.setLineDash([40,40]);x.strokeStyle='#d5142f';x.stroke();x.setLineDash([]);em(x,'🎅',150,1150,200);em(x,'⛄',930,1150,180);em(x,'🍭',110,150,120);em(x,'🎄',970,150,140)}else{for(let k=0;k<60;k++){const X=(k*173)%1080,Y=(k*97)%330;if(Math.hypot(X-540,Y-560)>490)star(x,X,Y,5+k%4*5,'#ffe29a')}em(x,'⭐',540,140,100);em(x,'🕯️',110,1160,150);em(x,'🎁',960,1160,140)}
txt(x,'كل سنة وإنتم طيبين',1215,72,'#fff','Rakkas',540);txt(x,'✦ ٢٠٢٧ ✦',1305,70,'#ffe29a','Lalezar',540);x.drawImage(logo,880,230,180,180*logo.height/logo.width||210)};
$('zoom').oninput=ph;$('studio').hidden=false;
$('studio').insertAdjacentHTML('afterbegin','<div id="frs"><button class="s on">زينة ونور</button><button class="s">بابا نويل</button><button class="s">ليلة النجمة</button></div>');
[...$('frs').children].forEach((bt,i,A)=>bt.onclick=()=>{A.forEach(o=>o.classList.remove('on'));bt.classList.add('on');fr=i;ph()});
// top shortcuts, days, credit
[[sec,'🎫 تذكرتك'],[$('wipe').parentNode,'❄️ آيتك'],[$('to').parentNode,'💌 معايدة'],[$('file').closest('section'),'📸 صورتك']].reverse().forEach(([s,t])=>{let q=$('quick');if(!q){$('count').insertAdjacentHTML('afterend','<div id="quick"></div>');q=$('quick')}const bt=document.createElement('button');bt.className='s';bt.textContent=t;bt.onclick=()=>s.scrollIntoView({behavior:'smooth'});q.prepend(bt)});
document.querySelector('footer').innerHTML='<a href="https://pixelyaro.vercel.app/" target="_blank" rel="noopener"><img src="pixel.jpg" alt="PixelYaro"><br>إهداء من بيكسليارو - PixelYaro</a>';
logo.onload=()=>{tk();ph()};tk();ph();

// ---- v5 ----
const POS=[[835,12],[775,90],null,[820,35],[815,20],[760,150]];
card=(c,i,v,n)=>{base4(c,i,v,n);const p=POS[i];if(p)c.getContext('2d').drawImage(logo,p[0],p[1],120,120*logo.height/logo.width||138)};
async function wa(c,n){c.toBlob(async b=>{const f=new File([b],n,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();window.open('https://wa.me/?text='+encodeURIComponent('🎄 '+base),'_blank')})}
$('savetk').textContent=$('shv').textContent='ابعت على واتساب 🟢';$('savetk').onclick=()=>wa($('tk'),'card-2027.png');
$('shv').onclick=()=>{const c=document.createElement('canvas');c.width=900;c.height=1200;const x=c.getContext('2d');x.fillStyle='#10185a';x.fillRect(0,0,900,1200);
const arch=()=>{x.beginPath();x.moveTo(90,1110);x.lineTo(90,450);x.arc(450,450,360,Math.PI,0);x.lineTo(810,1110);x.closePath()};arch();const g=x.createLinearGradient(0,90,0,1110);g.addColorStop(0,'#cfe2ff');g.addColorStop(.5,'#fff');g.addColorStop(1,'#ffe9b8');x.fillStyle=g;x.fill();x.lineWidth=26;x.strokeStyle='#f2b84b';x.stroke();
for(let k=0;k<60;k++)star(x,110+(k*173)%680,330+(k*131)%750,4+k%4*4,k%2?'#ffffff':'#f2b84b66');
txt(x,'آيتك لسنة ٢٠٢٧',330,54,'#8d0d22','Rakkas');wr(x,'«'+wv[0]+'»',450,480,54,600,'#07103a');txt(x,wv[1],800,36,'#8d0d22','Marhey');x.drawImage(logo,370,850,160,160*logo.height/logo.width||185);txt(x,'✨ كل سنة وإنتم طيبين ✨',1172,38,'#ffe29a','Marhey');wa(c,'verse-2027.png')};
const e5=envelope;envelope=(...a)=>{e5(...a);const E=$('env'),m=E.querySelector('img');m.className='elogo';E.querySelector('.envl').append(m)};
document.querySelector('footer a').innerHTML='<img src="pixel.jpg" alt="PixelYaro"><span>إهداء من شركة بيكسليارو - PixelYaro إلى خدمة أول الشهداء استفانوس للشباب بقوص</span>';tk();
