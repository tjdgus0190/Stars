// 자동 게시 「실제 화면 녹화」 2027 신년운세 첫 화면(로그인 없이 보이는 회랑) — 2027-01-01. 사용: node rec-ny.js <출력 폴더> (로컬 서버 tools/serve.js . 8792)
const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1080, height: 1920 }, recordVideo: { dir: out + '/vid', size: { width: 1080, height: 1920 } } });
  await ctx.addInitScript(() => { try { localStorage.setItem('strange-oracle-pwa', 'web'); localStorage.setItem('strange-oracle-app', '1'); localStorage.setItem('strange-oracle-push-ask', '1'); } catch (e) {} document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.zoom = '2.7'; }); }); // 녹화 브라우저에만 앱 설치·알림 안내 끔
  const p = await ctx.newPage();
  await p.route(/googletagmanager|google-analytics|googlesyndication/, r => r.abort());
  const T0 = Date.now(); const mark = (s) => console.log(((Date.now()-T0)/1000).toFixed(2), s);
  await p.goto('http://127.0.0.1:8792/products/strange-oracle/#ny-hub', { waitUntil: 'networkidle' });
  mark('page'); await p.waitForTimeout(2500);
  mark('scroll');
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 55); await p.waitForTimeout(60); }
  await p.waitForTimeout(1200); mark('doors1');
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 55); await p.waitForTimeout(60); }
  await p.waitForTimeout(1200); mark('doors2');
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 55); await p.waitForTimeout(60); }
  await p.waitForTimeout(1500); mark('end');
  await ctx.close(); await b.close();
})();
