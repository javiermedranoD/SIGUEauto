// Sin caché de cuentas, garajes, respuestas de Google ni enlaces de invitación.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.mode!=='navigate'||u.origin!==self.location.origin||u.pathname!==new URL(self.registration.scope).pathname)return;
 event.respondWith(fetch(req,{cache:'no-cache'}).catch(()=>new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SigueAuto LAB</title><body style="background:#002938;color:white;font:16px/1.6 system-ui;margin:14vh 8%"><strong style="color:#16e9ba">SigueAuto LAB</strong><h1>Sin conexión</h1><p>Conéctate a internet para abrir tu garaje. Si acababas de guardar algo, verifica el historial antes de repetirlo.</p><a href="" style="display:inline-block;background:white;color:#002938;padding:12px 18px;border-radius:12px">Volver a intentar</a></body></html>`,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})))
});
