(()=>{
const I={'':'M3 11l9-8 9 8M5 10v10h14V10',hospitals:'M4 21V5h16v16M12 8v6M9 11h6M9 21v-3h6v3',aid:'M12 21C5 16 3 12 3 8.5A4.5 4.5 0 0112 6a4.5 4.5 0 019 2.500C21 12 19 16 12 21z',qr:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM20 14v6h-6',legal:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',sos:'M12 3L2 20h20zM12 10v4M12 17v.5'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]||I.legal}"/></svg>`;
const db=()=>fdb, tel=s=>String(s).replace(/[^+\d]/g,''), dir=(a,b)=>`https://www.google.com/maps/dir/?api=1&destination=${a},${b}`;
let subs=[];
const loc=()=>new Promise(r=>LOC?r(LOC):getLoc(()=>{upLoc();r(LOC)}));

window.gerr=e=>toast({'auth/unauthorized-domain':`Google login ke liye Firebase ke Authorized domains mein "${location.hostname}" add karein.`,'auth/popup-blocked':'Browser ne popup roka. Popup allow karke dobara dabayein.','auth/popup-closed-by-user':'Login window band ho gayi.','auth/operation-not-allowed':'Firebase mein Google sign-in enable karein.','auth/network-request-failed':'Internet check karein.'}[e.code]||'Login fail: '+e.code);
window.glog=()=>{if(!CFG_OK)return toast('Firebase config set karein');const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});firebase.auth().signInWithPopup(p).catch(gerr)};

window.pre=e=>{e.preventDefault();const out=$('#pr');if(!db()){out.textContent='Bhej nahi sakte. 108 call karein.';return false}
 const x={h:$('#hs').value,s:$('#sv .on').textContent,j:[...document.querySelectorAll('#ij .on')].map(n=>n.textContent).join(', ')||'not specified',e:+$('#et').value,at:Date.now(),st:'Sent'},r=db().collection('alerts').doc();
 out.textContent='Bhej rahe hain…';r.set(x).then(()=>subs.push(r.onSnapshot(d=>{out.textContent=d.data().st=='Sent'?`${x.h} ko bheja. Abhi confirm nahi hua, 108 bhi call karein.`:`✔ ${x.h} ne alert dekh liya.`}))).catch(()=>out.textContent='Fail. 108 call karein.');return false};

R.sos=()=>{let f=LS.g('js-fam',[]);return `<h1>SOS</h1><div class="card"><h3>Ambulance request</h3><p>Aapki location JeevanSetu drivers aur admin ko jaati hai. Saath mein 108 zaroor call karein.</p><input id="rp" type="tel" placeholder="Aapka phone number"><div class="row" style="margin-top:10px"><button class="btn red" onclick="reqAmb()">Request ambulance</button><a class="btn out" href="tel:108">Call 108</a></div><p id="rs" role="status"></p></div>
<div class="card" style="margin-top:12px"><h3>Family SOS</h3><p>Numbers sirf is phone mein save hote hain.</p>${[0,1,2].map(i=>`<input class="fm" type="tel" placeholder="Family number ${i+1}" value="${E(f[i]||'')}" style="margin-bottom:8px">`).join('')}<button class="btn red" onclick="famSOS()">Send my location</button><div id="fo"></div></div>`};
window.reqAmb=async()=>{const p=tel($('#rp').value),s=$('#rs');if(p.length<10)return toast('Sahi phone number likhein');if(!db())return toast('Firebase set nahi hai, 108 call karein');s.textContent='Location le rahe hain…';const l=await loc(),r=db().collection('requests').doc();
 try{await r.set({lat:l[0],lng:l[1],phone:p,at:Date.now(),st:'Open'});subs.push(r.onSnapshot(d=>{s.textContent=d.data().st=='Open'?'Request bheji. Abhi kisi driver ne accept nahi ki, 108 call karein.':'✔ Driver ne accept kar li. Phone paas rakhein.'}))}catch(e){s.textContent='Request fail. 108 call karein.'}};
window.famSOS=async()=>{const n=[...document.querySelectorAll('.fm')].map(i=>tel(i.value)).filter(x=>x.length>=10);if(!n.length)return toast('Kam se kam ek number likhein');LS.s('js-fam',n);const l=await loc(),m=encodeURIComponent(`Emergency! Meri location: https://maps.google.com/?q=${l[0]},${l[1]}`);
 $('#fo').innerHTML=`<p>Message ready hai, Send dabana zaroori hai.</p><a class="btn" href="sms:${n.join(',')}?body=${m}">SMS all</a> ${n.map(x=>`<a class="chip" target="_blank" rel="noopener" href="https://wa.me/${x.replace(/\D/g,'').replace(/^(\d{10})$/,'91$1')}?text=${m}">WhatsApp ${E(x)}</a>`).join('')}`};

window.near=async()=>{const o=$('#nh');o.textContent='Dhoondh rahe hain…';const l=await loc();try{const q=`[out:json][timeout:20];nwr[amenity=hospital](around:10000,${l[0]},${l[1]});out center 60;`,j=await(await fetch('https://overpass-api.de/api/interpreter?data='+encodeURIComponent(q))).json();
 const a=j.elements.map(x=>{const t=x.tags||{},la=x.lat??x.center.lat,ln=x.lon??x.center.lon;return{n:t.name,p:t.phone||t['contact:phone'],la,ln,d:dist(l[0],l[1],la,ln)}}).filter(h=>h.n).sort((x,y)=>x.d-y.d).slice(0,8);
 o.innerHTML=a.length?a.map(h=>`<div class="step row"><div><b>${E(h.n)}</b><p>${h.d.toFixed(1)} km (seedhi doori)</p></div><div>${h.p?`<a class="chip" href="tel:${E(tel(h.p.split(';')[0]))}">Call</a>`:''}<a class="chip on" target="_blank" rel="noopener" href="${dir(h.la,h.ln)}">Navigate</a></div></div>`).join('')+'<p class="sub">Data: OpenStreetMap. Jaane se pehle emergency facility confirm karein.</p>':'10 km mein koi hospital nahi mila.'}catch(e){o.textContent='List load nahi hui. 108 call karein.'}};

const beep=()=>{try{const c=new AudioContext(),o=c.createOscillator();o.connect(c.destination);o.start();o.stop(c.currentTime+.3)}catch(e){}};
function list(q,el,html){let first=1;subs.push(q.onSnapshot(s=>{if(!$(el))return;if(!first&&s.docChanges().some(c=>c.type=='added'))beep();first=0;$(el).innerHTML=s.docs.sort((a,b)=>b.data().at-a.data().at).slice(0,20).map(d=>html(d.id,d.data())).join('')||'<p>Koi nahi.</p>'},()=>{$(el).textContent='Load fail. Firestore rules publish karein.'}))}
window.upd=(c,id,st)=>db().collection(c).doc(id).update(c=='requests'?{st,by:USER.email}:{st}).catch(e=>toast(e.code));
async function desk(){const v=$('#v');if(!USER){v.innerHTML=loginView('Hospital ya driver staff: Google se login karein. ');return}
 const adm=(window.ADMIN_EMAILS||[]).includes(USER.email);let s={};try{s=(await db().collection('staff').doc(USER.email.toLowerCase()).get()).data()||{}}catch(e){}
 if(!adm&&!s.hosp&&!s.driver){v.innerHTML='<div class="card">Is email ko staff access nahi hai. Admin se add karwayein.</div>';return}
 v.innerHTML=`<h1>Live desk</h1><p class="sub">Alerts ke liye yeh page khula rakhein.</p>${adm||s.driver?'<h2>Ambulance requests</h2><div class="card" id="dr"></div>':''}${adm||s.hosp?'<h2>Hospital pre-alerts</h2><div class="card" id="da"></div>':''}`;
 const t=a=>new Date(a).toLocaleTimeString(),done=(c,id,x,label)=>x.st=='Open'||x.st=='Sent'?`<button class="btn sm" onclick="upd('${c}','${E(id)}','Accepted')">${label}</button>`:`<span class="chip">${E(x.st)}</span>`;
 if($('#dr'))list(db().collection('requests').where('at','>',Date.now()-216e5),'#dr',(id,x)=>`<div class="step row"><div><b>${t(x.at)}</b> · <a href="tel:${E(tel(x.phone))}">${E(x.phone)}</a></div><div><a class="chip" target="_blank" rel="noopener" href="${dir(+x.lat,+x.lng)}">Navigate</a>${done('requests',id,x,'Accept')}</div></div>`);
 if($('#da')){const c=db().collection('alerts');list(adm?c:c.where('h','==',s.hosp),'#da',(id,x)=>`<div class="step row"><div><b>${E(x.s)}</b> · ETA ${E(x.e)} min<p>${E(x.h)}: ${E(x.j)} (${t(x.at)})</p></div>${done('alerts',id,x,'Acknowledge')}</div>`)}}
R.desk=()=>'<p>Loading…</p>';

function init(){const h=location.hash.slice(1),n=$('#nv');
 n.querySelectorAll('a').forEach(a=>{if(!a.querySelector('svg'))a.insertAdjacentHTML('afterbegin',ic(a.getAttribute('href').slice(1)))});
 if(h=='desk')desk();
 if(!h&&!$('#td'))$('#v').insertAdjacentHTML('afterbegin','<div class="card row" id="td" style="margin-bottom:12px"><div><h3>Ambulance tracking</h3><p>Map par live simulation dekhein.</p></div><a class="btn sm" href="#hospitals" onclick="DM=1">▶ Demo on map</a></div>');
 if(h=='hospitals'&&!$('#nh'))$('#v').insertAdjacentHTML('beforeend','<div class="card" style="margin-top:12px"><div class="row"><h3>Nearest hospitals</h3><button class="btn sm" onclick="near()">Find near me</button></div><div id="nh"></div></div>')}
const old=route;window.route=()=>{subs.forEach(u=>u());subs=[];old();init();$('#au').textContent=USER?'Sign out':'Login'};
removeEventListener('hashchange',old);addEventListener('hashchange',window.route);
const hd=$('header'),au=$('#au'),mn=document.createElement('div');mn.id='menu';mn.append($('#gps'));mn.insertAdjacentHTML('beforeend','<a href="#desk">Hospital / driver desk</a><a href="#driver">Driver login</a><a href="admin.html">Admin portal</a>');
const lang=$('[onclick="tl()"]');lang.id='lang';au.before(lang);lang.insertAdjacentHTML('beforebegin','<a id="sosb" href="#sos">SOS</a>');
hd.insertAdjacentHTML('beforeend','<button id="bg" type="button" aria-label="More" aria-expanded="false">⋮</button>');hd.append(mn);
const open=o=>{hd.classList.toggle('open',o);$('#bg').setAttribute('aria-expanded',o)};
$('#bg').onclick=()=>open(!hd.classList.contains('open'));
addEventListener('click',e=>{if(!hd.contains(e.target)||e.target.closest('#menu a'))open(false)});
addEventListener('keydown',e=>{if(e.key=='Escape')open(false)});
route();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
})();
