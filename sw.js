'use strict';
const PREFIX='glowy-6.2-'+self.registration.scope+'-';const CACHE=PREFIX+'v4-embedded';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;if(r.mode==='navigate'){event.respondWith((async()=>{try{const res=await fetch(r);if(res.ok)return res;}catch{}return (await caches.match('./index.html'))||Response.error();})());return;}event.respondWith((async()=>{const hit=await caches.match(r);if(hit)return hit;return fetch(r);})());});
