// 자동 게시 릴스 「진주 한 알」 베다의 방 (2026-12-07). 공용 틀 legend-ep.html?ep=p20261207-star + legend/episode.js. 소리는 render/sound-legend.js가 이 파일을 읽는다.
// 근거(전설): 바스카라 2세의 『릴라바티』 — 페르시아어 번역(파이지, 1587)에 전한다는 이야기. 딸의 별자리에 「혼인하지 못한다」는 점괘, 물시계 잔으로 길한 시각을 재다가
//   딸의 옷에서 떨어진 진주가 잔 구멍을 막아 시각을 놓침, 아버지가 딸의 이름을 책에 붙임. 사실 여부는 근거 없음(MacTutor·Britannica) → 「전설에 따르면」. 줄거리는 autopost/out/p20261207-star/story.md.
// 그림: 클리블랜드 미술관 CC0 6점(ve-*) + 기존 베다 그림. CREDITS.md.
(function () {
  const T = { h2: 1.3, b1: 3.4, b2: 6.5, b3: 9.6, b4: 12.7, b5: 15.6, b6: 19.0, b7: 22.4, b8: 25.6, b9: 28.8, b10: 32.4, b11: 35.6, b12: 38.8, b13: 42.0, q: 45.4, end: 49.2, dur: 53 };
  const A = (f, w, h) => ({ img: `legend/art/${f}.jpg`, w, h });
  const ASTRO = A("ve-astrologer-tutinama", 1252, 2000), WED = A("ve-wedding-rukmavati", 2000, 1528);
  const WELL = A("ve-water-well", 2000, 1422), LADY = A("ve-ragini-woman", 1268, 2000), PREP = A("ve-wedding-prep", 1298, 2000);
  const S = (o, x) => Object.assign({}, o, x);
  const E = {
    room: "star",
    T,
    eyebrow: "베다의 방의 전설",
    caps: [
      [0, T.b1, "진주 한 알이<br><em class=\"hit\">혼례</em>를 막았다", "hook"],
      [T.b1, T.b2, "인도의 천문학자<br><em>바스카라</em>"],
      [T.b2, T.b3, "별로 운명도 읽던 그에게는<br>딸 <em>릴라바티</em>가 있었다"],
      [T.b3, T.b4, "그런데 딸의 별을 읽은 날<br>그는 <em class=\"red\">불길한 점괘</em>를 보았다"],
      [T.b4, T.b5, "“이 아이는<br><em class=\"red\">혼인하지 못한다</em>”"],
      [T.b5, T.b6, "그래서 아버지는<br><em>단 하나의 길한 시각</em>을 찾았다<br>그 순간 혼례를 올리면 된다"],
      [T.b6, T.b7, "그 시각을 잴 <em>물시계</em><br>바닥에 구멍을 뚫은 잔을<br>물 위에 띄웠다"],
      [T.b7, T.b8, "물이 차서 잔이 가라앉는 순간<br>그때가<br><em>혼례의 시각</em>"],
      [T.b8, T.b9, "혼례 옷을 입은 딸은<br>궁금해서<br>그 잔을 들여다보았다"],
      [T.b9, T.b10, "그때 옷에서<br><em class=\"hit\">진주 한 알</em>이<br>잔 속으로 떨어졌다"],
      [T.b10, T.b11, "진주는 구멍을 막았다<br>잔은 <em class=\"red\">가라앉지 않았다</em><br>아무도 그걸 몰랐다"],
      [T.b11, T.b12, "알아차렸을 때 길한 시각은<br><em class=\"red\">이미 지나 있었다</em><br>결국 점괘대로였다"],
      [T.b12, T.b13, "아버지는 딸을 달래며<br>“네 이름이 영원히 남는<br>책을 쓰겠다”"],
      [T.b13, T.q, "그가 쓴 수학책<br>『<em>릴라바티</em>』<br>800년 넘게 이 이름이다"],
      [T.q, T.end, "진주 한 알에 놓친 시각<br><em>당신이라면</em><br><em>그래도 별을 믿을래요?</em>"],
    ],
    h2: { t: T.h2, html: "<br><br><br>900년 전 인도에 전해지는 <em>전설</em>에 따르면" },
    shots: [
      S(PREP, { t0: 0, t1: T.b1, a: [0.5, 0.3, 1.6], b: [0.5, 0.25, 2.0], grade: "contrast(1.25) brightness(0.72)" }),
      S(ASTRO, { t0: T.b1, t1: T.b2, a: [0.5, 0.82, 1.6], b: [0.55, 0.82, 1.9], grade: "contrast(1.15) brightness(0.8)", cut: "whip" }),
      S(LADY, { t0: T.b2, t1: T.b3, a: [0.5, 0.65, 1.3], b: [0.5, 0.62, 1.6], grade: "contrast(1.15) brightness(0.82)", cut: "flash" }),
      S(ASTRO, { t0: T.b3, t1: T.b4, a: [0.75, 0.83, 1.8], b: [0.7, 0.83, 2.2], grade: "sepia(0.25) contrast(1.25) brightness(0.7)", cut: "whip" }),
      S(ASTRO, { t0: T.b4, t1: T.b5, a: [0.4, 0.85, 2.4], b: [0.4, 0.85, 2.8], grade: "sepia(0.3) contrast(1.3) brightness(0.6)", cut: "flash" }),
      S(WED, { t0: T.b5, t1: T.b6, a: [0.3, 0.3, 1.3], b: [0.35, 0.3, 1.6], grade: "contrast(1.15) brightness(0.8)", cut: "whip" }),
      S(WELL, { t0: T.b6, t1: T.b7, a: [0.45, 0.6, 1.3], b: [0.45, 0.65, 1.7], grade: "contrast(1.15) brightness(0.8)", cut: "whip" }),
      S(WELL, { t0: T.b7, t1: T.b8, a: [0.45, 0.66, 2.0], b: [0.45, 0.68, 2.5], grade: "contrast(1.2) brightness(0.75)" }),
      S(LADY, { t0: T.b8, t1: T.b9, a: [0.55, 0.55, 1.6], b: [0.55, 0.55, 2.0], grade: "contrast(1.2) brightness(0.8)", cut: "flash" }),
      S(PREP, { t0: T.b9, t1: T.b10, a: [0.5, 0.6, 1.4], b: [0.5, 0.62, 2.2], grade: "contrast(1.35) brightness(0.8)", cut: "flash" }),
      S(WELL, { t0: T.b10, t1: T.b11, a: [0.45, 0.66, 2.6], b: [0.45, 0.66, 2.9], grade: "sepia(0.3) contrast(1.3) brightness(0.62)", cut: "whip" }),
      S(WED, { t0: T.b11, t1: T.b12, a: [0.7, 0.25, 1.4], b: [0.7, 0.25, 1.7], grade: "sepia(0.3) contrast(1.3) brightness(0.6)", cut: "flash" }),
      S(LADY, { t0: T.b12, t1: T.b13, a: [0.5, 0.45, 1.2], b: [0.5, 0.45, 1.4], grade: "sepia(0.25) contrast(1.2) brightness(0.65)", cut: "whip" }),
      S(ASTRO, { t0: T.b13, t1: T.q, a: [0.5, 0.25, 1.2], b: [0.5, 0.3, 1.5], grade: "sepia(0.2) contrast(1.15) brightness(0.75)", cut: "flash" }),
      S(WELL, { t0: T.q, t1: null, a: [0.5, 0.5, 1.1], b: [0.5, 0.5, 1.25], grade: "brightness(0.42) blur(3px)" }),
    ],
    gold: [[T.b5, T.b7], [T.b13, T.q]],
    red: [[T.b4, T.b4 + 0.8], [T.b10, T.b10 + 0.8]],
    leaks: [T.b1, T.b6, T.b13],
    white: [0.05, T.b9 + 0.05],
    redHits: [T.b4 + 0.1, T.b11 + 0.1],
    ask: { choices: [], line: "게시물 아래 투표로 골라 주세요" },
    end: { room: "<b>Ⅲ</b> 베다의 방", pitch: "태어난 밤 달이 머문 집으로<br>마음의 결을 읽어요", cta: "프로필 링크에서 세 번째 문", next: "" },
    sound: {
      key: 74,
      chords: [[0, [38, 45, 50, 53]], [T.b2, [41, 48, 53, 57]], [T.b3, [34, 41, 50, 53]], [T.b5, [36, 43, 48, 55]], [T.b8, [38, 45, 50, 57]], [T.b9, [34, 41, 46, 53]], [T.b11, [36, 43, 48, 51]], [T.b13, [41, 48, 53, 57]], [T.q, [38, 45, 52, 57]]],
      tense: [[T.b3, T.b5], [T.b8, T.b12]],
      sfx: [
        ["boom", 0.05, 0.9, 48], ["wind", 0.1, T.b2, 0.5], ["bell", T.b1 + 0.3, 69, 0.06],
        ["riser", T.b4 - 1.2, T.b4, 0.25], ["boom", T.b4 + 0.1, 1.0, 43],
        ["water", T.b6 + 0.2, 3.0, 0.35], ["tick", T.b7 + 0.3, 8],
        ["riser", T.b9 - 1.4, T.b9, 0.3], ["bell", T.b9 + 0.05, 81, 0.08], ["boom", T.b9 + 0.1, 1.3, 40],
        ["tick", T.b10 + 0.3, 6], ["boom", T.b11 + 0.1, 1.2, 38], ["wind", T.b11, T.b13, 0.4],
        ["arp", T.b13 + 0.3, [62, 65, 69, 74], 0.1, 0.05], ["bell", T.q + 0.3, 81, 0.05], ["wind", T.q - 0.2, T.end, 0.5],
      ],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = E; else window.EPISODE = E;
})();
