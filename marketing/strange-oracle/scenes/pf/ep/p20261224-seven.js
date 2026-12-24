// 자동 게시 「일곱 안내자의 대답」 (2026-12-24, 목 — 크리스마스이브). 첫 자막은 첫 1초 시험에서 가장 좋았던 B(10자 이내, 0초). 제품 화면 틀(say ×7 + text). 같은 질문 하나에 일곱 안내자가 한 줄씩.
// 처음 보는 사람 시험: 비유 틀(나무도 겨울엔 쉬어요)·「집이 이기는 숫자」·주어 없는 「해마다 돌아요」·잘린 듯한 시빌라 줄·되풀이 질문 줄·「이름」이 누구 이름인지 헷갈림을 고침.
// 답은 직접 쓴 예시(캡션에 「예시」 표시). 말투는 data.js TEXT.guides·RUNBOOK 「말투」(만신 할머니 무당·오검 숲 필경사·베다 숫자·데칸 담백·촐킨 순환·룬 반말·시빌라 말끝 흐림).
// 8장: 이별 단정·불안 재촉 없음, 모두 할 수 있는 한 가지로 맺음.
(function () {
  const STEP = 2.2, S0 = 2.6;
  const G = [
    ["saju", "만신", "쯧, 이상하긴<br><em>편한 옷</em>이나 갈아입어"],
    ["ogham", "오검", "잎 다 떨군 참나무도<br><em>그냥 서 있어요</em>"],
    ["star", "베다", "오늘 밤 번화가 인파 <em>최대</em><br>소파 자리가 제일 넓어요"],
    ["decan", "데칸", "케이크 <em>한 조각</em>은<br>사 와요"],
    ["tzolkin", "촐킨", "작년 이브엔 바빴죠?<br>올해는 <em>쉬는 차례</em>예요"],
    ["rune", "룬", "야, 나도 없어<br><em>9시에 영상통화</em> 할래?"],
    ["sibyl", "시빌라", "근데 방금…<br><em>누구 얼굴</em> 떠올랐어요?"],
  ];
  const tEnd = +(S0 + G.length * STEP).toFixed(2); // 18.0
  const T = { b1: S0, b2: S0, q: +(tEnd + 2.2).toFixed(2), end: +(tEnd + 4.4).toFixed(2), dur: +(tEnd + 6.8).toFixed(2) };
  const PF = {
    T,
    hook: { face: "saju", html: "이브인데<br><em>약속 없음</em>", sub: "일곱 안내자에게 물었어요" },
    segs: [
      ...G.map(([r, n, line], i) => ({ type: "say", r, name: n, t: S0 + i * STEP, t1: S0 + (i + 1) * STEP - 0.05, lines: [[S0 + i * STEP + 0.15, line]] })),
      { type: "text", r: "sibyl", bg: "rune", t: tEnd, t1: T.q - 0.1, lines: [[tEnd + 0.1, "이상하다 <em>0명</em>"], [tEnd + 0.6, "케이크 사 와 <em>1명</em>"], [tEnd + 1.1, "같이 통화하자 <em>1명</em>"]] },
    ],
    notes: [[S0 + 0.2, tEnd - 0.05, "Q. 이상한가?"]],
    ask: { face: "rune", html: "오늘 밤 누구 말 들을래?<br><em>안내자 이름을 댓글로</em>", sub: "답은 직접 쓴 예시예요" },
    end: { feat: "내 고민엔 <em>누가 뭐라고 할까</em>", cta: "내 고민 물어보기", url: "프로필 링크에서" },
    sound: {
      key: 69,
      chords: [[0, [45, 52, 57, 60]], [S0, [41, 48, 53, 57]], [S0 + 3 * STEP, [43, 50, 55, 59]], [tEnd, [45, 52, 57, 61]], [tEnd + 2.2, [40, 47, 52, 59]]],
      sfx: [["boom", 0.0, 0.7, 48], ...G.map((_, i) => ["blip", S0 + i * STEP + 0.02, 0.25, (i % 2 ? 0.3 : -0.3)]), ["bell", tEnd + 0.1, 81, 0.06], ["bell", tEnd + 0.6, 83, 0.05], ["bell", tEnd + 1.1, 86, 0.06], ["bell", tEnd + 2.3, 88, 0.05]],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = PF; else window.PF = PF;
})();
