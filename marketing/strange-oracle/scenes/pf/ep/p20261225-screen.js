// 자동 게시 「실제 화면 녹화」 룬 한 개 뽑기 (2026-12-25, 금). 영상은 제품 녹화(tools/strange-oracle/screenrec/rec-rune.js + overlay-rune.js, ffmpeg로 잘라 붙임) →
// out/pf-p20261225-screen-ko.mp4. 이 파일은 소리판(sound-legend.js)만 쓴다(T·sound). 화면 틀(pf.html)로 렌더하지 않는다.
// 구간: 0~1.7 버튼 화면(첫 자막 「질문 하나 떠올렸어요?」 0초, 짧은 첫 자막 B) · 1.7~4.1 누름→잉와즈 결과(그날 녹화에서 나온 룬 그대로) · 4.1~6.8 풀이 · 6.8~9.4 끝 화면.
(function () {
  const T = { b1: 1.7, b2: 1.75, q: 4.1, end: 6.8, dur: 9.4 };
  const PF = {
    T,
    sound: {
      key: 64,
      chords: [[0, [40, 47, 52, 55]], [1.7, [43, 50, 55, 59]], [4.1, [45, 52, 57, 60]], [6.8, [40, 47, 52, 59]]],
      sfx: [["thump", 1.72, 0.6], ["whoosh", 1.7, 0.35, 0.3], ["arp", 1.85, [64, 71, 76], 0.07, 0.06], ["bell", 2.3, 79, 0.06], ["pluck", 4.15, 76, 0.3, 0]],
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = PF; else window.PF = PF;
})();
