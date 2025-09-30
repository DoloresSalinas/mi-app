const CACHE_NAME = 'pwa-voice-v1'
const FILES = ['/', '/index.html', '/src/main.jsx']


self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES)))
  self.skipWaiting()
})


self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim())
})


self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(()=> caches.match('/'))))
})


// Evento para recibir mensaje de sync (opcional)
self.addEventListener('sync', event => {
  if(event.tag === 'sync-notes'){
    event.waitUntil(syncNotes())
  }
})


async function syncNotes(){
// lógica de reintento: abrir IndexedDB y enviar notas al backend
}