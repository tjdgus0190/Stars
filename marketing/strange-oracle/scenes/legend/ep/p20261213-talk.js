// 자동 게시 릴스 「안내자의 심층상담」 편 각도 3 「새벽 세 시, 아무에게도 못 한 질문」 (2026-12-13). 공용 틀 legend-ep.html?ep=p20261213-talk + legend/episode.js.
// 사실 근거: products/strange-oracle/data-nav.js cost.talk = 5(심층상담 질문 하나 별가루 5개, 1개 = 100원), data-guide.js talkMode "live",
//   「방에서 받은 결과를 들고 안내자에게 직접 묻는 심층상담」(data-guide.js 소개 글). 로그인 필요: CLAUDE.md 3장(심층상담은 카카오 로그인 뒤).
// 질문·답은 모두 직접 쓴 예시(「예시」 표시). 실제 이용자의 대화 아님. 「AI」라는 말 쓰지 않음(RUNBOOK 1-2절).
// 그림: 기존 CC0 그림만(sibyl-drost · sibyl-ugo · ve-waiting-nayika · ve-peacock-night · ve-kedara-night · ve-ragini-woman · ve-astrologer-tutinama). 안내자 초상(생성 그림)은 쓰지 않음.
(function () {
  const T = { h2: 1.6, b1: 2.8, b2: 5.6, q: 23.4, end: 25.8, dur: 28.5 };
  const A = (f, w, h) => ({ img: `legend/art/${f}.jpg`, w, h });
  const CANDLE = A("sibyl-drost", 1739, 2200);
  const READ = A("sibyl-ugo", 1790, 2200);
  const NAYIKA = A("ve-waiting-nayika", 1290, 2000);
  const PEACOCK = A("ve-peacock-night", 1566, 2000);
  const KEDARA = A("ve-kedara-night", 1700, 2000);
  const WOMAN = A("ve-ragini-woman", 1268, 2000);
  const ASTRO = A("ve-astrologer-tutinama", 1252, 2000);
  const S = (o, x) => Object.assign({}, o, x);
  const caps = [
    [0, T.b1, "새벽 세 시, 당신이<br><em class=\"hit\">아무에게도 못 한 질문</em>", "hook"],
    [T.b1, T.b2, "친구에게 하면 걱정할까 봐<br>가족에게 하면 길어질까 봐"],
    [5.6, 8.4, "<small>예시</small> 이 사람,<br><em>계속 좋아해도</em> 될까요?"],
    [8.4, 11.2, "<small>예시</small> 일을 그만두고 싶은<br>내가 <em>이상한</em> 걸까요?"],
    [11.2, 14.0, "<small>예시</small> 왜 나는 늘<br><em>먼저 연락하는</em> 쪽일까요?"],
    [14.0, 17.0, "그 질문을<br><em>안내자</em>에게 가져와요"],
    [17.0, 20.0, "방에서 받은 <em>당신의 결과</em>를<br>펼쳐 놓고 답해 줘요"],
    [20.0, T.q, "<small>예시</small> 먼저 다가가는 건<br>당신이 가진 <em>용기</em>예요"],
    [T.q, T.end, "당신의 새벽 질문은<br><em>무엇인가요?</em>"],
  ];
  const shots = [
    S(CANDLE, { t0: 0, t1: T.b1, a: [0.45, 0.45, 1.3], b: [0.45, 0.4, 1.5], grade: "contrast(1.2) brightness(1.15)" }),
    S(NAYIKA, { t0: T.b1, t1: 5.6, a: [0.5, 0.4, 1.6], b: [0.5, 0.36, 1.85], grade: "contrast(1.2) brightness(0.7)", cut: "flash" }),
    S(PEACOCK, { t0: 5.6, t1: 8.4, a: [0.55, 0.65, 1.5], b: [0.5, 0.6, 1.3], grade: "contrast(1.25) brightness(0.72)", cut: "whip" }),
    S(KEDARA, { t0: 8.4, t1: 11.2, a: [0.3, 0.7, 1.5], b: [0.35, 0.6, 1.3], grade: "contrast(1.25) brightness(0.72)", cut: "whip" }),
    S(WOMAN, { t0: 11.2, t1: 14.0, a: [0.5, 0.5, 1.3], b: [0.5, 0.45, 1.5], grade: "contrast(1.2) brightness(0.72)", cut: "flash" }),
    S(READ, { t0: 14.0, t1: 17.0, a: [0.68, 0.32, 1.5], b: [0.7, 0.3, 1.7], grade: "contrast(1.2) brightness(0.8) sepia(0.4)", cut: "whip" }),
    S(ASTRO, { t0: 17.0, t1: 20.0, a: [0.4, 0.86, 1.7], b: [0.45, 0.84, 1.95], grade: "contrast(1.2) brightness(0.75)", cut: "flash" }),
    S(CANDLE, { t0: 20.0, t1: T.q, a: [0.45, 0.4, 1.6], b: [0.45, 0.38, 1.8], grade: "contrast(1.15) brightness(1.25)", cut: "flash" }),
    S(CANDLE, { t0: T.q, t1: null, a: [0.45, 0.45, 1.15], b: [0.45, 0.45, 1.3], grade: "brightness(0.6) blur(3px)" }),
  ];
  const E = {
    room: "sibyl",
    T,
    eyebrow: "낯선 점술관 · 안내자의 심층상담",
    caps,
    h2: { t: T.h2, html: "<br><br><br><em>안내자의 심층상담</em><br>말 못 한 질문을 가져오는 곳" },
    shots,
    gold: [[14.0, 17.0], [20.0, T.q]],
    red: [],
    leaks: [T.b1, 14.0],
    white: [0.05],
    redHits: [],
    ask: { choices: [], line: "질문 하나 별가루 5개 · 카카오 로그인 뒤 이용" },
    end: { label: "말 못 한 질문을 가져오는 곳", room: "안내자의 심층상담", pitch: "일곱 방의 결과를 바탕으로<br>안내자가 당신의 질문에 답해요", cta: "프로필 링크에서 보기", next: "" },
    sound: {
      key: 62,
      chords: [[0, [38, 45, 50, 53]], [5.6, [41, 48, 53, 57]], [11.2, [43, 50, 55, 58]], [14.0, [45, 52, 57, 61]], [20.0, [41, 48, 53, 60]], [T.q, [43, 50, 55, 62]]],
      tense: [],
      sfx: [
        ["boom", 0.05, 0.8, 45], ["bell", T.b1 + 0.2, 62, 0.06], ["tick", 5.65, 1], ["tick", 8.45, 1], ["tick", 11.25, 1],
        ["riser", 13.0, 14.0, 0.18], ["bell", 14.1, 74, 0.07], ["bell", 20.1, 79, 0.05],
        ["arp", T.q + 0.2, [57, 62, 65, 69], 0.1, 0.05], ["wind", T.q - 0.2, T.end, 0.35],
      ],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = E; else window.EPISODE = E;
})();
