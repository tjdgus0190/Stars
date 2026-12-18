const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1080, height: 1920 }, recordVideo: { dir: out + '/vid', size: { width: 1080, height: 1920 } } });
  await ctx.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.zoom = '2'; }); });
  const p = await ctx.newPage();
  await p.route(/googletagmanager|google-analytics|googlesyndication/, r => r.abort());
  const T0 = Date.now(); const mark = (s) => console.log(((Date.now()-T0)/1000).toFixed(2), s);
  await p.goto('http://127.0.0.1:8792/products/strange-oracle/', { waitUntil: 'networkidle' });
  mark('hub'); await p.waitForTimeout(600);
  if (await p.locator('.pwa-ask__web:visible').count()) { await p.click('.pwa-ask__web'); await p.waitForTimeout(400); }
  await p.waitForTimeout(600);
  await p.click('.hub-cta'); await p.waitForTimeout(700);
  if (await p.locator('.pwa-ask__web:visible').count()) { await p.click('.pwa-ask__web'); await p.waitForTimeout(300); }
  mark('room'); await p.waitForTimeout(900);
  await p.click('text=대문 안으로 들어가기'); await p.waitForTimeout(800);
  mark('form');
  await p.click('#saju-name'); await p.keyboard.type('하늘', {delay: 120});
  await p.locator('input[aria-label="출생 연도"]:visible').first().click(); await p.keyboard.type('1996', {delay: 110});
  await p.locator('input[aria-label="출생 월"]:visible').first().click(); await p.keyboard.type('8', {delay: 110});
  await p.locator('input[aria-label="출생 일"]:visible').first().click(); await p.keyboard.type('14', {delay: 110});
  await p.click('label:has-text("모름")'); await p.waitForTimeout(250);
  await p.click('label:has-text("밝히지 않음")'); await p.waitForTimeout(400);
  mark('submit');
  await p.click('text=방울 흔들러 가기'); await p.waitForTimeout(900);
  mark('bell');
  for (let i=0;i<14;i++){ const btn = p.locator('button:has-text("잡고 흔들기"):visible'); if (!(await btn.count())) break; await btn.first().click({ force: true, timeout: 600 }).catch(()=>{}); await p.waitForTimeout(280); }
  mark('after-bell');
  await p.waitForTimeout(2200); mark('reveal');
  await p.locator('button:has-text("공수 듣기"):visible').first().click({ timeout: 5000 }).catch(e=>console.log('no 공수', e.message.slice(0,80)));
  await p.waitForTimeout(3500); mark('result');
  await p.mouse.wheel(0, 700); await p.waitForTimeout(2200);
  await p.mouse.wheel(0, 700); await p.waitForTimeout(2200);
  mark('end');
  await ctx.close(); await b.close();
})();
