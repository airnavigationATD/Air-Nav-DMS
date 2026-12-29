/* AIR NAV DMS — Service Worker (ບໍ່ມີ Offline / ບໍ່ Cache ຂໍ້ມູນ)
 * ໜ້າທີ່ດຽວ: ຮອງຮັບການຕິດຕັ້ງ PWA ແລະ ສະແດງຂໍ້ຄວາມເມື່ອບໍ່ມີອິນເຕີເນັດ.
 * ຂໍ້ມູນເອກະສານທັງໝົດໂຫລດຈາກ Google Apps Script ໂດຍກົງທຸກຄັ້ງ. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;   // request ອື່ນໆ ປ່ອຍໄປຕາມປົກກະຕິ
  event.respondWith(
    fetch(event.request).catch(() => new Response(
      '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<body style="font-family:sans-serif;text-align:center;padding:25vh 24px;background:#f0f6ff;color:#0f172a">' +
      '<h2>ບໍ່ມີການເຊື່ອມຕໍ່ອິນເຕີເນັດ</h2><p>ກະລຸນາກວດສອບເຄືອຂ່າຍ ແລ້ວລອງໃໝ່</p>' +
      '<button onclick="location.reload()" style="padding:12px 28px;border:0;border-radius:10px;background:#1e3a8a;color:#fff;font-size:16px">ລອງໃໝ່</button>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    ))
  );
});
