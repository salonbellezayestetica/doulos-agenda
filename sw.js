// Doulos: no caching of private agendas or authentication requests.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
  // Generic notification keeps customer information off the lock screen.
  event.waitUntil(self.registration.showNotification('Doulos Agenda',{body:'Tienes una actualización en tu agenda. Abre Doulos para consultarla.',icon:new URL('./app-icon.svg',self.registration.scope).href,tag:'doulos-agenda'}));
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil(self.clients.openWindow(new URL('./',self.registration.scope).href));
});