// 자동 게시 캐러셀 「질문은 하나, 답은 일곱」 안내자의 심층상담 편 (2026-12-03, 각도 2: 같은 고민, 일곱 안내자의 서로 다른 답).
// 대화는 모두 직접 쓴 예시(실제 이용자 대화 아님). 말투는 products/strange-oracle/data-dex.js의 안내자 traits(말버릇)를 따름.
// 그림: 안내자 도감 배경(products/strange-oracle/img/dex/*.webp, CC0 명화 — 제품 CREDITS.md 「안내자 도감 카드 그림」). 안내자 초상(img/guide)은 생성 그림이라 쓰지 않음(RUNBOOK 3장).
const D = "/products/strange-oracle/img/dex/";
window.TALE = {
  room: "sibyl",
  label: ["✦", "안내자의 심층상담", 285],
  eyebrow: "같은 고민을 일곱 방에 물었다",
  hook: "질문은 <em>하나</em><br>답은 <span class=\"red\">일곱</span>",
  sub: "“그 사람에게 먼저 연락해도 될까요?”",
  cover: { img: D + "dex-sibyl.webp", pos: "50% 30%", grade: "sepia(0.3) contrast(1.15) brightness(0.7)" },
  slides: [
    { room: "saju", roomName: "만신의 방 · 만신", img: D + "dex-saju.webp", pos: "50% 40%", text: "만신은 방울부터 한 번 흔들었다<br>“밥은 먹고 묻는 겐가?<br>마음 식기 전에<br><em>안부 한 줄</em>이면 되네”", note: "예시 대화예요 · 실제 상담 기록이 아니에요" },
    { room: "ogham", roomName: "오검의 방 · 오검", img: D + "dex-ogham.webp", pos: "50% 40%", text: "오검은 가까이 가야 들릴 만큼<br>작은 목소리로 말했다<br>“결을 따라 가요<br><em>가벼운 한 마디</em>부터”", note: "예시 대화예요 · 실제 상담 기록이 아니에요" },
    { room: "star", roomName: "베다의 방 · 베다", img: D + "dex-star.webp", pos: "50% 40%", text: "베다는 손가락을 세며 웃었다<br>“하나, 마음은 이미 정했고<br>둘, 남은 건 <em>언제</em>뿐이죠<br>달 뜨는 저녁이 좋아요~”", note: "예시 대화예요 · 실제 상담 기록이 아니에요" },
    { room: "decan", roomName: "데칸의 방 · 데칸", img: D + "dex-decan.webp", pos: "50% 40%", text: "데칸은 해시계만 보았다<br>“잠시만요, 그림자가 아직이에요<br>보낼 말을 <em>세 번</em> 고쳐 쓰고<br>그다음에 보내세요”", note: "예시 대화예요 · 실제 상담 기록이 아니에요" },
    { room: "tzolkin", roomName: "촐킨의 방 · 룬의 방", img: D + "dex-rune.webp", pos: "50% 40%", text: "그런데 여기서 <span class=\"red\">갈렸다</span><br>촐킨: “<em>기다려요.</em>”<br>룬: “<span class=\"red\">지금 보내!</span><br>돌이 다 쏟아졌다고!”", note: "예시 대화예요 · 실제 상담 기록이 아니에요" },
    { room: "sibyl", roomName: "시빌라의 방 · 시빌라", img: D + "dex-sibyl.webp", pos: "50% 55%", text: "마지막 시빌라는 한참 말이 없다가<br>“답은 이미 정해 두고…<br><em>등 밀어 줄 말</em>을 찾는 거죠…<br>찾는 거죠…”", note: "예시 대화예요 · 실제 상담 기록이 아니에요" },
  ],
  end: { img: D + "dex-tzolkin.webp", ask: "당신이라면<br><em>누구의 말</em>을<br>따르겠어요?", line: "투표로 골라 주세요 · 위 대화는 예시예요", brandLine: "안내자의 심층상담 · 프로필 링크에서" },
};
