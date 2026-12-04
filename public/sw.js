// 설치 가능 조건용 최소 서비스 워커. 캐시는 하지 않음(배포 즉시 반영, 로그인/API 영향 없음).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
