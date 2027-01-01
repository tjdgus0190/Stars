// 자동 게시 「실제 화면 녹화」 2027 신년운세 회랑 (2027-01-01, 금). 영상은 제품 녹화(tools/strange-oracle/screenrec/rec-ny.js + overlay-ny.js, ffmpeg로 잘라 붙임·스크롤 3배속) →
// out/pf-p20270101-screen-ko.mp4. 이 파일은 소리판(sound-legend.js)만 쓴다(T·sound).
// 구간: 0~2.3 「새해의 회랑」 첫 화면(첫 자막 「2027 새해 운세 일곱 갈래」 0초, B) · 2.3~6.1 문 쪽으로 · 6.1~10.1 일곱 문 · 10.1~12.7 끝 화면.
(function () {
  const T = { b1: 2.3, b2: 2.35, q: 6.1, end: 10.1, dur: 12.7 };
  const PF = {
    T,
    sound: {
      key: 64,
      chords: [[0, [40, 47, 52, 56]], [2.3, [45, 52, 57, 61]], [6.1, [43, 50, 55, 59]], [10.1, [40, 47, 52, 59]]],
      sfx: [["whoosh", 2.3, 0.4, 0.3], ["bell", 3.5, 76, 0.05], ["arp", 6.2, [64, 68, 71, 76], 0.1, 0.05], ["bell", 6.9, 80, 0.05]],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = PF; else window.PF = PF;
})();
