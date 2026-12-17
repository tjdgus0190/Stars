// 자동 게시 「일곱 안내자의 대답」 (2026-12-17, 목). 제품 화면 틀(say ×7 + text). 같은 질문 하나에 일곱 안내자가 한 줄씩.
// 답은 직접 쓴 예시(캡션에 「예시」 표시). 말투는 data.js TEXT.guides·RUNBOOK 「말투」(만신 할머니 무당·오검 숲 필경사·베다 숫자·데칸 담백·촐킨 순환·룬 반말·시빌라 말끝 흐림).
// 8장: 이별 단정·불안 재촉 없음, 모두 할 수 있는 한 가지로 맺음.
(function () {
  const STEP = 1.8, S0 = 2.6;
  const G = [
    ["saju", "만신", "쯧, 사흘이면 됐어<br>오늘 저녁에 <em>한 줄만</em> 보내"],
    ["ogham", "오검", "나무도 겨울엔 쉬어요<br><em>하루만 더</em> 두고 봐요"],
    ["star", "베다", "사흘은 짧아요<br><em>일주일까지</em> 세어 봐요"],
    ["decan", "데칸", "<em>밥부터</em> 먹어요<br>배고프면 말이 길어져요"],
    ["tzolkin", "촐킨", "돌고 돌아 다시 와요<br>먼저 가도 <em>지는 거 아냐</em>"],
    ["rune", "룬", "야, 그냥 보내<br>대신 <em>답장 확인은 내일</em>"],
    ["sibyl", "시빌라", "그 사람보다… 당신이<br><em>왜 기다리는지</em>부터요…"],
  ];
  const tEnd = S0 + G.length * STEP; // 15.2
  const T = { b1: S0, b2: S0, q: tEnd + 2.2, end: tEnd + 4.4, dur: tEnd + 6.8 };
  const PF = {
    T,
    hook: { face: "saju", html: "읽씹 사흘째<br><em>먼저 연락할까?</em>", sub: "일곱 안내자에게 물었어요" },
    segs: [
      ...G.map(([r, n, line], i) => ({ type: "say", r, name: n, t: S0 + i * STEP, t1: S0 + (i + 1) * STEP - 0.05, lines: [[S0 + i * STEP + 0.15, line]] })),
      { type: "text", r: "sibyl", bg: "rune", t: tEnd, t1: T.q - 0.1, lines: [[tEnd + 0.1, "보내라 <em>셋</em> · 기다려라 <em>둘</em>"], [tEnd + 0.8, "밥부터 <em>하나</em> · 되묻기 <em>하나</em>"]] },
    ],
    notes: [[S0 + 0.2, tEnd - 0.05, "Q. 읽씹 사흘째, 먼저 연락할까?"]],
    ask: { face: "rune", html: "당신은<br><em>누구 말</em> 들을래요?", sub: "답은 모두 예시예요" },
    end: { feat: "일곱 안내자 · <em>심층상담</em>", cta: "내 고민 물어보기", url: "프로필 링크에서" },
    sound: {
      key: 69,
      chords: [[0, [45, 52, 57, 60]], [S0, [41, 48, 53, 57]], [S0 + 3 * STEP, [43, 50, 55, 59]], [tEnd, [45, 52, 57, 61]], [tEnd + 2.2, [40, 47, 52, 59]]],
      sfx: [["boom", 0.0, 0.7, 48], ...G.map((_, i) => ["blip", S0 + i * STEP + 0.02, 0.25, (i % 2 ? 0.3 : -0.3)]), ["bell", tEnd + 0.1, 81, 0.06], ["bell", tEnd + 0.8, 84, 0.06], ["bell", tEnd + 2.3, 88, 0.05]],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = PF; else window.PF = PF;
})();
