/**
 * 재정체험판 (demo) 외부 PWA(GitHub Pages / 교회 도메인)용 연결 설정
 * - GAS 재배포로 /exec URL이 바뀌면 churches/demo.json을 수정 후 `node scripts/build-pwa.js`를 실행하세요.
 */
window.OIKONOMIA_CHURCH_ID = "demo";
window.OIKONOMIA_CHURCH_NAME = "재정체험판";
window.OIKONOMIA_GAS_API_URL = "https://script.google.com/macros/s/AKfycbzuNiMxoS7e_XbmZibaXDOYgKA4-2n9CmZ8UvsWCtzE9Cifrjx9Bt20dN6zHrbjdTQ/exec";
window.OIKONOMIA_DEMO_CONFIG = {"enabled":true,"version":"v4.1.2t_test","appName":"재정체험판","email":"oiko@demo.com","pin":"1111","adminPin":"2222"};
