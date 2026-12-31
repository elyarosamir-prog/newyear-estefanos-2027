// 3D background
try{const R=new THREE.WebGLRenderer({canvas:$('bg'),alpha:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,60);C.position.z=12;R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight,false);
const g=new THREE.BufferGeometry(),a=new Float32Array(1500);for(let i=0;i<1500;i++)a[i]=(Math.random()-.5)*26;g.setAttribute('position',new THREE.BufferAttribute(a,3));S.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.07,transparent:true,opacity:.8})));
const O=[...Array(14)].map((_,i)=>{const col=[0xf2b84b,0xe0334d,0x6ea8ff][i%3],m=new THREE.Mesh(i%3==1?new THREE.BoxGeometry(.6,.6,.6):new THREE.OctahedronGeometry(.5),new THREE.MeshBasicMaterial({color:col,wireframe:true,transparent:true,opacity:.55}));m.position.set((i%2?1:-1)*(1.8+Math.random()*2),(Math.random()-.5)*16,-Math.random()*5);S.add(m);return m});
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
