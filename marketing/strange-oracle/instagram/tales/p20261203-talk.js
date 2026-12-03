// 자동 게시 캐러셀 「질문은 하나, 답은 일곱」 안내자의 심층상담 편 (2026-12-03, 각도 2: 같은 고민, 일곱 안내자의 서로 다른 답).
// 대화는 모두 직접 쓴 예시(실제 이용자 대화 아님). 말투는 products/strange-oracle/data-dex.js의 안내자 traits(말버릇)를 따름.
// 그림: 안내자 도감 배경(products/strange-oracle/img/dex/*.webp, CC0 명화 — 제품 CREDITS.md 「안내자 도감 카드 그림」). 안내자 초상(img/guide)은 생성 그림이라 쓰지 않음(RUNBOOK 3장).
const D = "/products/strange-oracle/img/dex/";
window.TALE = {
  room: "sibyl",
  label: ["✦", "낯선 점술관 · 안내자의 심층상담", 285],
  eyebrow: "같은 고민을 일곱 안내자에게 물었다",
  hook: "질문은 <em>하나</em><br>답은 <span class=\"red\">일곱</span>",
  sub: "“싸우고 3주째 연락 없는 친구, 제가 먼저 연락해도 될까요?”",
  cover: { img: D + "dex-sibyl.webp", pos: "50% 30%", grade: "sepia(0.3) contrast(1.15) brightness(0.7)" },
  slides: [
    { room: "saju", roomName: "만신 · 한국 사주", img: D + "dex-saju.webp", pos: "50% 40%", text: "만신은 방울부터 한 번 흔들었다<br>“밥은 먹고 묻는 겐가?<br>마음 식기 전에<br><em>안부 한 줄</em>이면 되네”", note: "예시 대화 · 안내자는 손님이 방에서 받은 결과를 보고 답해요" },
    { room: "ogham", roomName: "오검 · 켈트 나무 글자", img: D + "dex-ogham.webp", pos: "50% 40%", text: "그런데 오검은 <span class=\"red\">고개를 저었다</span><br>“결이 아직 젖어 있어요<br>사흘만 더 말리고<br>그때 <em>가볍게</em> 두드려요”", note: "예시 대화 · 안내자는 손님이 방에서 받은 결과를 보고 답해요" },
    { room: "star", roomName: "베다 · 인도 별자리", img: D + "dex-star.webp", pos: "50% 40%", text: "베다는 손가락을 세며 웃었다<br>“하나, 미안한 게 있으면 사과부터<br>둘, 없으면 <em>웃긴 사진</em> 하나<br>달 뜨는 저녁에요~”", note: "예시 대화 · 안내자는 손님이 방에서 받은 결과를 보고 답해요" },
    { room: "decan", roomName: "데칸 · 이집트 별시계", img: D + "dex-decan.webp", pos: "50% 40%", text: "데칸은 해시계만 보았다<br>“잠시만요, 그림자가 아직이에요<br>보낼 말을 <em>세 번</em> 고쳐 쓰고<br>그다음에 보내세요”", note: "예시 대화 · 안내자는 손님이 방에서 받은 결과를 보고 답해요" },
    { room: "tzolkin", roomName: "촐킨 · Ⅵ 룬", img: D + "dex-rune.webp", pos: "50% 40%", text: "그리고 두 방이 <span class=\"red\">정면으로 부딪쳤다</span><br>마야의 촐킨: “<em>기다려요.</em>”<br>북유럽의 룬: “<span class=\"red\">지금 보내!</span><br>망설일 바람이 아니야!”", note: "예시 대화 · 안내자는 손님이 방에서 받은 결과를 보고 답해요" },
    { room: "sibyl", roomName: "시빌라 · 그리스 신탁", img: D + "dex-sibyl.webp", pos: "50% 55%", text: "한참 말이 없던 시빌라는<br>거꾸로 물었다<br>“그 친구가 먼저 연락하면…<br>당신은 <em>반가울</em> 건가요?”", note: "예시 대화 · 반갑다면, 그게 당신의 답이에요" },
  ],
  end: { img: D + "dex-tzolkin.webp", ask: "당신이라면<br><em>누구의 말</em>을<br>따르겠어요?", line: "게시물 아래 투표로 골라 주세요 · 위 대화는 예시예요", brandLine: "안내자의 심층상담 · 프로필 링크에서" },
};
