// 제품 화면 틀 본보기 — 「당신」 편(안내자 초상 + 차례로 뜨는 자막, 16초). 문구 근거: data-stars.js key(슈라바나·아르드라).
(function () {
  const T = { b1: 2.6, b2: 2.6, q: 11.6, end: 13.8, dur: 16 };
  const PF = {
    T,
    hook: { face: "star", html: "당신은 모두의 이야기를<br><em>들어 주는 사람</em>이에요", sub: "베다가 당신에게" },
    segs: [
      { type: "say", r: "star", name: "베다 · 달의 집을 세는 안내자", t: T.b2, t1: 7.2, lines: [[2.9, "정작 당신 이야기는<br><em>들어 줄 사람</em>을 못 찾았죠"], [4.8, "혼자 버텨 온 만큼<br>오늘은 <em>기대도 괜찮아요</em>"]] },
      { type: "say", r: "star", name: "당신이 태어난 밤", t: 7.2, t1: T.q - 0.1, lines: [[7.4, "달이 머문 집<br><em>스물일곱 개 중 하나</em>"], [9.0, "그 집에 적힌 한 마디가<br>당신을 닮았어요"]] },
    ],
    ask: { face: "star", html: "당신 달의 집은<br><em>어디일까요?</em>", sub: "댓글로 생일 달을 남겨 주세요" },
    end: { feat: "Ⅲ 베다의 방 · <em>달의 집</em>", cta: "내 달의 집 찾기", url: "프로필 링크에서" },
    sound: { key: 69, chords: [[0, [45, 52, 57, 60]], [7.2, [41, 48, 53, 57]], [T.q, [43, 50, 55, 62]]], sfx: [["bell", 2.95, 76, 0.05], ["bell", 7.3, 81, 0.05]] },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = PF; else window.PF = PF;
})();
