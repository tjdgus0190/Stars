// 자동 게시 「당신」 편 ① 카드 고르기 — 룬 셋 (2026-12-14, 월). 제품 화면 틀(pf.html?ep=p20261214-rune).
// 기호·이름·원래 뜻: products/strange-oracle/data-runes.js(케나즈 image「횃불」·keyword「어둠 속의 불씨」·advice.title「작은 불씨부터」,
//   이사 image「얼음」·keyword「멈춤의 시간」, 라이도 image「말 타기, 여정」·keyword「움직이는 길」·advice.title「일단 한 정거장」).
// 말투: 룬 안내자는 바닷가 친구 반말(data.js TEXT.guides.rune·new-year greet「주머니에서 세 개를 꺼내 봐」). RUNBOOK 「말투」 기준.
(function () {
  const T = { b1: 2.6, b2: 2.6, q: 12.4, end: 14.6, dur: 17 };
  const PF = {
    T,
    hook: { face: "rune", html: "주머니에 돌 세 개.<br><em>제일 먼저 손 가는 거</em> 하나만", sub: "룬이 읽어 줄게" },
    segs: [
      { type: "cards", r: "rune", t: T.b2, t1: T.q - 0.1, backName: true, lead: [T.b2 + 0.3, "골랐지?<br>그럼 하나씩 뒤집는다"],
        cards: [
          { glyph: "ᚲ", name: "횃불", sub: "케나즈", at: 4.4, text: "서랍에 넣어 둔 그거,<br>아직 안 꺼졌어. <em>딱 10분만</em> 꺼내 봐" },
          { glyph: "ᛁ", name: "얼음", sub: "이사", at: 7.0, text: "멈춘 거 아냐, 얼어서 버티는 중.<br>오늘 답장 하나는 <em>내일로 미뤄</em>" },
          { glyph: "ᚱ", name: "말", sub: "라이도", at: 9.6, text: "떠나고 싶은 거 다 보여.<br>멀리 말고 <em>한 정거장만</em> 먼저 내려" },
        ] },
    ],
    ask: { face: "rune", html: "뭐 골랐어?<br><em>댓글에 돌 이름만</em>", sub: "횃불 · 얼음 · 말" },
    end: { feat: "Ⅵ 룬의 방 · <em>돌 세 개</em>", cta: "내 돌 세 개 뽑기", url: "프로필 링크에서" },
    sound: {
      key: 64,
      chords: [[0, [40, 47, 52, 55]], [4.4, [43, 50, 55, 59]], [7.0, [45, 52, 57, 60]], [9.6, [47, 54, 59, 62]], [T.q, [40, 47, 52, 59]]],
      sfx: [["whoosh", 2.6, 0.4, 0.3], ["whoosh", 4.35, 0.35, 0.3], ["bell", 4.6, 76, 0.06], ["whoosh", 6.95, 0.35, 0.3], ["bell", 7.2, 79, 0.06], ["whoosh", 9.55, 0.35, 0.3], ["bell", 9.8, 83, 0.06], ["bell", T.q + 0.1, 88, 0.05]],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = PF; else window.PF = PF;
})();
