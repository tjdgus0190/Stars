// 자동 게시 릴스 「왕을 쫓아낸 말뚝」 룬의 방 (2026-12-09). 공용 틀 legend-ep.html?ep=p20261209-rune + legend/episode.js. 소리는 render/sound-legend.js가 이 파일을 읽는다.
// 근거(사가): 『에길 사가』 57장(저주 장대·말 머리·땅의 정령·룬), 59장 무렵(하콘이 돌아오자 에이리크와 군힐드가 노르웨이를 떠남). 줄거리는 autopost/out/p20261209-rune/story.md.
// 그림: 클리블랜드 미술관 CC0 「Horse Head」(1985.178, 새로) + 기존 룬·바다 그림. CREDITS.md.
(function () {
  const T = { h2: 1.3, b1: 3.2, b2: 6.2, b3: 9.4, b4: 12.6, b5: 15.6, b6: 18.8, b7: 22.0, b8: 25.4, b9: 28.8, b10: 32.0, b11: 35.2, b12: 38.4, q: 41.8, end: 45.6, dur: 49.5 };
  const A = (f, w, h) => ({ img: `legend/art/${f}.jpg`, w, h });
  const HORSE = A("rune-horse-head", 1848, 2000), FJORD = A("rune-fjord-dahl", 2200, 1594), QUEEN = A("rune-head-redon", 1562, 2200);
  const FEAST = A("rune-feast-muller", 2200, 1970), SPIRIT = A("rune-spirits-rosa", 2200, 2173), WITCH = A("rune-witch-rosa", 2200, 2189);
  const FLEET = A("fleet-lorrain", 2200, 1528), STORM = A("tz-storm-ibbetson", 2000, 1538), SWORD = A("rune-sword", 834, 2200);
  const S = (o, x) => Object.assign({}, o, x);
  const E = {
    room: "rune",
    T,
    eyebrow: "룬의 방의 기록",
    caps: [
      [0, T.b1, "말 머리를<br><em class=\"hit\">왕의 땅</em>으로 돌렸다", "hook"],
      [T.b1, T.b2, "아이슬란드의 시인<br><em>에길</em>"],
      [T.b2, T.b3, "유산 다툼 끝에 그는<br>노르웨이 왕 <em>에이리크</em>와<br>왕비 <em>군힐드</em>의 <em class=\"red\">원수</em>가 되었다"],
      [T.b3, T.b4, "왕은 그를 무법자로 선포했다<br>노르웨이 어디에도<br><em class=\"red\">발붙일 수 없게</em>"],
      [T.b4, T.b5, "아이슬란드로 돌아가기 전<br>에길은 노르웨이 해안의<br>한 섬에 내렸다"],
      [T.b5, T.b6, "바위 위로 올라가<br>긴 장대 끝에<br><em class=\"hit\">말 머리</em>를 꽂았다"],
      [T.b6, T.b7, "말 머리를<br>왕의 땅 쪽으로 돌려 세우고<br>외쳤다"],
      [T.b7, T.b8, "“여기 <em class=\"red\">저주의 장대</em>를 세운다<br>이 저주를<br>왕과 왕비에게 돌린다”"],
      [T.b8, T.b9, "“이 땅의 정령들아<br>모두 <em class=\"red\">머물 곳 없이 헤매라</em><br>왕과 왕비를 몰아낼 때까지”"],
      [T.b9, T.b10, "그는 장대에<br>저주의 말을 모두<br><em>룬 문자</em>로 새겼다"],
      [T.b10, T.b11, "그리고 장대를 바위에<br>세워 둔 채<br>바다로 떠났다"],
      [T.b11, T.b12, "몇 해 뒤<br>왕의 동생 <em>하콘</em>이<br>나라로 돌아오자"],
      [T.b12, T.q, "왕과 왕비는<br><em class=\"red\">노르웨이에서 밀려났다</em><br>저주의 말 그대로"],
      [T.q, T.end, "원수에게 남길 저주 한 줄<br><em>당신이라면</em><br><em>룬으로 새길래요?</em>"],
    ],
    h2: { t: T.h2, html: "<br><br><br>1,000년 전 아이슬란드 <em>사가</em>에 따르면" },
    shots: [
      S(HORSE, { t0: 0, t1: T.b1, a: [0.6, 0.38, 1.9], b: [0.62, 0.36, 2.3], grade: "sepia(0.35) contrast(1.4) brightness(0.62)" }),
      S(FJORD, { t0: T.b1, t1: T.b2, a: [0.3, 0.5, 1.3], b: [0.35, 0.5, 1.6], grade: "contrast(1.2) brightness(0.75)", cut: "whip" }),
      S(QUEEN, { t0: T.b2, t1: T.b3, a: [0.5, 0.35, 1.2], b: [0.5, 0.3, 1.5], grade: "contrast(1.2) brightness(0.75)", cut: "flash" }),
      S(FEAST, { t0: T.b3, t1: T.b4, a: [0.5, 0.4, 1.3], b: [0.5, 0.4, 1.6], grade: "sepia(0.3) contrast(1.3) brightness(0.65)", cut: "whip" }),
      S(FJORD, { t0: T.b4, t1: T.b5, a: [0.6, 0.65, 1.5], b: [0.55, 0.65, 1.8], grade: "contrast(1.25) brightness(0.65)", cut: "whip" }),
      S(HORSE, { t0: T.b5, t1: T.b6, a: [0.5, 0.5, 1.1], b: [0.55, 0.42, 1.6], grade: "sepia(0.3) contrast(1.35) brightness(0.7)", cut: "flash" }),
      S(HORSE, { t0: T.b6, t1: T.b7, a: [0.65, 0.4, 2.4], b: [0.68, 0.4, 2.8], grade: "sepia(0.4) contrast(1.45) brightness(0.55)" }),
      S(WITCH, { t0: T.b7, t1: T.b8, a: [0.5, 0.45, 1.4], b: [0.5, 0.45, 1.8], grade: "contrast(1.3) brightness(0.8)", cut: "flash" }),
      S(SPIRIT, { t0: T.b8, t1: T.b9, a: [0.4, 0.4, 1.4], b: [0.35, 0.35, 1.8], grade: "contrast(1.3) brightness(0.85)", cut: "whip" }),
      S(HORSE, { t0: T.b9, t1: T.b10, a: [0.4, 0.72, 2.0], b: [0.42, 0.7, 2.4], grade: "sepia(0.45) contrast(1.4) brightness(0.6)", cut: "flash" }),
      S(STORM, { t0: T.b10, t1: T.b11, a: [0.4, 0.4, 1.3], b: [0.5, 0.4, 1.6], grade: "contrast(1.2) brightness(0.8)", cut: "whip" }),
      S(SWORD, { t0: T.b11, t1: T.b12, a: [0.5, 0.3, 1.2], b: [0.5, 0.35, 1.5], grade: "sepia(0.2) contrast(1.25) brightness(0.75)", cut: "flash" }),
      S(FLEET, { t0: T.b12, t1: T.q, a: [0.5, 0.45, 1.2], b: [0.55, 0.45, 1.45], grade: "sepia(0.3) contrast(1.25) brightness(0.62)", cut: "whip" }),
      S(HORSE, { t0: T.q, t1: null, a: [0.5, 0.45, 1.1], b: [0.5, 0.45, 1.25], grade: "brightness(0.42) blur(3px)" }),
    ],
    gold: [[T.b9, T.b10], [T.b11, T.b12]],
    red: [[T.b7, T.b7 + 0.8], [T.b12, T.b12 + 0.8]],
    leaks: [T.b1, T.b5, T.b11],
    white: [0.05, T.b7 + 0.05],
    redHits: [T.b7 + 0.1, T.b12 + 0.1],
    ask: { choices: [], line: "게시물 아래 투표로 골라 주세요" },
    end: { room: "<b>Ⅵ</b> 룬의 방", pitch: "돌 세 개를 뽑으면<br>지나온 길·지금·다가올 것을 읽어요", cta: "프로필 링크에서 여섯 번째 문", next: "" },
    sound: {
      key: 74,
      chords: [[0, [38, 45, 50, 53]], [T.b2, [34, 41, 50, 53]], [T.b4, [36, 43, 48, 55]], [T.b5, [38, 45, 50, 57]], [T.b7, [34, 41, 46, 53]], [T.b9, [36, 43, 48, 51]], [T.b11, [41, 48, 53, 57]], [T.b12, [34, 41, 50, 53]], [T.q, [38, 45, 52, 57]]],
      tense: [[T.b5, T.b7], [T.b7, T.b9]],
      sfx: [
        ["boom", 0.05, 0.9, 48], ["wind", 0.1, T.b2, 0.5], ["bell", T.b1 + 0.3, 69, 0.06],
        ["riser", T.b3 - 1.2, T.b3, 0.25], ["boom", T.b3 + 0.1, 1.0, 43], ["water", T.b4 + 0.2, 3.0, 0.3],
        ["wind", T.b5, T.b7, 0.45], ["riser", T.b7 - 1.4, T.b7, 0.3], ["shatter", T.b7 + 0.05, 1.0], ["boom", T.b7 + 0.05, 1.3, 40],
        ["boom", T.b8 + 0.1, 1.0, 42], ["tick", T.b9 + 0.3, 8], ["water", T.b10 + 0.2, 3.0, 0.35],
        ["arp", T.b11 + 0.3, [62, 65, 69, 74], 0.1, 0.05], ["boom", T.b12 + 0.1, 1.2, 38], ["bell", T.q + 0.3, 81, 0.05], ["wind", T.q - 0.2, T.end, 0.5],
      ],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = E; else window.EPISODE = E;
})();
