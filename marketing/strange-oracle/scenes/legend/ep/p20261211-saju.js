// 자동 게시 릴스 「당신」 편 ② 갈래형 「2027년, 열두 띠 한 줄」 만신의 방 (2026-12-11). 공용 틀 legend-ep.html?ep=p20261211-saju + legend/episode.js.
// 문구 근거: 제품 공개 문구 products/strange-oracle/data-ny-ddi.js(2027 띠별 운세 theme·years). 자막 폭 때문에 몇 띠는 뜻을 바꾸지 않고 줄임(말띠의 「든든한 짝」은 토끼띠와 겹쳐 같은 파일 advice의 「함께하고 싶은 사람」으로). 건강·돈 예언 없음.
// 그림: 클리블랜드 미술관 CC0 「Mortuary Figures of the Zodiac Signs」(중국 북위, 500년대, 1972.76 · 1972.76.1~12). CREDITS.md.
(function () {
  const T = { h2: 1.1, b1: 2.6, b2: 4.8, q: 31.2, end: 33.6, dur: 36 };
  const A = (f, w, h) => ({ img: `legend/art/${f}.jpg`, w, h });
  const SET = A("saju-zodiac-set", 2000, 868);
  const Z = {
    rat: A("saju-zodiac-rat", 1200, 2000), ox: A("saju-zodiac-ox", 1200, 2000), tiger: A("saju-zodiac-tiger", 1200, 2000),
    rabbit: A("saju-zodiac-rabbit", 1200, 2000), dragon: A("saju-zodiac-dragon", 1200, 2000), snake: A("saju-zodiac-snake", 1200, 2000),
    horse: A("saju-zodiac-horse", 1200, 2000), sheep: A("saju-zodiac-sheep", 1200, 2000), monkey: A("saju-zodiac-monkey", 1200, 2000),
    cock: A("saju-zodiac-cock", 1200, 2000), dog: A("saju-zodiac-dog", 1200, 2000), boar: A("saju-zodiac-boar", 1200, 2000),
  };
  const S = (o, x) => Object.assign({}, o, x);
  // [그림, 띠, 해(두 자리), 한 줄(두 줄로)] — data-ny-ddi.js list.*.theme / years
  const D = [
    ["rat", "쥐띠", "72·84·96·08", "조용히<br>실력을 다지는 해"],
    ["ox", "소띠", "73·85·97·09", "묵은 것을 정리하고<br>새 자리를 만드는 해"],
    ["tiger", "호랑이띠", "62·74·86·98", "뜨거운 기운을 받아<br>앞으로 나아가는 해"],
    ["rabbit", "토끼띠", "63·75·87·99", "든든한 짝을 만나<br>마무리를 잘 짓는 해"],
    ["dragon", "용띠", "64·76·88·00", "내실을 채우고<br>다음 도약을 준비하는 해"],
    ["snake", "뱀띠", "65·77·89·01", "같은 기운이 모여<br>재능이 환히 드러나는 해"],
    ["horse", "말띠", "66·78·90·02", "함께할 사람과 손잡고<br>힘차게 달리는 해"],
    ["sheep", "양띠", "67·79·91·03", "내 띠가 돌아온 해<br>새 판을 짜는 해"],
    ["monkey", "원숭이띠", "68·80·92·04", "재치와 기술로<br>새 길을 여는 해"],
    ["cock", "닭띠", "69·81·93·05", "꼼꼼함이 빛나고<br>결과를 거두는 해"],
    ["dog", "개띠", "70·82·94·06", "엉킨 것을 풀고<br>관계를 새로 다지는 해"],
    ["boar", "돼지띠", "71·83·95·07", "좋은 인연과 함께<br>한 해를 매듭짓는 해"],
  ];
  const STEP = 2.2;
  const t = (i) => +(T.b2 + i * STEP).toFixed(2);
  const caps = [
    [0, T.b1, "이 열두 인형 중<br><em class=\"hit\">하나가 당신</em>입니다", "hook"],
    [T.b1, T.b2, "2027년은 붉은 양의 해<br><em>내 띠</em>는 어떤 한 해?"],
  ];
  const shots = [
    S(SET, { t0: 0, t1: T.b1, a: [0.5, 0.5, 1.0], b: [0.5, 0.45, 1.2], grade: "contrast(1.3) brightness(0.8)" }),
    S(SET, { t0: T.b1, t1: T.b2, a: [0.3, 0.5, 1.05], b: [0.7, 0.5, 1.05], grade: "contrast(1.25) brightness(0.62)", cut: "whip" }),
  ];
  D.forEach(([k, name, yrs, line], i) => {
    caps.push([t(i), i === 11 ? T.q : t(i + 1), `<em>${name}</em> <small>${yrs}년생</small><br>${line}`]);
    shots.push(S(Z[k], { t0: t(i), t1: i === 11 ? T.q : t(i + 1), a: [0.5, 0.42, 1.45], b: [0.5, 0.4, 1.65], grade: "contrast(1.25) brightness(0.8)", cut: i % 2 ? "whip" : "flash" }));
  });
  caps.push([T.q, T.end, "<em>저장해 두고</em><br>친구 띠도 찾아 주세요"]);
  shots.push(S(SET, { t0: T.q, t1: null, a: [0.5, 0.45, 1.15], b: [0.5, 0.45, 1.3], grade: "brightness(0.45) blur(3px)" }));
  const E = {
    room: "saju",
    T,
    eyebrow: "만신의 방 · 2027 띠별 운세",
    caps,
    h2: { t: T.h2, html: "<br><br><br><em>2027 띠별 운세</em><br>1,500년 전 중국의 열두 띠 인형" },
    shots,
    gold: [[T.b2 + 7 * STEP, T.b2 + 8 * STEP]],
    red: [],
    leaks: [T.b1, T.b2 + 6 * STEP],
    white: [0.05],
    redHits: [],
    ask: { choices: [], line: "입춘(2월 4일 무렵) 전에 태어났다면 앞 해의 띠예요" },
    end: { label: "더 깊이 읽는 곳", room: "<b>Ⅰ</b> 만신의 방", pitch: "띠는 큰 그림이에요<br>생년월일로 보는 나만의 2027년", cta: "프로필 링크에서 보기", next: "" },
    sound: {
      key: 74,
      chords: [[0, [38, 45, 50, 57]], [T.b2, [41, 48, 53, 57]], [T.b2 + 4 * STEP, [36, 43, 48, 55]], [T.b2 + 8 * STEP, [38, 45, 50, 54]], [T.q, [43, 50, 55, 59]]],
      tense: [],
      sfx: [
        ["boom", 0.05, 0.9, 45], ["bell", T.b1 + 0.2, 74, 0.06], ["riser", T.b2 - 1.0, T.b2, 0.2],
        ...D.map((_, i) => ["tick", t(i) + 0.05, 1]),
        ["bell", T.b2 + 7 * STEP + 0.1, 81, 0.07], ["arp", T.q + 0.2, [62, 66, 69, 74], 0.1, 0.05], ["wind", T.q - 0.2, T.end, 0.35],
      ],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = E; else window.EPISODE = E;
})();
