// 자동 게시 「일곱 안내자의 대답」 (2026-12-31, 목 — 섣달 그믐). 첫 자막 짧게(B, 10자 이내, 0초).
// 처음 보는 사람 시험: 첫 자막을 만신 맛(「다짐, 하지 마」)으로, 정리 숫자가 일곱 명과 맞게, 「내년」→「새해」, 베다에 숫자, 시빌라 끝에 할 일.
// 답은 직접 쓴 예시(캡션에 「예시」 표시). 말투는 data.js TEXT.guides·RUNBOOK 「말투」(만신 할머니 무당·오검 숲 필경사·베다 숫자·데칸 담백·촐킨 순환·룬 반말·시빌라 말끝 흐림).
// 8장: 이별 단정·불안 재촉 없음, 모두 할 수 있는 한 가지로 맺음.
(function () {
  const STEP = 2.2, S0 = 2.6;
  const G = [
    ["saju", "만신", "쯧, 다짐은 무슨<br><em>일찍 자기</em> 하나면 돼"],
    ["ogham", "오검", "나무도 1월엔 쉬어요<br><em>3월</em>에 해도 돼요"],
    ["star", "베다", "다짐 <em>1개</em>, 시작은 <em>2일</em><br>1일은 다들 자니까"],
    ["decan", "데칸", "<em>물 한 잔</em><br>아침에"],
    ["tzolkin", "촐킨", "작년 다짐 그대로<br><em>한 번 더</em> 해요"],
    ["rune", "룬", "야, 다짐 말고<br><em>안 할 거</em> 하나 정해"],
    ["sibyl", "시빌라", "다짐 대신…<br><em>고마운 사람</em>한테 한 줄…"],
  ];
  const tEnd = +(S0 + G.length * STEP).toFixed(2); // 18.0
  const T = { b1: S0, b2: S0, q: +(tEnd + 2.2).toFixed(2), end: +(tEnd + 4.4).toFixed(2), dur: +(tEnd + 6.8).toFixed(2) };
  const PF = {
    T,
    hook: { face: "saju", html: "다짐,<br><em>하지 마</em>", sub: "일곱 안내자의 새해 한마디" },
    segs: [
      ...G.map(([r, n, line], i) => ({ type: "say", r, name: n, t: S0 + i * STEP, t1: S0 + (i + 1) * STEP - 0.05, lines: [[S0 + i * STEP + 0.15, line]] })),
      { type: "text", r: "sibyl", bg: "rune", t: tEnd, t1: T.q - 0.1, lines: [[tEnd + 0.1, "하지 마 · 미뤄 <em>3</em>"], [tEnd + 0.6, "딱 하나만 <em>3</em>"], [tEnd + 1.1, "고마운 사람 <em>1</em>"]] },
    ],
    notes: [[S0 + 0.2, tEnd - 0.05, "Q. 새해 다짐 하나만 고르면?"]],
    ask: { face: "rune", html: "새해엔 누구 말 들을래?<br><em>한 명만 댓글로</em>", sub: "답은 예시예요" },
    end: { feat: "내 고민엔 <em>누가 뭐라고 할까</em>", cta: "내 고민 물어보기", url: "프로필 링크에서" },
    sound: {
      key: 69,
      chords: [[0, [45, 52, 57, 60]], [S0, [41, 48, 53, 57]], [S0 + 3 * STEP, [43, 50, 55, 59]], [tEnd, [45, 52, 57, 61]], [tEnd + 2.2, [40, 47, 52, 59]]],
      sfx: [["boom", 0.0, 0.7, 48], ...G.map((_, i) => ["blip", S0 + i * STEP + 0.02, 0.25, (i % 2 ? 0.3 : -0.3)]), ["bell", tEnd + 0.1, 81, 0.06], ["bell", tEnd + 0.6, 83, 0.05], ["bell", tEnd + 1.1, 86, 0.06], ["bell", tEnd + 2.3, 88, 0.05]],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = PF; else window.PF = PF;
})();
