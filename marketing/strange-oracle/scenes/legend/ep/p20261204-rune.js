// 자동 게시 릴스 「심장으로 차린 밥상」 룬의 방 (2026-12-04). 공용 틀 legend-ep.html?ep=p20261204-rune + legend/episode.js. 소리는 render/sound-legend.js가 이 파일을 읽는다.
// 근거(사가): 『붉은 에이리크의 사가』(Eiríks saga rauða) 4장 — 그린란드의 기근, 농부 토르켈이 떠돌이 예언녀(작은 볼바) 토르비요르그를 겨울 잔치에 부름,
//   염소젖 죽과 그곳 모든 짐승의 심장 요리, 흰 고양이 가죽 장갑, 높은 자리, 정령을 부르는 노래(바르드로쿠르)를 아는 여자가 없음 → 그리스도인 구드리드가 양어머니에게 배워 앎·처음엔 거절
//   → 토르켈의 설득, 여자들이 둥글게 둘러섬, 고운 노래 → 정령들이 돌아왔다·굶주림은 봄과 함께 끝난다·구드리드에게서 크고 빛나는 집안 → 예언 가운데 틀린 것이 거의 없었다.
//   줄거리는 autopost/out/p20261204-rune/story.md. 원문은 웹 검색 요약으로 확인(원문 사이트 접속 불가).
// 그림: 클리블랜드 미술관 CC0(살바토르 로사 「Scenes of Witchcraft: Evening」「Morning」, 모네 「The Red Kerchief」, 해섬 「Sweeping Snow」, 르동 「Symbolic Head」, 파테르 「Spring」, 달 「Feige Waterfall」) + 기존 룬 그림. CREDITS.md.
(function () {
  const T = { h2: 1.3, b1: 3.4, b2: 6.4, b3: 9.4, b4: 12.4, b5: 15.4, b6: 18.4, b7: 21.4, b8: 24.4, b9: 27.4, b10: 30.2, b11: 33.2, b12: 36.4, b13: 39.6, b14: 42.6, b15: 45.8, q: 48.8, end: 52.4, dur: 55 };
  const A = (f, w, h) => ({ img: `legend/art/${f}.jpg`, w, h });
  const WITCH = A("rune-witch-rosa", 2200, 2189), SPIRIT = A("rune-spirits-rosa", 2200, 2173), KER = A("rune-kerchief-monet", 1768, 2200), SNOW = A("rune-snow-hassam", 1165, 1500);
  const HEAD = A("rune-head-redon", 1562, 2200), SPRING = A("rune-spring-pater", 1647, 2200), FJORD = A("rune-fjord-dahl", 2200, 1594), FEAST = A("rune-feast-muller", 2200, 1970), BRACT = A("rune-bracteate", 951, 1023);
  const OBJ = "sepia(0.35) contrast(1.3) brightness(0.75)", COLD = "sepia(0.15) contrast(1.2) brightness(0.7) saturate(0.7)";
  const S = (o, x) => Object.assign({}, o, x);
  const E = {
    room: "rune",
    T,
    eyebrow: "룬의 방의 전설",
    caps: [
      [0, T.b1, "예언녀의 밥상에 오른 건<br>마을 짐승들의<br><em class=\"red\">심장</em>이었다", "hook"],
      [T.b1, T.b2, "천 년 전 바이킹이 건너간<br>그린란드에<br><em>굶주린 겨울</em>이 왔다"],
      [T.b2, T.b3, "마을 가장 큰 농장 주인<br><em>토르켈</em>은 굶주림이<br>언제 끝날지 알고 싶었다"],
      [T.b3, T.b4, "그래서 앞날을 보는<br>예언녀 <em>토르비요르그</em>를<br>잔치에 모셨다"],
      [T.b4, T.b5, "흰 고양이 가죽 장갑을 낀<br>그녀를 위해<br>특별한 밥상이 차려졌다"],
      [T.b5, T.b6, "염소젖 죽과 함께<br>그곳 짐승마다 하나씩<br><em class=\"hit\">심장</em>을 익혀 올렸다"],
      [T.b6, T.b7, "이튿날 밤 그녀가<br>의식의 높은 자리에 올랐다<br>노래로 <em>정령</em>을 부를 차례"],
      [T.b7, T.b8, "그런데—<br>그 노래를 아는 여자가<br><em class=\"red\">아무도 없었다</em>"],
      [T.b8, T.b9, "딱 한 사람<br>손님으로 와 있던<br>젊은 여인 <em>구드리드</em>"],
      [T.b9, T.b10, "“저는 기독교인이에요<br>그런 노래는<br><em class=\"red\">부르지 않겠어요</em>”"],
      [T.b10, T.b11, "마을을 살리는 일이라며<br>토르켈이 매달리자<br>그녀는 끝내 노래를 시작했다"],
      [T.b11, T.b12, "여자들이 둥글게 선 가운데<br>누구도 들어 본 적 없는<br><em>구드리드의 고운 목소리</em>"],
      [T.b12, T.b13, "예언녀가 말했다<br>“그 노래에 끌려<br><em class=\"hit\">정령들이 모여들었다</em>”"],
      [T.b13, T.b14, "“이 굶주림은<br><em>봄과 함께</em> 끝난다”<br>그리고 구드리드를 보며—"],
      [T.b14, T.b15, "“너에게서<br><em class=\"hit\">크고 빛나는 집안</em>이<br>이어지리라”"],
      [T.b15, T.q, "사가는 적는다<br>그녀의 예언 가운데<br>틀린 것은 <em>거의 없었다</em>고"],
      [T.q, T.end, "믿지 않는 노래로<br>마을을 살릴 수 있다면<br><em>당신은 부를래요?</em>"],
    ],
    h2: { t: T.h2, html: "<br><br><br>바이킹의 옛 이야기 <em>사가</em>에 따르면" },
    shots: [
      S(WITCH, { t0: 0, t1: T.b1, a: [0.5, 0.72, 2.3], b: [0.55, 0.72, 2.7], grade: "contrast(1.3) brightness(0.85)" }),
      S(FJORD, { t0: T.b1, t1: T.b2, a: [0.5, 0.5, 1.2], b: [0.45, 0.45, 1.45], grade: COLD, cut: "whip" }),
      S(SNOW, { t0: T.b2, t1: T.b3, a: [0.5, 0.45, 1.15], b: [0.5, 0.4, 1.35], grade: COLD, cut: "flash" }),
      S(SPIRIT, { t0: T.b3, t1: T.b4, a: [0.52, 0.6, 1.9], b: [0.52, 0.62, 2.3], grade: "contrast(1.2) brightness(0.8)", cut: "whip" }),
      S(FEAST, { t0: T.b4, t1: T.b5, a: [0.5, 0.5, 1.2], b: [0.55, 0.5, 1.45], grade: OBJ, cut: "whip" }),
      S(WITCH, { t0: T.b5, t1: T.b6, a: [0.62, 0.72, 2.6], b: [0.6, 0.7, 3.0], grade: "contrast(1.35) brightness(0.8)", cut: "flash" }),
      S(SPIRIT, { t0: T.b6, t1: T.b7, a: [0.4, 0.35, 1.5], b: [0.45, 0.4, 1.8], grade: "contrast(1.25) brightness(0.7)", cut: "whip" }),
      S(FJORD, { t0: T.b7, t1: T.b8, a: [0.5, 0.5, 1.4], b: [0.5, 0.5, 1.55], grade: COLD + " brightness(0.5) blur(2px)" }),
      S(KER, { t0: T.b8, t1: T.b9, a: [0.55, 0.5, 1.4], b: [0.56, 0.47, 1.8], grade: "contrast(1.15) brightness(0.8)", cut: "whip" }),
      S(KER, { t0: T.b9, t1: T.b10, a: [0.57, 0.45, 2.4], b: [0.57, 0.44, 2.8], grade: "contrast(1.25) brightness(0.7)" }),
      S(FEAST, { t0: T.b10, t1: T.b11, a: [0.4, 0.45, 1.5], b: [0.45, 0.45, 1.75], grade: OBJ, cut: "whip" }),
      S(SNOW, { t0: T.b11, t1: T.b12, a: [0.5, 0.4, 1.6], b: [0.5, 0.35, 1.3], grade: "sepia(0.1) contrast(1.15) brightness(0.85)", cut: "flash" }),
      S(HEAD, { t0: T.b12, t1: T.b13, a: [0.5, 0.4, 1.3], b: [0.5, 0.36, 1.6], grade: "contrast(1.2) brightness(0.8)", cut: "flash" }),
      S(SPRING, { t0: T.b13, t1: T.b14, a: [0.5, 0.5, 1.5], b: [0.5, 0.45, 1.8], grade: "contrast(1.1) brightness(0.85)", cut: "whip" }),
      S(BRACT, { t0: T.b14, t1: T.b15, a: [0.5, 0.5, 1.1], b: [0.5, 0.5, 1.35], grade: "sepia(0.3) contrast(1.3) brightness(0.95)", cut: "flash" }),
      S(HEAD, { t0: T.b15, t1: T.q, a: [0.5, 0.45, 1.1], b: [0.5, 0.42, 1.3], grade: "sepia(0.3) contrast(1.25) brightness(0.85)", cut: "whip" }),
      S(KER, { t0: T.q, t1: null, a: [0.55, 0.5, 1.2], b: [0.55, 0.5, 1.35], grade: "brightness(0.42) blur(3px)" }),
    ],
    gold: [[T.b12, T.b13], [T.b14, T.b15]],
    red: [[0, 0.8], [T.b9, T.b9 + 0.8]],
    leaks: [T.b1, T.b11, T.b14],
    white: [0.05, T.b12 + 0.05],
    redHits: [T.b5 + 0.1, T.b7 + 0.1],
    ask: { choices: [], line: "게시물 아래 투표로 골라 주세요" },
    end: { room: "<b>Ⅵ</b> 룬의 방", pitch: "돌 세 개를 뽑으면<br>지나온 길·지금·다가올 것을 읽어요", cta: "프로필 링크에서 여섯 번째 문", next: "" },
    sound: {
      key: 76,
      chords: [[0, [40, 47, 52, 55]], [T.b2, [36, 43, 48, 55]], [T.b5, [38, 45, 50, 53]], [T.b7, [40, 47, 52, 55]], [T.b9, [36, 43, 48, 52]], [T.b11, [41, 48, 53, 57]], [T.b13, [43, 50, 55, 59]], [T.q, [40, 47, 52, 59]]],
      tense: [[T.b5, T.b8], [T.b9, T.b11]],
      sfx: [
        ["boom", 0.05, 0.9, 48], ["wind", 0.1, T.b3, 0.55], ["bell", T.b3 + 0.3, 71, 0.06],
        ["tick", T.b4 + 0.3, 8], ["riser", T.b5 - 1.2, T.b5, 0.25], ["boom", T.b5 + 0.1, 1.0, 43],
        ["wind", T.b6, T.b8, 0.4], ["whoosh", T.b7 + 0.05, 0.5, 0.3], ["boom", T.b7 + 0.1, 1.1, 41],
        ["tick", T.b10 + 0.2, 8], ["riser", T.b11 - 1.5, T.b11, 0.25],
        ["arp", T.b11 + 0.3, [64, 68, 71, 76], 0.12, 0.05], ["shatter", T.b12 + 0.05, 1.1], ["boom", T.b12 + 0.05, 1.2, 40],
        ["bell", T.b13 + 0.4, 83, 0.06], ["arp", T.b14 + 0.2, [64, 68, 71, 76, 80], 0.1, 0.05], ["bell", T.b14 + 0.5, 88, 0.05], ["wind", T.q - 0.2, T.end, 0.5],
      ],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = E; else window.EPISODE = E;
})();
