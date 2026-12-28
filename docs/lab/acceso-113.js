(async()=>{
'use strict';
const $=id=>document.getElementById(id),frame=document.querySelector('iframe'),main=document.querySelector('main');
const key='SigueAuto.LAB.113.entrada',setup=new URLSearchParams(location.search).has('instalar'),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
let promptApp,ready=false,stored='',confirmed=false,installed=false;
const status=(title,msg)=>{$('title').textContent=title;$('msg').textContent=msg};
if(self!==top||location.origin!=='https://javiermedranod.github.io'||location.pathname!=='/SIGUEauto/lab/'){status('Acceso independiente','Abre el enlace de prueba en una pestaña nueva.');return}
addEventListener('hashchange',()=>location.reload());
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
function installHelp(){
 $('install').hidden=!(ready&&confirmed&&promptApp&&!installed&&!standalone);
 if(!confirmed)return;
 $('save').hidden=true;$('clear').hidden=false;
 $('help').textContent=installed||standalone?'Acceso preparado. Toca el icono de SigueAuto LAB para volver a entrar.':promptApp?'Pulsa Instalar SigueAuto LAB y confirma en tu dispositivo.':/iPhone|iPad/i.test(navigator.userAgent)?'En Safari usa Compartir → Añadir a pantalla de inicio. Si el icono pide el enlace, vuelve a abrir tu invitación en el navegador.':'En Chrome abre ⋮ → Instalar y crear acceso directo → Instalar. Según tu versión puede aparecer Añadir a pantalla de inicio. Si solo ves Crear acceso directo, puede abrirse con la barra de Chrome.';
}
addEventListener('beforeinstallprompt',e=>{if(!setup)return;e.preventDefault();promptApp=e;installHelp()});
addEventListener('appinstalled',()=>{installed=true;promptApp=null;installHelp()});
$('install').onclick=async()=>{const p=promptApp;if(!p)return;promptApp=null;try{await p.prompt();const choice=await p.userChoice;installed=choice.outcome==='accepted'}finally{installHelp()}};
try{stored=localStorage.getItem(key)||''}catch{}
const id=location.hash.slice(1)||stored;
const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id));
if(Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')!=='f6402a61e30a96ed007d4375984fc5070e25f196c0f7d152b069d1bf0d3c4ed0'){
 status('Necesitas tu invitación','Abre el enlace completo de instalación en Chrome con la cuenta invitada. Si cambiaste de navegador o borraste los datos del sitio, vuelve a preparar la instalación.');return
}
confirmed=id===stored;
const url='https://script.google.com/macros/s/'+id+'/exec';
$('copy').onclick=async()=>{const invite=location.origin+location.pathname+'?instalar=1#'+id;try{await navigator.clipboard.writeText(invite);document.getElementById("notice").textContent='Enlace copiado. Solo podrán entrar las cuentas autorizadas.'}catch{prompt('Copia este enlace para la cuenta invitada',invite)}};
$('google').href=url;$('google').target='_blank';
$('retry').onclick=()=>location.reload();
function auth(){if(ready)return;document.body.classList.remove('open');status('Acceso con Google','Elige la cuenta invitada. Si Google te pide autorización, revisa los permisos. Después regresa a esta pestaña y pulsa Reintentar. Si la cuenta no está invitada, solicita acceso al administrador.');$('google').hidden=$('retry').hidden=false}
if(setup){status('Comprobando tu invitación','Usa el perfil de Chrome de la cuenta invitada. Si ya diste permiso, espera unos segundos.');$('google').hidden=false}else document.body.classList.add('open');
$('save').onclick=()=>{
 try{localStorage.setItem(key,id);confirmed=localStorage.getItem(key)===id}catch{}
 if(!confirmed){$('help').textContent='No se pudo recordar el enlace. Usa una pestaña normal con almacenamiento permitido.';return}
 status('Instala SigueAuto LAB','El identificador del laboratorio quedó guardado en este navegador.');installHelp()
};
$('clear').onclick=()=>{try{localStorage.removeItem(key)}catch{return}location.replace('./?instalar=1')};
function enter(){main.hidden=true;frame.hidden=false;document.body.classList.remove('open');$('lost').hidden=navigator.onLine}
$('enter').onclick=enter;
addEventListener('offline',()=>{$('lost').hidden=false});addEventListener('online',()=>{$('lost').hidden=true;if(!ready)location.reload()});
let child,origin,nonce;
addEventListener('message',e=>{
 const m=e.data;
 if(ready||!e.source||!m||!/^https:\/\/(?:script\.google\.com|(?:[a-z0-9-]+-)?script\.googleusercontent\.com)$/.test(e.origin))return;
 if(m.type==='SA112_HELLO'&&typeof m.key==='string'&&m.key.length===32){
  child=e.source;origin=e.origin;nonce=m.key;child.postMessage({type:'SA112_OK',key:nonce},origin)
 }else if(m.type==='SA112_READY'&&e.source===child&&e.origin===origin&&nonce===m.key){
  ready=true;
  if(!setup)return enter();
  $('google').hidden=$('retry').hidden=true;$('steps').hidden=false;$('save').hidden=confirmed;
  status('Acceso confirmado',confirmed?'El acceso está preparado en este navegador.':'Puedes instalar la prueba en tu dispositivo personal o abrirla solo esta vez.');
  $('help').textContent='Preparar la instalación guarda el identificador del laboratorio en este navegador. La página de instalación no guarda tu correo ni tus registros. En un equipo compartido, abre solo en el navegador.';
  installHelp()
 }
});
frame.src=url+'?vista=lab112';setTimeout(auth,14000)
})()
