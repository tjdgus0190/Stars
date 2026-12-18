const { chromium } = require('playwright');
const caps = {
  c1: ['예시 생일', '방울 흔들면<br><em>내 여덟 글자</em>가 서요'],
  c3: ['', '<em>癸</em> = 새벽 이슬비<br>같은 사람'],
  c4: ['첫 번째 문 · 만신의 방', '여기까지는<br><em>가입 안 해도 돼요</em>'],
};
const css = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/gowun-batang@5.3.0/700.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/noto-serif-kr@5.3.1/900.css">
<style>html,body{margin:0;background:transparent;width:1080px;height:1920px}
.b{position:absolute;left:90px;right:90px;top:1330px;padding:34px 40px 40px;border-radius:36px;background:rgba(10,8,24,.82);border:3px solid #d9b56a;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.6)}
.s{font:700 34px/1.2 'Gowun Batang';color:#e8cf95;margin:0 0 14px}
.m{font:900 64px/1.3 'Noto Serif KR';color:#fff;margin:0;word-break:keep-all}
.m em{font-style:normal;color:#f5cd6b}
.end{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#2a1d48,#0b0818 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.end .eb{font:700 34px 'Gowun Batang';letter-spacing:.3em;color:#d9b56a}
.end .lg{font:900 120px/1.2 'Noto Serif KR';color:#f5d68a;margin:20px 0 40px;text-shadow:0 0 40px rgba(245,200,110,.5)}
.end .f{font:700 48px/1.4 'Gowun Batang';color:#fff}
.end .f em{font-style:normal;color:#f5cd6b}
.end .cta{margin-top:50px;padding:24px 56px;border-radius:999px;background:linear-gradient(#f7d98e,#d9a94e);font:900 46px 'Noto Serif KR';color:#2a1a08}
.end .u{margin-top:30px;font:700 36px 'Gowun Batang';color:#bfb3d9}</style>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, [s, m]] of Object.entries(caps)) {
    await p.setContent(`<html><head>${css}</head><body><div class="b">${s ? `<p class="s">${s}</p>` : ''}<p class="m">${m}</p></div></body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `ov/${k}.png`, omitBackground: true });
  }
  await p.setContent(`<html><head>${css}</head><body><div class="end"><p class="eb">STRANGE ORACLE</p><p class="lg">낯선 점술관</p><p class="f">만신의 방 · <em>첫 번째 문</em><br>내 생일로 여덟 글자 보기</p><p class="cta">내 생일로 해 보기</p><p class="u">프로필 링크에서</p></div></body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: 'ov/end.png' });
  await b.close();
})();
