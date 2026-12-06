// 자동 게시 릴스 「예언을 건 공놀이」 촐킨의 방 (2026-12-06). 공용 틀 legend-ep.html?ep=p20261206-tzolkin + legend/episode.js. 소리는 render/sound-legend.js가 이 파일을 읽는다.
// 근거(기록·전승): 후안 데 토르케마다 『인디아스 왕국』(Monarquía Indiana) 2권 — 텍스코코 왕 네사우알필리가 현자들의 점으로 낯선 이들이 이 땅을 다스리게 된다고 알림,
//   목테수마가 믿지 않고 공놀이로 판정, 황제가 첫 두 판을 이기고 그 뒤 네사우알필리가 이김, 황제는 패배를 나쁜 징조로 받아들임. 스페인 도착 1519, 테노치티틀란 함락 1521.
//   원문은 이 환경에서 열리지 않아(UNAM 프록시 403) 웹 검색 요약으로 대조. 줄거리는 autopost/out/p20261206-tzolkin/story.md.
// 그림: 클리블랜드 미술관 CC0(「Figure of a Warrior」 텍스코코?, 「Seated Deity」, 「Tlaloc」, 「Ballgame Hip Protector」, 「Ballgame Thin Stone Head」, 입벳슨 「A Storm Behind the Isle of Wight」) + 기존 촐킨 그림. CREDITS.md.
(function () {
  const T = { h2: 1.3, b1: 3.4, b2: 6.4, b3: 9.8, b4: 12.6, b5: 16.0, b6: 19.2, b7: 22.4, b8: 25.4, b9: 28.4, b10: 31.8, b11: 35.0, b12: 38.2, q: 41.6, end: 45.4, dur: 49 };
  const A = (f, w, h) => ({ img: `legend/art/${f}.jpg`, w, h });
  const BALL = A("tz-ballplayer", 1471, 2200), BOWL = A("tz-ballgame-bowl", 2051, 2200), RULER = A("tz-relief-ruler", 2178, 2200);
  const WAR = A("tz-warrior-texcoco", 1528, 2000), SEAT = A("tz-seated-deity", 1573, 2000), TLA = A("tz-tlaloc", 1835, 2000);
  const YOKE = A("tz-yoke", 2000, 1272), HACHA = A("tz-hacha-head", 1481, 2000), STORM = A("tz-storm-ibbetson", 2000, 1538);
  const OBJ = "sepia(0.3) contrast(1.35) brightness(0.72)";
  const S = (o, x) => Object.assign({}, o, x);
  const E = {
    room: "tzolkin",
    T,
    eyebrow: "촐킨의 방의 기록",
    caps: [
      [0, T.b1, "공 하나에<br><em class=\"hit\">제국의 운명</em>을<br>걸었다", "hook"],
      [T.b1, T.b2, "아즈텍 제국의 황제<br><em>목테수마</em>"],
      [T.b2, T.b3, "황제의 동맹국 텍스코코의 왕<br><em>네사우알필리</em>는<br>징조를 읽는 왕이었다"],
      [T.b3, T.b4, "어느 날 그가<br><em class=\"red\">불길한 점괘</em>를 들고<br>황제를 찾아왔다"],
      [T.b4, T.b5, "“우리 현자들이 점쳤소<br>머지않아 <em class=\"red\">낯선 자들</em>이<br>이 땅을 다스리게 되오”"],
      [T.b5, T.b6, "황제는 믿고 싶지 않았다<br>그래서 판정을<br><em>신들에게</em> 맡기기로 했다"],
      [T.b6, T.b7, "황제가 말했다<br>“공놀이로 가립시다<br>내가 이기면 <em>거짓</em>이오”"],
      [T.b7, T.b8, "고무공을 허리로 받는 경기<br>첫 판은<br><em class=\"hit\">황제의 승리</em>"],
      [T.b8, T.b9, "둘째 판도 황제<br>예언은<br>거짓이 되는 듯했다"],
      [T.b9, T.b10, "그런데 셋째 판부터<br>공은 <em class=\"red\">텍스코코 쪽</em>으로 갔다<br>경기는 왕의 승리로 끝났다"],
      [T.b10, T.b11, "황제는 그 패배를<br><em class=\"red\">불길한 징조</em>로<br>받아들였다"],
      [T.b11, T.b12, "몇 해 뒤<br>동쪽 바다에<br><em class=\"hit\">낯선 배들</em>이 나타났다"],
      [T.b12, T.q, "스페인 사람들이었다<br>2년 뒤 제국은 무너졌다<br><em class=\"red\">예언대로</em>"],
      [T.q, T.end, "믿기 싫은 예언<br><em>당신이라면</em><br><em>무엇으로 시험할래요?</em>"],
    ],
    h2: { t: T.h2, html: "<br><br><br>500년 전 멕시코에 전해지는 <em>기록</em>에 따르면" },
    shots: [
      S(BALL, { t0: 0, t1: T.b1, a: [0.5, 0.4, 1.5], b: [0.5, 0.35, 1.9], grade: "contrast(1.3) brightness(0.7)" }),
      S(RULER, { t0: T.b1, t1: T.b2, a: [0.6, 0.35, 1.3], b: [0.55, 0.3, 1.6], grade: "contrast(1.15) brightness(0.8)", cut: "whip" }),
      S(WAR, { t0: T.b2, t1: T.b3, a: [0.5, 0.35, 1.2], b: [0.5, 0.25, 1.5], grade: "contrast(1.2) brightness(0.85)", cut: "flash" }),
      S(WAR, { t0: T.b3, t1: T.b4, a: [0.5, 0.2, 2.2], b: [0.5, 0.18, 2.5], grade: "contrast(1.25) brightness(0.7)" }),
      S(TLA, { t0: T.b4, t1: T.b5, a: [0.5, 0.35, 1.3], b: [0.5, 0.3, 1.7], grade: OBJ, cut: "flash" }),
      S(SEAT, { t0: T.b5, t1: T.b6, a: [0.5, 0.35, 1.3], b: [0.5, 0.3, 1.6], grade: OBJ, cut: "whip" }),
      S(HACHA, { t0: T.b6, t1: T.b7, a: [0.5, 0.45, 1.2], b: [0.5, 0.42, 1.5], grade: OBJ, cut: "whip" }),
      S(YOKE, { t0: T.b7, t1: T.b8, a: [0.45, 0.5, 1.5], b: [0.6, 0.5, 1.8], grade: "contrast(1.25) brightness(0.8)", cut: "whip" }),
      S(BALL, { t0: T.b8, t1: T.b9, a: [0.5, 0.55, 1.4], b: [0.5, 0.55, 1.7], grade: "contrast(1.25) brightness(0.85)", cut: "flash" }),
      S(HACHA, { t0: T.b9, t1: T.b10, a: [0.5, 0.4, 1.6], b: [0.5, 0.45, 1.3], grade: "sepia(0.2) contrast(1.35) brightness(0.8)", cut: "flash" }),
      S(TLA, { t0: T.b10, t1: T.b11, a: [0.5, 0.3, 1.8], b: [0.5, 0.3, 2.1], grade: "sepia(0.3) contrast(1.35) brightness(0.6)", cut: "whip" }),
      S(STORM, { t0: T.b11, t1: T.b12, a: [0.4, 0.4, 1.3], b: [0.5, 0.4, 1.6], grade: "contrast(1.2) brightness(0.85)", cut: "flash" }),
      S(BOWL, { t0: T.b12, t1: T.q, a: [0.5, 0.45, 1.2], b: [0.5, 0.4, 1.45], grade: "sepia(0.3) contrast(1.3) brightness(0.6)", cut: "whip" }),
      S(SEAT, { t0: T.q, t1: null, a: [0.5, 0.45, 1.1], b: [0.5, 0.45, 1.25], grade: "brightness(0.42) blur(3px)" }),
    ],
    gold: [[T.b7, T.b9], [T.b11, T.b12]],
    red: [[T.b4, T.b4 + 0.8], [T.b9, T.b9 + 0.8]],
    leaks: [T.b1, T.b7, T.b11],
    white: [0.05, T.b9 + 0.05],
    redHits: [T.b4 + 0.1, T.b12 + 0.1],
    ask: { choices: [], line: "게시물 아래 투표로 골라 주세요" },
    end: { room: "<b>Ⅴ</b> 촐킨의 방", pitch: "아즈텍도 쓴 260일 달력으로<br>당신이 태어난 날을 읽어요", cta: "프로필 링크에서 다섯 번째 문", next: "" },
    sound: {
      key: 74,
      chords: [[0, [38, 45, 50, 53]], [T.b2, [36, 43, 48, 55]], [T.b4, [34, 41, 50, 53]], [T.b6, [38, 45, 50, 57]], [T.b8, [41, 48, 53, 57]], [T.b9, [34, 41, 46, 53]], [T.b11, [36, 43, 48, 51]], [T.q, [38, 45, 52, 57]]],
      tense: [[T.b4, T.b6], [T.b8, T.b10]],
      sfx: [
        ["boom", 0.05, 0.9, 48], ["wind", 0.1, T.b2, 0.5], ["bell", T.b1 + 0.3, 69, 0.06],
        ["tick", T.b3 + 0.3, 8], ["riser", T.b4 - 1.2, T.b4, 0.25], ["boom", T.b4 + 0.1, 1.0, 43],
        ["whoosh", T.b7 + 0.05, 0.5, 0.3], ["boom", T.b7 + 0.1, 0.8, 46], ["arp", T.b7 + 0.3, [62, 65, 69, 74], 0.1, 0.05],
        ["boom", T.b8 + 0.1, 0.8, 46], ["tick", T.b8 + 1.2, 6], ["riser", T.b9 - 1.4, T.b9, 0.3],
        ["shatter", T.b9 + 0.05, 1.2], ["boom", T.b9 + 0.05, 1.3, 40], ["wind", T.b10, T.b11, 0.4],
        ["water", T.b11 + 0.2, 3.0, 0.35], ["whoosh", T.b12 + 0.05, 0.5, 0.3], ["boom", T.b12 + 0.1, 1.2, 38],
        ["bell", T.q + 0.3, 81, 0.05], ["wind", T.q - 0.2, T.end, 0.5],
      ],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = E; else window.EPISODE = E;
})();
