// 자동 게시 릴스 「꿈에 본 사람이 왕이 된다」 오검의 방 (2026-12-02). 공용 틀 legend-ep.html?ep=p20261202-ogham + legend/episode.js. 소리는 render/sound-legend.js가 이 파일을 읽는다.
// 근거(전설): 『다 데르가 객사의 파괴』(Togail Bruidne Dá Derga) — 왕이 죽자 타라의 소 잔치(타르브 페시): 한 사람이 소고기와 국물을 먹고 잠들고
//   진실의 주문을 받음, 꿈에 본 이가 왕, 거짓을 말하면 잠든 자가 죽음 → 투석기에 돌을 건 벌거벗은 남자가 밤 끝 무렵 타라의 길로 옴
//   → 새 사냥하던 코나레, 새들이 무장한 사람이 되고 「네 아버지의 새들의 왕」 넴글란이 벌거벗고 투석기 들고 타라로 가라 함
//   → 네 길마다 왕 셋이 옷을 들고 기다림, 「수염도 안 난 젊은이」 불평. 줄거리는 autopost/out/p20261202-ogham/story.md.
// 그림: 클리블랜드 미술관 CC0(루카니아 「Pawing Bull」, 레스투 「Sleep」, 산라쿠 「Wild Geese」, 모데르노 「David Triumphant」) + 기존 오검 그림. CREDITS.md.
(function () {
  const T = { h2: 1.3, b1: 3.4, b2: 6.4, b3: 9.4, b4: 12.6, b5: 15.8, b6: 17.8, b7: 22.0, b8: 23.6, b9: 27.0, b10: 30.4, b11: 33.6, b12: 37.2, b13: 40.4, b14: 43.8, q: 47.2, end: 51.0, dur: 54 };
  const A = (f, w, h) => ({ img: `legend/art/${f}.jpg`, w, h });
  const MAB = A("ogham-mab-turner", 2200, 1807), FQ = A("ogham-fairyqueen-turner", 2200, 1603), HEAD = A("ogham-celtic-head", 1885, 2200), SWAN = A("ogham-swans-hollar", 2200, 1544);
  const BULL = A("ogham-bull-lucania", 2200, 1330), SLEEP = A("ogham-sleep-restout", 2200, 1650), GEESE = A("ogham-geese-sanraku", 2200, 995), SLING = A("ogham-sling-moderno", 1979, 2200);
  const ENG = "sepia(0.55) contrast(1.3) brightness(0.92)", OBJ = "sepia(0.35) contrast(1.35) brightness(0.7)";
  const S = (o, x) => Object.assign({}, o, x);
  const E = {
    room: "ogham",
    T,
    eyebrow: "오검의 방의 전설",
    caps: [
      [0, T.b1, "꿈에 나온 이가<br><em class=\"hit\">왕</em>이 된다<br>거짓이면 <em class=\"red\">목숨을 잃는다</em>", "hook"],
      [T.b1, T.b2, "아일랜드의 대왕이 죽자<br>왕의 언덕 <em>타라</em>는<br>새 왕을 찾아야 했다"],
      [T.b2, T.b3, "타라 사람들은<br>사람이 고르는 대신<br><em>꿈에게 묻기로</em> 했다"],
      [T.b3, T.b4, "소 한 마리를 잡자<br>꿈꿀 사람 하나가<br>배불리 먹고 <em>잠들었다</em>"],
      [T.b4, T.b5, "드루이드 넷이<br><em>진실의 주문</em>을 걸었다<br>이제 <em class=\"red\">거짓은 못 한다</em>"],
      [T.b5, T.b6, "날이 밝자<br>그가 입을 열었다"],
      [T.b6, T.b7, "“<em class=\"hit\">벌거벗은 남자</em>가<br>투석기에 돌을 걸고<br>타라로 오는 길 위에 있었다”"],
      [T.b7, T.b8, "……그게 누구지?"],
      [T.b8, T.b9, "그 무렵 왕비의 아들<br><em>코나레</em>는 큰 새들을<br>바닷가까지 쫓고 있었다"],
      [T.b9, T.b10, "그런데 새들이 깃털을 벗자<br><em class=\"hit\">무장한 전사들</em>이<br>나타났다"],
      [T.b10, T.b11, "우두머리가 말했다<br>“나는 <em>넴글란</em><br>네 아버지 새들의 왕이다”"],
      [T.b11, T.b12, "“투석기만 들고<br>벌거벗고 타라로 가라<br><em class=\"red\">너는 왕이 된다</em>”"],
      [T.b12, T.b13, "꿈 이야기를 들은 왕들은<br>타라로 가는 네 길마다<br><em>옷을 들고</em> 기다렸다"],
      [T.b13, T.b14, "벌거벗은 젊은이가 오자<br><em>왕의 옷</em>을 입혔다<br>“수염도 안 난 애송이를?”"],
      [T.b14, T.q, "꿈은 그대로 이루어졌다<br>그가 아일랜드의 대왕<br><em class=\"hit\">코나레 모르</em>"],
      [T.q, T.end, "말도 안 되는 꿈이라도<br><em>당신은 본 그대로</em><br><em>말할래요?</em>"],
    ],
    h2: { t: T.h2, html: "<br><br><br>전설 속 아일랜드는 <em>이렇게</em> 왕을 뽑았다" },
    shots: [
      S(SLEEP, { t0: 0, t1: T.b1, a: [0.42, 0.45, 1.5], b: [0.4, 0.4, 1.9], grade: "contrast(1.3) brightness(0.62) saturate(0.85)" }),
      S(MAB, { t0: T.b1, t1: T.b2, a: [0.45, 0.4, 1.2], b: [0.5, 0.35, 1.45], grade: "contrast(1.15) brightness(0.8)", cut: "whip" }),
      S(HEAD, { t0: T.b2, t1: T.b3, a: [0.5, 0.45, 1.05], b: [0.5, 0.4, 1.3], grade: OBJ, cut: "flash" }),
      S(BULL, { t0: T.b3, t1: T.b4, a: [0.4, 0.45, 1.6], b: [0.55, 0.45, 1.9], grade: OBJ, cut: "whip" }),
      S(SLEEP, { t0: T.b4, t1: T.b5, a: [0.5, 0.5, 1.2], b: [0.45, 0.45, 1.45], grade: "contrast(1.2) brightness(0.75)", cut: "whip" }),
      S(SLEEP, { t0: T.b5, t1: T.b6, a: [0.3, 0.3, 2.0], b: [0.3, 0.3, 2.3], grade: "contrast(1.25) brightness(0.55) saturate(0.8)" }),
      S(SLING, { t0: T.b6, t1: T.b7, a: [0.45, 0.3, 2.5], b: [0.45, 0.28, 2.9], grade: "sepia(0.2) contrast(1.35) brightness(0.85)", cut: "flash" }),
      S(FQ, { t0: T.b7, t1: T.b8, a: [0.5, 0.5, 1.4], b: [0.5, 0.5, 1.55], grade: ENG + " brightness(0.45) blur(2px)" }),
      S(GEESE, { t0: T.b8, t1: T.b9, a: [0.45, 0.45, 1.6], b: [0.6, 0.4, 1.9], grade: "sepia(0.3) contrast(1.2) brightness(0.85)", cut: "whip" }),
      S(SWAN, { t0: T.b9, t1: T.b10, a: [0.55, 0.15, 1.6], b: [0.55, 0.35, 1.3], grade: ENG, cut: "flash" }),
      S(HEAD, { t0: T.b10, t1: T.b11, a: [0.5, 0.4, 1.4], b: [0.5, 0.38, 1.7], grade: OBJ + " brightness(0.8)", cut: "whip" }),
      S(SLING, { t0: T.b11, t1: T.b12, a: [0.42, 0.32, 2.4], b: [0.45, 0.28, 2.8], grade: "sepia(0.25) contrast(1.3) brightness(0.8)", cut: "whip" }),
      S(MAB, { t0: T.b12, t1: T.b13, a: [0.5, 0.5, 1.1], b: [0.4, 0.45, 1.35], grade: "contrast(1.15) brightness(0.75)", cut: "whip" }),
      S(SLING, { t0: T.b13, t1: T.b14, a: [0.45, 0.28, 2.9], b: [0.45, 0.3, 2.5], grade: "sepia(0.3) contrast(1.2) brightness(0.95)", cut: "flash" }),
      S(HEAD, { t0: T.b14, t1: T.q, a: [0.5, 0.45, 1.1], b: [0.5, 0.42, 1.35], grade: "sepia(0.45) contrast(1.3) brightness(0.9)", cut: "whip" }),
      S(SLEEP, { t0: T.q, t1: null, a: [0.5, 0.5, 1.1], b: [0.5, 0.5, 1.25], grade: "brightness(0.42) blur(3px)" }),
    ],
    gold: [[T.b6, T.b7], [T.b14, T.q]],
    red: [[T.b4, T.b5], [T.b11, T.b11 + 0.8]],
    leaks: [T.b1, T.b6, T.b14],
    white: [0.05, T.b6 + 0.05],
    redHits: [T.b4 + 0.1, T.b9 + 0.1],
    ask: { choices: [], line: "게시물 아래 투표로 골라 주세요" },
    end: { room: "<b>Ⅱ</b> 오검의 방", pitch: "이름의 소리를 따라<br>스무 나무 글자 중 하나를 새겨 드려요", cta: "프로필 링크에서 두 번째 문", next: "" },
    sound: {
      key: 74,
      chords: [[0, [38, 45, 50, 53]], [T.b2, [36, 43, 50, 55]], [T.b4, [34, 41, 50, 53]], [T.b6, [38, 45, 50, 57]], [T.b8, [36, 43, 48, 55]], [T.b11, [34, 41, 46, 53]], [T.b12, [38, 45, 50, 54]], [T.q, [38, 45, 52, 57]]],
      tense: [[T.b3, T.b6], [T.b9, T.b12]],
      sfx: [
        ["boom", 0.05, 0.9, 50], ["wind", 0.1, T.b2, 0.5], ["bell", T.b1 + 0.3, 69, 0.06],
        ["tick", T.b3 + 0.3, 8], ["riser", T.b4, T.b6, 0.25], ["boom", T.b4 + 0.1, 1.0, 44],
        ["shatter", T.b6 + 0.05, 1.2], ["boom", T.b6 + 0.05, 1.3, 40], ["arp", T.b6 + 0.4, [62, 66, 69, 74], 0.1, 0.05],
        ["wind", T.b7, T.b8, 0.4], ["water", T.b8 + 0.2, 3.0, 0.3], ["whoosh", T.b9 + 0.05, 0.5, 0.3], ["boom", T.b9 + 0.1, 1.0, 46],
        ["bell", T.b10 + 0.3, 81, 0.07], ["whoosh", T.b11 + 0.05, 0.5, 0.25], ["tick", T.b12 + 0.2, 10],
        ["arp", T.b14 + 0.2, [62, 66, 69, 74, 78], 0.1, 0.05], ["bell", T.b14 + 0.5, 86, 0.05], ["wind", T.q - 0.2, T.end, 0.5],
      ],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = E; else window.EPISODE = E;
})();
