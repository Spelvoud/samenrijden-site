// Service worker van de webapp: toont pushmeldingen en opent het juiste scherm als je erop tikt.
// Bewaart bewust niets (geen cache), zodat een nieuwe versie van de app altijd meteen werkt.
const APP = new URL(self.registration.scope).pathname.replace(/\/$/, '');

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  let m = {};
  try {
    m = e.data ? e.data.json() : {};
  } catch {
    // Onleesbaar bericht: toon dan een algemene melding (iOS eist dat er iets verschijnt).
  }
  e.waitUntil(
    self.registration.showNotification(m.titel || 'Samenrijden', {
      body: m.tekst || '',
      icon: `${APP}/iconen/icoon-192.png`,
      tag: m.id ? `melding-${m.id}` : undefined,
      data: { link: m.link },
    }),
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const gegeven = e.notification.data && e.notification.data.link;
  const link = typeof gegeven === 'string' && /^\/(?!\/)/.test(gegeven) ? gegeven : '/meldingen';
  e.waitUntil(
    (async () => {
      const vensters = await self.clients.matchAll({ type: 'window' });
      if (vensters.length) {
        // De app staat al open: naar voren halen en daar het scherm openen.
        const venster = await vensters[0].focus().catch(() => vensters[0]);
        venster.postMessage({ soort: 'open-link', link });
      } else {
        await self.clients.openWindow(APP + link);
      }
    })(),
  );
});
