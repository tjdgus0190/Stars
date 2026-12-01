// 자동 게시 캐러셀 「쥐는 한 마리, 점쟁이는 세 마리」 만신의 방 (2026-12-01). 줄거리·근거는 autopost/out/p20261201-saju/story.md.
// 근거(전설): 아차산 이름 유래 설화(광진문화원 『아차산의 전설』) — 홍계관, 처마 밑 쥐, 「세 마리」, 새끼 둘, 한 식경, 손짓을 잘못 읽음, 「아차」. 처형은 「돌아오지 못했다」까지만.
// 그림: 클리블랜드 미술관 CC0 — 제신 「Mouse」(일본), 「Inro with Mice and Beans」(일본), 조선 「Mountain Market, Clear with Rising Mist」·「Gathering among the Members of Office Censor-General」·「Landscape of the Four Seasons」·「Seven Jeweled Mountain」. CREDITS.md.
window.TALE = {
  room: "saju",
  eyebrow: "만신의 방의 전설",
  hook: "쥐는 <em>한 마리</em><br>점쟁이는<br><span class=\"red\">“세 마리”</span>",
  sub: "전설에 따르면, 이 답 하나에 목숨이 걸렸다",
  cover: { img: "/marketing/strange-oracle/scenes/legend/art/saju-mouse-zeshin.jpg", pos: "50% 0%", grade: "sepia(0.2) contrast(1.15) brightness(0.75)" },
  slides: [
    { img: "/marketing/strange-oracle/scenes/legend/art/saju-mountain-market.jpg", pos: "50% 30%", text: "앞 못 보는 점쟁이 <em>홍계관</em><br><span class=\"red\">목숨이 위태롭다</span>는<br>자기 점괘를 피하려고<br>임금의 자리 아래 숨었다" },
    { img: "/marketing/strange-oracle/scenes/legend/art/saju-hill-pavilion.jpg", pos: "60% 40%", text: "그때 쥐 한 마리가 지나갔다<br>임금이 그를 불러 시험했다<br>“점쟁이라면 맞혀 보라<br>저 쥐, <em>몇 마리냐?</em>”" },
    { img: "/marketing/strange-oracle/scenes/legend/art/saju-mouse-zeshin.jpg", pos: "50% 0%", grade: "sepia(0.3) contrast(1.3) brightness(0.6)", text: "점을 친 그가 답했다<br><span class=\"red\">“세 마리입니다”</span><br>임금을 속였다는 죄로<br>그는 형장으로 보내졌다" },
    { img: "/marketing/strange-oracle/scenes/legend/art/saju-four-seasons-hill.jpg", pos: "35% 50%", text: "다시 친 점괘는<br>“<em>한 식경</em>만 버티면 산다”<br>그는 형리에게<br>조금만 늦춰 달라 빌었다", note: "한 식경: 밥 한 끼 먹을 동안" },
    { img: "/marketing/strange-oracle/scenes/legend/art/saju-mice-inro.jpg", pos: "50% 62%", grade: "sepia(0.2) contrast(1.2) brightness(0.8)", text: "그 사이 궁에서는 혹시나 하여<br>그 쥐의 배를 갈라 보았다<br>배 속에 <em>새끼 두 마리</em><br>모두 세 마리였다" },
    { img: "/marketing/strange-oracle/scenes/legend/art/saju-seven-jewel.jpg", pos: "50% 45%", text: "놀란 임금이 보낸 신하가<br>고개 위에서 “멈춰라” 손짓했다<br>그런데 멀리서 본 형리는<br><span class=\"red\">“어서 하라”</span>로 읽었다" },
  ],
  end: { img: "/marketing/strange-oracle/scenes/legend/art/saju-four-seasons-hill.jpg", ask: "그는 돌아오지 못했다<br>임금의 탄식 <em>“아차!”</em><br>당신이라면?", line: "점괘는 “세 마리”, 눈앞엔 한 마리 · 투표로 골라 주세요" },
};
