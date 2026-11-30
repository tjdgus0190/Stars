// 자동 게시 릴스 「절벽 위의 점성가」 데칸의 방 (2026-11-30). 공용 틀 legend-ep.html?ep=p20261130-decan + legend/episode.js. 소리는 render/sound-legend.js가 이 파일을 읽는다.
// 근거(기록): 타키투스 『연대기』 6.21 — 로도스에 물러나 살던 티베리우스가 절벽 위 집에서 점성가를 시험함(글 모르는 힘센 해방노예 하나만 앎,
//   엉터리라 의심되면 돌아가는 길에 바다로), 트라실로스가 제국을 예언, 「네 운명은? 올해와 오늘은?」 → 별의 자리·거리를 재다 머뭇거리고 두려워하다
//   「애매하고 거의 마지막인 고비가 닥쳐 있다」고 외침 → 티베리우스가 끌어안고 위험을 내다봤으니 안전하다며 가장 가까운 벗으로 둠.
//   떨어지는 장면은 묘사하지 않는다 — 「돌아오지 못했다」 수준.
// 그림: 클리블랜드 미술관 CC0(율리우스-클라우디우스 시대 황제 카메오, 하젤타인·브누빌 「카프리」, 티에폴로 「젊은 병사와 점성가」) + 기존 데칸 천장·로랭. CREDITS.md.
(function () {
  const T = { h2: 1.3, b1: 3.6, b2: 7.0, b3: 10.4, b4: 13.8, b5: 17.2, b6: 19.8, b7: 23.2, b8: 27.4, b9: 30.4, b10: 34.0, b11: 35.4, b12: 39.6, b13: 43.2, q: 46.4, end: 50.0, dur: 54 };
  const A = (f, w, h) => ({ img: `legend/art/${f}.jpg`, w, h });
  const CAMEO = A("decan-cameo-julioclaudian", 1790, 2200), CLIFF = A("decan-capri-haseltine", 2200, 1374), PATH = A("decan-capri-benouville", 2200, 1372);
  const ASTRO = A("decan-astrologer-tiepolo", 2000, 1952), CEIL = A("decan-ceiling", 1174, 1540), SEA = A("fleet-lorrain", 2200, 1528);
  const ENG = "sepia(0.55) contrast(1.3) brightness(0.92)", ETCH = "sepia(0.6) contrast(1.45) brightness(0.95)";
  const S = (o, x) => Object.assign({}, o, x);
  const E = {
    room: "decan",
    T,
    eyebrow: "데칸의 방의 전설",
    caps: [
      [0, T.b1, "당신이 점성가라면<br><em class=\"hit\">이 질문</em>에<br>뭐라고 답할래요?", "hook"],
      [T.b1, T.b2, "기록에 따르면 2천 년 전<br>로도스섬에 물러나 살던<br><em>훗날의 로마 황제</em> 티베리우스"],
      [T.b2, T.b3, "그는 별점에 빠져<br>별을 읽는 사람들을<br><em>바닷가 절벽 위 집</em>으로 불렀다"],
      [T.b3, T.b4, "가는 길은 낭떠러지<br>길을 아는 건<br><em>힘센 하인 하나뿐</em>"],
      [T.b4, T.b5, "가짜를 가려내는 시험<br>엉터리로 보이면 돌아가는 길<br>하인이 <em class=\"red\">바다로</em>"],
      [T.b5, T.b6, "엉터리로 보인 점성가는<br><em class=\"red hit\">돌아오지 못했다</em>"],
      [T.b6, T.b7, "그런데 점성가 트라실로스는<br>이렇게 읽었다 “당신은<br><em>언젠가 제국을 다스립니다</em>”"],
      [T.b7, T.b8, "그러자 티베리우스가 물었다<br>“그럼 <em class=\"hit\">네 운명은?</em><br>오늘 너는 어떻게 되지?”"],
      [T.b8, T.b9, "점성가는 별의 자리와<br>거리를 재기 시작했다"],
      [T.b9, T.b10, "손이 멈췄다<br><em>잴수록</em><br>얼굴이 질려 갔다"],
      [T.b10, T.b11, "……"],
      [T.b11, T.b12, "“지금 이 자리에서 제게<br><em class=\"red hit\">마지막일지 모를 고비</em>가<br>닥쳤습니다”"],
      [T.b12, T.b13, "티베리우스는 그를 안았다<br>“네 위험까지 내다봤으니<br><em>진짜다. 이제 안전하다</em>”"],
      [T.b13, T.q, "그날부터 트라실로스는<br><em>그의 가장 가까운 벗</em>이<br>되었다"],
      [T.q, T.end, "“오늘 넌 어떻게 되지?”<br>그 절벽 위라면<br><em>당신은 뭐라 답할래요?</em>"],
    ],
    h2: { t: T.h2, html: "<br><br><br>틀리면 <em class=\"red\">돌아갈 수 없다</em>" },
    shots: [
      S(CLIFF, { t0: 0, t1: T.b1, a: [0.55, 0.45, 1.25], b: [0.5, 0.5, 1.6], grade: "contrast(1.25) brightness(0.7) saturate(0.9)" }),
      S(CAMEO, { t0: T.b1, t1: T.b2, a: [0.45, 0.4, 1.05], b: [0.5, 0.35, 1.3], grade: "contrast(1.2) brightness(0.9)", cut: "whip" }),
      S(CLIFF, { t0: T.b2, t1: T.b3, a: [0.3, 0.5, 1.05], b: [0.6, 0.45, 1.25], grade: "contrast(1.15) brightness(0.85)", cut: "flash" }),
      S(PATH, { t0: T.b3, t1: T.b4, a: [0.85, 0.6, 1.4], b: [0.7, 0.55, 1.7], grade: "contrast(1.2) brightness(0.8)", cut: "whip" }),
      S(PATH, { t0: T.b4, t1: T.b5, a: [0.3, 0.4, 1.3], b: [0.25, 0.45, 1.6], grade: "contrast(1.25) brightness(0.95) saturate(0.85)" }),
      S(SEA, { t0: T.b5, t1: T.b6, a: [0.5, 0.6, 1.3], b: [0.5, 0.7, 1.5], grade: "brightness(0.75) contrast(1.3) saturate(0.6)", cut: "flash" }),
      S(ASTRO, { t0: T.b6, t1: T.b7, a: [0.48, 0.5, 1.5], b: [0.5, 0.45, 1.8], grade: ETCH, cut: "whip" }),
      S(CAMEO, { t0: T.b7, t1: T.b8, a: [0.5, 0.35, 1.5], b: [0.55, 0.3, 1.9], grade: "contrast(1.3) brightness(0.8)", cut: "flash" }),
      S(CEIL, { t0: T.b8, t1: T.b9, a: [0.5, 0.3, 1.2], b: [0.5, 0.6, 1.4], grade: ENG, cut: "whip" }),
      S(ASTRO, { t0: T.b9, t1: T.b10, a: [0.52, 0.42, 2.0], b: [0.52, 0.4, 2.4], grade: ETCH + " brightness(0.8)" }),
      S(CEIL, { t0: T.b10, t1: T.b11, a: [0.5, 0.5, 1.6], b: [0.5, 0.5, 1.8], grade: ENG + " brightness(0.35) blur(3px)" }),
      S(CLIFF, { t0: T.b11, t1: T.b12, a: [0.5, 0.45, 1.4], b: [0.5, 0.4, 1.15], grade: "contrast(1.35) brightness(0.6) saturate(0.7)", cut: "flash" }),
      S(CAMEO, { t0: T.b12, t1: T.b13, a: [0.45, 0.45, 1.1], b: [0.45, 0.45, 1.3], grade: "sepia(0.25) contrast(1.15) brightness(1.0)", cut: "whip" }),
      S(PATH, { t0: T.b13, t1: T.q, a: [0.5, 0.5, 1.05], b: [0.6, 0.45, 1.25], grade: "contrast(1.1) brightness(0.9)", cut: "whip" }),
      S(CLIFF, { t0: T.q, t1: null, a: [0.5, 0.5, 1.1], b: [0.5, 0.5, 1.25], grade: "brightness(0.45) blur(3px)" }),
    ],
    gold: [[T.b6, T.b7], [T.b12, T.b13]],
    red: [[T.b5, T.b6], [T.b11, T.b11 + 0.8]],
    leaks: [T.b1, T.b6, T.b12],
    white: [0.05, T.b11 + 0.05],
    redHits: [T.b5 + 0.1, T.b11 + 0.1],
    ask: { choices: [], line: "게시물 아래 투표로 골라 주세요" },
    end: { room: "<b>Ⅳ</b> 데칸의 방", pitch: "태어난 순간 떠 있던 별자리로<br>당신의 별을 읽어요", cta: "프로필 링크에서 네 번째 문", next: "" },
    sound: {
      key: 74,
      chords: [[0, [38, 45, 50, 53]], [T.b2, [36, 43, 50, 55]], [T.b4, [34, 41, 50, 53]], [T.b6, [38, 45, 50, 57]], [T.b8, [36, 43, 48, 55]], [T.b11, [34, 41, 46, 53]], [T.b12, [38, 45, 50, 54]], [T.q, [38, 45, 52, 57]]],
      tense: [[T.b4, T.b6], [T.b8, T.b11 + 1]],
      sfx: [
        ["boom", 0.05, 0.9, 50], ["wind", 0.1, T.b2, 0.5], ["bell", T.b1 + 0.3, 69, 0.06],
        ["water", T.b2 + 0.2, 3.0, 0.3], ["whoosh", T.b3 + 0.1, 0.5, 0.25], ["tick", T.b4 + 0.3, 8],
        ["boom", T.b5 + 0.1, 1.1, 42], ["water", T.b5 + 0.3, 2.2, 0.35],
        ["arp", T.b6 + 0.3, [62, 66, 69, 74], 0.1, 0.05], ["whoosh", T.b7 + 0.05, 0.5, 0.25], ["bell", T.b7 + 0.4, 81, 0.07],
        ["tick", T.b8 + 0.2, 12], ["riser", T.b9, T.b11 + 0.1, 0.3], ["wind", T.b10, T.b11, 0.4],
        ["shatter", T.b11 + 0.1, 1.4], ["boom", T.b11 + 0.1, 1.3, 40],
        ["arp", T.b12 + 0.2, [62, 66, 69, 74, 78], 0.1, 0.05], ["bell", T.b13 + 0.3, 86, 0.05], ["wind", T.q - 0.2, T.end, 0.5],
      ],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = E; else window.EPISODE = E;
})();
