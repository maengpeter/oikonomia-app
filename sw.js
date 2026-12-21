/**
 * Oikonomia교회재정 (oikonomia) PWA Service Worker (v3.5.3)
 * - 항상 최신 네트워크 응답을 사용(오래된 캐시 충돌 방지)하면서 홈 화면 독립 실행(PWA 설치)을 지원합니다.
 */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
