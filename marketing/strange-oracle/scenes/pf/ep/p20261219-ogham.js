// 자동 게시 「당신」 편 ③ 오늘 밤 한마디 — 오검 (2026-12-19, 토). 제품 화면 틀(say ×2).
// 근거: products/strange-oracle/data-ogham.js 참나무왕(ᚇ) key 「힘들어도 티를 안 내는 사람… 무너질 때 다들 제일 늦게 알아요」를 장면으로 풀어 씀.
// 말투: 오검(숲의 필경사, 느긋, 나무·결). RUNBOOK 「말투」 — 「당신은 ~사람」 단정·A 아니라 B 대구 피함, 할 일 하나로 맺음.
(function () {
  const T = { b1: 2.6, b2: 2.6, q: 13.4, end: 15.6, dur: 18 };
  const PF = {
    T,
    hook: { face: "ogham", html: "오늘 「괜찮아」<br><em>몇 번 했어요?</em>", sub: "오검이 묻는 오늘 밤 한마디" },
    segs: [
      { type: "say", r: "ogham", name: "오검 · 숲의 필경사", t: T.b2, t1: 8.0, lines: [[2.9, "세 번 넘었으면<br>오늘은 <em>꽤 버틴 날</em>이에요"], [5.4, "참나무가 그래요<br>속이 갈라져도 <em>겉은 멀쩡</em>"]] },
      { type: "say", r: "ogham", name: "그래서", t: 8.0, t1: T.q - 0.1, lines: [[8.2, "다들 <em>제일 늦게</em><br>알아채죠"], [10.6, "오늘 밤 한 사람한테만<br>「<em>나 좀 지쳤어</em>」 보내요"]] },
    ],
    ask: { face: "ogham", html: "보낼 사람<br><em>떠올랐어요?</em>", sub: "이름 글자로 읽는 나무 · 오검의 방" },
    end: { feat: "오검의 방 · <em>이름으로 찾는 내 나무</em>", cta: "내 이름 새겨 보기", url: "프로필 링크에서" },
    sound: {
      key: 65,
      chords: [[0, [41, 48, 53, 57]], [5.4, [38, 45, 50, 57]], [8.0, [43, 50, 55, 58]], [10.6, [41, 48, 53, 60]], [T.q, [45, 52, 57, 60]]],
      sfx: [["boom", 0.0, 0.7, 48], ["bell", 2.95, 77, 0.05], ["bell", 5.45, 74, 0.05], ["whoosh", 7.95, 0.35, 0.3], ["bell", 10.65, 81, 0.06], ["bell", T.q + 0.1, 84, 0.05]],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = PF; else window.PF = PF;
})();
