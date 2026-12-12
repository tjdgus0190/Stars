// 자동 게시 릴스 「당신」 편 ③ 안내자의 한마디 「베다가 당신에게」 베다의 방 (2026-12-12). 공용 틀 legend-ep.html?ep=p20261212-star + legend/episode.js.
// 문구 근거: 제품 공개 문구 products/strange-oracle/data-stars.js 나크샤트라 key(슈라바나·로히니·우타라 아샤다·아르드라)를 뜻을 바꾸지 않고 줄임.
//   「달은 약 27.3일에 하늘을 한 바퀴, 27칸 = 달의 집」은 같은 파일 머리말, 「태어난 날 달이 머문 집 스물일곱 개」는 data.js TEXT(guide intro.star).
//   태어난 시각을 몰라도 된다는 끝 줄: data.js star.choose(시각 모름 → 그날 정오 위치 또는 후보 고르기).
// 그림: 클리블랜드 미술관 CC0 1932.118 · 1925.1336 · 1964.452 · 1989.334(이번에 추가), 기존 ve-ragini-woman · ve-astrologer-tutinama. CREDITS.md.
(function () {
  const T = { h2: 1.6, b1: 2.8, b2: 5.4, q: 23.4, end: 25.8, dur: 28.5 };
  const A = (f, w, h) => ({ img: `legend/art/${f}.jpg`, w, h });
  const NAYIKA = A("ve-waiting-nayika", 1290, 2000);
  const PEACOCK = A("ve-peacock-night", 1566, 2000);
  const RADHA = A("ve-radha-forest", 2000, 1539);
  const WOMAN = A("ve-ragini-woman", 1268, 2000);
  const KEDARA = A("ve-kedara-night", 1700, 2000);
  const ASTRO = A("ve-astrologer-tutinama", 1252, 2000);
  const S = (o, x) => Object.assign({}, o, x);
  const caps = [
    [0, T.b1, "당신은 모두의 이야기를<br><em class=\"hit\">들어 주는 사람</em>이에요", "hook"],
    [T.b1, T.b2, "정작 당신 이야기는<br>들어 줄 사람을 못 찾았죠"],
    [5.4, 7.4, "혹시 이것도<br><em>당신 얘기</em>인가요?"],
    [7.4, 10.0, "한번 마음 준 걸<br><em>쉽게 바꾸지 않는</em> 사람"],
    [10.0, 12.6, "너무 일찍 철이 들어서<br><em>어리광</em>을 배운 적이 없죠"],
    [12.6, 15.2, "폭풍을 혼자 견뎌 내서<br><em>도와달라는 말</em>이 어렵죠"],
    [15.2, 18.0, "나는 별을 읽는 안내자 베다<br>밤마다 <em>달의 집</em>을 헤아려요"],
    [18.0, 20.8, "당신이 태어난 밤<br>달이 머문 <em>자리</em>가 있어요"],
    [20.8, T.q, "혼자 버텨 온 만큼<br>오늘은 <em>기대도 괜찮아요</em>"],
    [T.q, T.end, "이야기 · 마음 · 철 · 폭풍<br>당신은 <em>어느 쪽</em>인가요?"],
  ];
  const shots = [
    S(NAYIKA, { t0: 0, t1: T.b1, a: [0.5, 0.55, 1.35], b: [0.5, 0.5, 1.55], grade: "contrast(1.2) brightness(0.8)" }),
    S(NAYIKA, { t0: T.b1, t1: 5.4, a: [0.5, 0.36, 1.8], b: [0.5, 0.33, 2.0], grade: "contrast(1.2) brightness(0.62)", cut: "flash" }),
    S(PEACOCK, { t0: 5.4, t1: 7.4, a: [0.75, 0.3, 1.6], b: [0.6, 0.45, 1.35], grade: "contrast(1.25) brightness(0.7)", cut: "whip" }),
    S(RADHA, { t0: 7.4, t1: 10.0, a: [0.2, 0.36, 1.45], b: [0.22, 0.33, 1.6], grade: "contrast(1.2) brightness(0.72)", cut: "whip" }),
    S(WOMAN, { t0: 10.0, t1: 12.6, a: [0.5, 0.5, 1.3], b: [0.5, 0.45, 1.5], grade: "contrast(1.2) brightness(0.72)", cut: "flash" }),
    S(KEDARA, { t0: 12.6, t1: 15.2, a: [0.3, 0.7, 1.5], b: [0.35, 0.6, 1.3], grade: "contrast(1.25) brightness(0.72)", cut: "whip" }),
    S(ASTRO, { t0: 15.2, t1: 18.0, a: [0.4, 0.86, 1.7], b: [0.45, 0.84, 1.95], grade: "contrast(1.2) brightness(0.75)", cut: "flash" }),
    S(PEACOCK, { t0: 18.0, t1: 20.8, a: [0.6, 0.25, 1.9], b: [0.7, 0.22, 2.2], grade: "contrast(1.3) brightness(0.65)", cut: "whip" }),
    S(NAYIKA, { t0: 20.8, t1: T.q, a: [0.5, 0.35, 1.5], b: [0.5, 0.5, 1.3], grade: "contrast(1.15) brightness(0.85)", cut: "flash" }),
    S(NAYIKA, { t0: T.q, t1: null, a: [0.5, 0.45, 1.15], b: [0.5, 0.45, 1.3], grade: "brightness(0.45) blur(3px)" }),
  ];
  const E = {
    room: "star",
    T,
    eyebrow: "베다의 방 · 안내자의 한마디",
    caps,
    h2: { t: T.h2, html: "<br><br><br><em>안내자 베다</em><br>달의 집으로 읽는 당신" },
    shots,
    gold: [[15.2, 18.0], [20.8, T.q]],
    red: [],
    leaks: [T.b1, 15.2],
    white: [0.05],
    redHits: [],
    ask: { choices: [], line: "태어난 시각을 몰라도 찾을 수 있어요" },
    end: { label: "당신의 집을 찾는 곳", room: "<b>Ⅲ</b> 베다의 방", pitch: "생년월일로 찾는<br>스물일곱 달의 집 중 당신의 집", cta: "프로필 링크에서 보기", next: "" },
    sound: {
      key: 69,
      chords: [[0, [45, 52, 57, 60]], [5.4, [41, 48, 53, 57]], [10.0, [43, 50, 55, 59]], [15.2, [45, 52, 57, 61]], [20.8, [41, 48, 53, 60]], [T.q, [43, 50, 55, 62]]],
      tense: [],
      sfx: [
        ["boom", 0.05, 0.8, 45], ["bell", T.b1 + 0.2, 69, 0.06], ["tick", 5.45, 1], ["tick", 7.45, 1], ["tick", 10.05, 1], ["tick", 12.65, 1],
        ["riser", 14.2, 15.2, 0.18], ["bell", 15.3, 76, 0.07], ["bell", 18.1, 81, 0.05],
        ["arp", T.q + 0.2, [57, 61, 64, 69], 0.1, 0.05], ["wind", T.q - 0.2, T.end, 0.35],
      ],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = E; else window.EPISODE = E;
})();
