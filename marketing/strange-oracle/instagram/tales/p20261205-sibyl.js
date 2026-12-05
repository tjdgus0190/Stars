// 자동 게시 캐러셀 「나무 성벽」 시빌라의 방 (2026-12-05). 줄거리·근거는 autopost/out/p20261205-sibyl/story.md.
// 근거(기록): 헤로도토스 『역사』 7.140~143(두 신탁, 올리브 가지 탄원, 나무 울타리·배 해석, 풀이꾼, 테미스토클레스의 「신성한/잔인한」), 8.51~53(성채에 남은 이들의 나무 방벽, 절벽으로 오른 페르시아 군). 죽음은 「돌아오지 못했다」까지만.
// 그림: 클리블랜드 미술관 CC0(로셀리 「델포이의 시빌라」, 아테네 은화 「올빼미와 올리브 가지」, 「프닉스에서 본 아크로폴리스」, 은화 「뱃머리의 니케」, 스쿨토리 「Trojans Repelling the Greeks」) + 기존 sibyl-drost·sibyl-ugo. CREDITS.md.
window.TALE = {
  room: "sibyl",
  eyebrow: "시빌라의 방의 기록",
  hook: "신탁의 답은 한 줄<br><em>“나무 성벽</em>만은<br>무너지지 않으리라”",
  sub: "도시의 운명이 걸린 수수께끼, 당신이라면 무엇을 쌓겠어요?",
  cover: { img: "/marketing/strange-oracle/scenes/legend/art/sibyl-delphi-rosselli.jpg", pos: "50% 30%", grade: "sepia(0.35) contrast(1.2) brightness(0.62)" },
  slides: [
    { img: "/marketing/strange-oracle/scenes/legend/art/sibyl-drost.jpg", pos: "50% 35%", grade: "contrast(1.1) brightness(0.8)", text: "2,500년 전 페르시아 대군이 밀려오자<br>아테네는 <em>델포이 신탁</em>에<br>살길을 물었다<br>무녀의 첫 대답은 <span class=\"red\">“땅끝으로 달아나라”</span>", note: "델포이: 무녀가 신의 대답을 전하던 그리스의 신전" },
    { img: "/marketing/strange-oracle/scenes/legend/art/sibyl-owl-olive.jpg", pos: "50% 50%", grade: "sepia(0.25) contrast(1.2) brightness(0.65)", text: "물러설 곳 없던 아테네 사절들은<br><em>올리브 가지</em>를 들고 다시 섰다<br>“더 나은 답을 주기 전엔<br>여기서 죽어도 안 떠납니다”", note: "올리브 가지: 신에게 간절히 비는 사람의 표시" },
    { img: "/marketing/strange-oracle/scenes/legend/art/sibyl-ugo.jpg", pos: "50% 40%", grade: "sepia(0.3) contrast(1.25) brightness(0.55)", text: "두 번째 대답<br>“<em>나무 성벽</em>만은 무너지지 않으리라<br>그리고 <span class=\"red\">신성한 살라미스</span>여<br>너는 여인의 아들들을 죽게 하리라”", note: "살라미스: 아테네 앞바다의 섬 · 누구의 아들들인지는 말하지 않았다" },
    { img: "/marketing/strange-oracle/scenes/legend/art/sibyl-acropolis-pnyx.jpg", pos: "55% 45%", grade: "sepia(0.3) contrast(1.2) brightness(0.62)", text: "“언덕 위 성채의 옛 <em>나무 울타리</em>다”<br>“아니, 나무로 만든 <em>배</em>다”<br>그런데 신탁 풀이꾼들은<br><span class=\"red\">“바다에서 진다, 싸우지 말고 떠나라”</span>", note: "‘살라미스에서 죽는다’를 그렇게 읽었다" },
    { img: "/marketing/strange-oracle/scenes/legend/art/sibyl-nike-prow.jpg", pos: "50% 45%", grade: "sepia(0.2) contrast(1.2) brightness(0.6)", text: "그때 장군 <em>테미스토클레스</em>가 말했다<br>“우리가 죽을 운명이면<br>‘<span class=\"red\">잔인한</span> 살라미스’라 했겠지<br>‘<em>신성한</em>’이라 했으니 죽는 건 적이다”", note: "“나무 성벽은 배다” — 그 말을 따라 아테네는 도시를 비우고 배에 올랐다" },
    { img: "/marketing/strange-oracle/scenes/legend/art/sibyl-acropolis-pnyx.jpg", pos: "72% 35%", grade: "sepia(0.45) contrast(1.35) brightness(0.42)", text: "텅 빈 아테네에 페르시아 군이 들이닥쳤다<br>성채에는 ‘울타리’ 풀이를 믿고<br><em>나무 성벽</em>을 쌓은 몇몇이 남아 있었다<br>적은 <span class=\"red\">절벽을 기어올랐다</span>", note: "아무도 지키지 않던 절벽이었다. 성벽 뒤의 사람들은 돌아오지 못했다" },
  ],
  end: { img: "/marketing/strange-oracle/scenes/legend/art/sibyl-wall-scultori.jpg", ask: "살라미스 바다에서<br>이긴 건 <em>아테네의 배</em><br>당신이라면?", line: "신의 한 줄에 도시를 건다면? · 투표로 골라 주세요", brandLine: "Ⅶ 시빌라의 방 · 당신의 물음에도 신탁 한 줄 · 프로필 링크에서 일곱 번째 문" },
};
