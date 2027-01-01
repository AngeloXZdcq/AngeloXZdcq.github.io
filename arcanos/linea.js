// Versión en línea: lo mismo que lan.js, pero los jugadores se encuentran por internet.
// No hay servidor propio ni cuentas: los mensajes pasan por repetidores MQTT públicos, cifrados con el código de la mesa.
(()=>{
const REP=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),azar=n=>{const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',b=crypto.getRandomValues(new Uint8Array(n*4));let r='';for(const x of b)if(x<248&&r.length<n)r+=A[x%31];return r.length<n?azar(n):r};
const lee=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}},pon=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const limpio=s=>{const m=String(s).split('#').pop().toUpperCase().replace(/[^A-Z0-9]/g,'');return/^[A-Z0-9]{6}$/.test(m)?m:''};
let did=lee('arcanos-id');if(!/^[a-z0-9]{1,24}$/.test(did)){did=azar(10).toLowerCase();pon('arcanos-id',did)}
const TAB=azar(8),NACE=Date.now(),cod=limpio(location.hash);
//La mesa se guarda solo en el aparato que la dirige, para seguir la partida si se recarga la página
const guardada=()=>{try{const m=JSON.parse(lee('linea-mesa'));return m&&m.cod?m:null}catch(e){return null}};
const modo=!cod?'nada':guardada()?.cod==cod?'anfitrion':'invitado';
let arriba=false,fuera=false,seq=0,espera=0,topico='',llave=null;const propio={},otros=new Map(),vistos=new Map(),oyentes=[],docs=[],listos=[];
const avisar=()=>{for(const f of oyentes)try{f()}catch(e){console.error(e)}};

//---------- Repetidores (MQTT 3.1.1 mínimo sobre WebSocket) ----------
const TE=new TextEncoder(),TD=new TextDecoder(),txt=s=>{const b=TE.encode(s);return[b.length>>8,b.length&255,...b]};
const pak=(t,...p)=>{const n=p.reduce((a,x)=>a+x.length,0),c=[t];let l=n;do{c.push(l%128|(l>127?128:0));l=l>>7}while(l);const o=new Uint8Array(c.length+n);o.set(c);let i=c.length;for(const x of p){o.set(x,i);i+=x.length}return o};
class Rep{constructor(u){this.u=u;this.ok=false;this.n=0;this.abrir()}
 abrir(){if(fuera)return;clearTimeout(this.r);let w;try{w=new WebSocket(this.u,'mqtt')}catch(e){return this.luego()}this.w=w;this.b=new Uint8Array(0);this.rx=Date.now();w.binaryType='arraybuffer';
  w.onopen=()=>w.send(pak(0x10,[...txt('MQTT'),4,2,0,40,...txt('ag'+azar(14))]));
  w.onmessage=e=>{if(this.w!=w)return;this.rx=Date.now();const a=new Uint8Array(e.data),b=new Uint8Array(this.b.length+a.length);b.set(this.b);b.set(a,this.b.length);this.b=b;this.partir()};
  w.onclose=w.onerror=()=>{if(this.w!=w)return;this.w=null;this.ok=false;try{w.close()}catch(e){}estado();this.luego()}}
 luego(){clearTimeout(this.r);this.r=setTimeout(()=>this.abrir(),Math.min(15000,1000*2**this.n++))}
 partir(){for(;;){const b=this.b;let i=1,l=0,k=0;for(;;){if(i>=b.length)return;const c=b[i++];l+=(c&127)*2**k;k+=7;if(c<128)break;if(k>21)return this.w.close()}if(b.length<i+l)return;const t=b[0]>>4,c=b.subarray(i,i+l);this.b=b.slice(i+l);
  if(t==2){if(c[1])return this.w.close();this.w.send(pak(0x82,[0,1],txt(topico+'/+'),[0]))}
  else if(t==9){this.ok=true;this.n=0;estado();enviar(1)}
  else if(t==3){const n=c[0]<<8|c[1];recibir(c.slice(2+n+(b[0]&6?2:0)))}}}
 mandar(x){if(this.ok&&this.w.readyState==1)this.w.send(x)}
 //Un celular que vuelve de estar dormido cree seguir conectado: si no llega nada, se abre de nuevo
 pulso(){if(!this.w)return;if(Date.now()-this.rx>(this.ok?25000:12000)){const w=this.w;w.onclose();return}this.mandar(pak(0xc0))}
 despierta(){if(!this.w){this.n=0;this.abrir();return}const t=Date.now(),w=this.w;this.mandar(pak(0xc0));setTimeout(()=>{if(this.w==w&&this.rx<t)w.onclose()},4000)}}
let reps=[];
function estado(){const a=reps.some(r=>r.ok);if(a==arriba)return;arriba=a;if(!a){otros.clear();avisar()}pintar()}

//---------- Mensajes: siempre va el estado completo, así que si uno se pierde basta el siguiente ----------
async function enviar(q){if(!llave||fuera)return;seq=Math.max(Date.now(),seq+1);const m=JSON.stringify({d:did,t:TAB,b:NACE,s:seq,p:propio,q}),iv=crypto.getRandomValues(new Uint8Array(12));
 const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},llave,TE.encode(m))),x=pak(0x30,txt(topico+'/'+did),iv,c);reps.forEach(r=>r.mandar(x))}
async function recibir(b){let m;try{m=JSON.parse(TD.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},llave,b.slice(12))))}catch(e){return}
 if(fuera||!m||typeof m.d!='string'||!/^[a-z0-9]{1,24}$/.test(m.d)||!Number.isFinite(m.s))return;
 if(m.d==did){if(m.t!=TAB&&m.b>NACE){fuera=true;reps.forEach(r=>r.w?.close());otros.clear();arriba=false;avisar();pintar();tapa('<h1>Abriste el juego en otra pestaña</h1><p>La partida sigue allá. Puedes cerrar esta.</p>')}return}
 const v=vistos.get(m.d);if(v&&v.t==m.t&&m.s<=v.s||v&&v.t!=m.t&&m.b<v.b)return;vistos.set(m.d,{t:m.t,s:m.s,b:m.b,en:Date.now()});
 if(m.q)setTimeout(enviar,Math.random()*250);
 if(!m.p){if(otros.delete(m.d)){avisar();pintar()}return}
 if(typeof m.p!='object'||m.p.did!==m.d||!otros.has(m.d)&&otros.size>40)return;const nuevo=!otros.has(m.d),igual=!nuevo&&JSON.stringify(otros.get(m.d))==JSON.stringify(m.p);otros.set(m.d,m.p);if(!igual){avisar();pintar()}}
async function adios(){if(!llave)return;const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},llave,TE.encode(JSON.stringify({d:did,t:TAB,b:NACE,s:Math.max(Date.now(),seq+1),p:null}))));const x=pak(0x30,txt(topico+'/'+did),iv,c);reps.forEach(r=>r.mandar(x))}
let vez=0;function latido(){if(fuera)return;if(++vez%2==0)reps.forEach(r=>r.pulso());enviar();let c=0;for(const[k,v]of vistos)if(otros.has(k)&&Date.now()-v.en>22000){otros.delete(k);c=1}if(c){avisar();pintar()}}
async function arrancar(){const b=await crypto.subtle.importKey('raw',TE.encode(cod),'PBKDF2',false,['deriveBits']),k=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:TE.encode('arcanos-de-guardia'),iterations:150000},b,384));
 topico='arcanosg/'+[...k.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('');llave=await crypto.subtle.importKey('raw',k.slice(0,32),'AES-GCM',false,['encrypt','decrypt']);reps=REP.map(u=>new Rep(u));
 //El reloj va en un hilo aparte: el navegador frena los de las pestañas que no se ven
 try{const w=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),5000)'])));w.onmessage=latido}catch(e){setInterval(latido,5000)}
 const des=()=>{if(!document.hidden&&!fuera){reps.forEach(r=>r.despierta());enviar(1)}};document.addEventListener('visibilitychange',des);addEventListener('online',des)}

//---------- Lo que el juego espera encontrar ----------
const room={presence(p){for(const k in p)if(p[k]===null||p[k]===undefined)delete propio[k];else propio[k]=p[k];clearTimeout(espera);espera=setTimeout(enviar,8);return Promise.resolve()},
 peers:()=>[{presence:propio,isMe:true,sameTab:true},...[...otros.values()].map(presence=>({presence,isMe:false,sameTab:false}))],
 onPeers(f){oyentes.push(f);setTimeout(f,0)},connected:()=>arriba};
const leer=()=>modo=='anfitrion'?guardada()?.d||null:null,foto=d=>({exists:!!d,data:()=>d,metadata:{fromCache:false}});
const ref={onSnapshot(f){docs.push(f);setTimeout(()=>{f(foto(leer()));avisar()},0)},get:async()=>foto(leer()),
 async set(d){if(modo=='anfitrion')pon('linea-mesa',JSON.stringify({cod,d}));setTimeout(()=>docs.forEach(f=>f(foto(JSON.parse(JSON.stringify(d))))),0)}};
const cosas={room,db:{doc:()=>ref},user:{can:async()=>modo=='anfitrion'}};
window.claude={use:k=>new Promise(r=>{if(modo!='nada')r(cosas[k]||null)})};
//Al crear la mesa se abre sola, y al entrar en una te sientas sin tocar nada más
function tocar(id){let n=0;const t=setInterval(()=>{const b=$(id);if(b&&!b.disabled&&$('net').offsetParent&&!$('tapa')){clearInterval(t);b.click()}else if(id=='nb-open'&&!$('tapa')&&(++n>40||!$('game').hidden))clearInterval(t)},250)}

//---------- Pantallas ----------
const enlace=()=>location.href.split('#')[0]+'#'+cod,B=(k,t,c='')=>`<button data-l="${k}" class="${c}">${t}</button>`;
const ir=c=>{location.hash=c;if(!c)history.replaceState(null,'',location.href.split('#')[0]);location.reload()};
function tapa(h){let t=$('tapa');if(!h){t?.remove();return}if(!t){t=document.createElement('div');t.id='tapa';document.body.append(t)}t.innerHTML=`<div class="caja">${h}</div>`;return t}
function pintar(){const L=$('lan');if(!L)return;const jefe=[...otros.values()].some(p=>p.mesa);document.body.classList.toggle('lan-no',modo=='nada'||!arriba||modo=='invitado'&&!jefe);const g=guardada();let h='';
 if(modo=='nada')h=`<h2>Jugar por internet</h2><p>Crea una mesa y pásale el enlace a tu amigo, o entra con el código que te dieron.</p>${B('crear','Crear mesa','hot big')}<div class="row"><input id="lcod" maxlength="120" autocapitalize="characters" autocomplete="off" placeholder="Código" aria-label="Código de la mesa">${B('entrar','Entrar')}</div><p id="lerr" role="status"></p>${g?.d&&g.d.phase!='closed'?B('seguir','Volver a mi mesa '+g.cod,'ghost'):''}`;
 else if(!arriba)h=`<h2>Conectando…</h2><p>Mesa <b>${cod}</b>. Si tarda, revisa tu internet. Se reintenta solo.</p><div class="row">${B('salir','Salir de la mesa','ghost')}</div>`;
 else if(modo=='anfitrion')h=`<h2>Tu mesa: <b class="cod">${cod}</b></h2><p>Mándale el enlace a tu amigo. Al abrirlo pone su nombre y entra.</p><div class="row">${B('wa','Enviar por WhatsApp','hot')}${B('copiar','Copiar enlace')}</div><div class="row">${B('salir','Salir de la mesa','ghost')}</div>`;
 else h=`<h2>${jefe?'Estás en la mesa':'Esperando la mesa'} <b class="cod">${cod}</b></h2>${jefe?'':'<p>Quien creó la mesa no está conectado. Entrarás solo cuando vuelva. Si acabas de escribir el código, revisa que esté bien.</p>'}<div class="row">${B('salir','Salir de la mesa','ghost')}</div>`;
 if(L._h!=h){L._h=h;L.innerHTML=h;const c=$('lcod');if(c)c.onkeydown=e=>{if(e.key=='Enter')L.querySelector('[data-l=entrar]').click()}}}
async function copiar(b){let ok=true;try{await navigator.clipboard.writeText(enlace())}catch(e){const i=document.createElement('textarea');i.value=enlace();document.body.append(i);i.select();ok=document.execCommand('copy');i.remove()}b.textContent=ok?'¡Copiado!':enlace();setTimeout(()=>{L0=$('lan');L0._h='';pintar()},ok?1800:15000)}
let L0;
//Entrada: un nombre cualquiera y adentro. No hay contraseña ni registro
function entrada(){const t=tapa(`<h1>Arcanos de guardia</h1><p>${cod?`Te invitaron a la mesa <b>${cod}</b>. `:''}Escribe un nombre cualquiera y entra. No necesitas cuenta ni contraseña.</p><form><input id="enom" maxlength="14" autocomplete="nickname" placeholder="Tu nombre" aria-label="Tu nombre" required><button class="hot big">Entrar</button></form>`);
 const i=$('enom');i.value=$('nick').value;i.focus();t.querySelector('form').onsubmit=e=>{e.preventDefault();const n=i.value.trim();if(!n){i.value='';i.focus();return}$('nick').value=n;$('nick').dispatchEvent(new Event('input'));tapa();enLinea()}}
const enLinea=()=>{if($('net').hidden)document.querySelector('[data-m=net]').click()};
document.addEventListener('DOMContentLoaded',()=>{pintar();if(!$('nick').value.trim())entrada();else if(cod)enLinea();
 if(modo!='nada'){tocar(modo=='anfitrion'?'nb-open':'nb-sit');arrancar().catch(()=>tapa('<h1>Este navegador no sirve</h1><p>Abre el enlace en Chrome, Edge, Firefox o Safari actualizado.</p>'))}
 $('lan').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.l;
  if(k=='crear'){const g=guardada();if(g?.d?.phase=='play'&&g.d.G?.win<0&&!confirm(`Tienes una partida a medias en la mesa ${g.cod}. Si creas otra, se pierde. ¿Crear otra?`))return;const c=azar(6);pon('linea-mesa',JSON.stringify({cod:c}));ir(c)}
  if(k=='entrar'){const c=limpio($('lcod').value);if(c)ir(c);else $('lerr').textContent='El código tiene 6 letras y números.'}
  if(k=='seguir')ir(guardada().cod);if(k=='copiar')copiar(b);if(k=='wa')open('https://wa.me/?text='+encodeURIComponent('Juguemos Arcanos de guardia. Entra aquí: '+enlace()),'_blank','noopener');
  if(k=='salir'){const f=()=>ir('');fuera=true;Promise.race([adios(),new Promise(r=>setTimeout(r,500))]).then(()=>setTimeout(f,150))}}});
addEventListener('hashchange',()=>{if(limpio(location.hash)!=cod)location.reload()});
})();
