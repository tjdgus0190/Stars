// 자동 게시 「실제 화면 녹화」 룬 한 개 뽑기(무료 도구, 로그인 없음) — 2026-12-25. 사용: node rec-rune.js <출력 폴더> (로컬 서버 tools/serve.js . 8792)
const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1080, height: 1920 }, recordVideo: { dir: out + '/vid', size: { width: 1080, height: 1920 } } });
  await ctx.addInitScript(() => { try { localStorage.setItem('strange-oracle-pwa', 'web'); localStorage.setItem('strange-oracle-app', '1'); localStorage.setItem('strange-oracle-push-ask', '1'); } catch (e) {} document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.zoom = '2.7'; }); }); // 녹화에 앱 설치·알림 안내가 뜨지 않게(이 녹화 브라우저에서만)
  const p = await ctx.newPage();
  await p.route(/googletagmanager|google-analytics|googlesyndication/, r => r.abort());
  const T0 = Date.now(); const mark = (s) => console.log(((Date.now()-T0)/1000).toFixed(2), s);
  await p.goto('http://127.0.0.1:8792/products/strange-oracle/guide/rune-draw/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  if (await p.locator('.pwa-ask__web:visible').count()) { await p.click('.pwa-ask__web'); await p.waitForTimeout(300); }
  mark('page'); await p.waitForTimeout(1500);
  mark('click'); await p.click('button:has-text("룬 하나 뽑기")');
  await p.waitForTimeout(4500); mark('result ' + (await p.evaluate(() => (document.body.innerText.match(/[가-힣]+ · [A-Za-z]+/) || [''])[0])));
  await p.mouse.wheel(0, 500); await p.waitForTimeout(2500);
  await p.mouse.wheel(0, 500); await p.waitForTimeout(2500);
  mark('end');
  await ctx.close(); await b.close();
})();
