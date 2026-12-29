// 자동 게시 「제품 화면 틀」 (2026-12-13 운영자: 심층상담 광고(ad13) 같은 포맷으로. 안내자 초상 그대로 쓰고 AI 정보 표시는 운영자가 앱에서 켠다).
// pf.html?ep=<편> → pf/ep/<편>.js(window.PF)를 읽어 ad10·ad13의 그림·움직임(ad10-guides.css)으로 조립한다. 소리는 sound-legend.js가 같은 파일(T·sound)을 읽는다.
// 편 설정:
//   T { b1: 첫 장면 끝, b2: 본문 시작(보통 b1), q: 물음 시작, end: 끝 화면 시작, dur: 전체 길이 }
//   hook { face: 방 코드, bg: 방 코드, html: 첫 줄(첫 프레임부터 보임), sub: 아래 작은 줄, punch: 0.3초 안에 초상이 다가옴, blink: [x,y] 깜박이는 별 }
//   (table: compact: true면 줄 높이를 줄여 다섯 줄까지)
//   segs [ { type: "chat", r, n: 이름, room: 방 이름, t, t1, q: 내 질문, say: [안내자 말풍선…](마지막은 금빛 되묻기) }
//          { type: "say", r, t, t1, lines: [[시각, html]…] }  — 초상 아치 + 그 아래 자막이 차례로 ]
//   notes [[t0, t1, 아래 작은 줄]] · ask { html } (T.q~T.end 큰 물음) · end { feat, cta }
// 방 코드: saju ogham star decan tzolkin rune sibyl. 움직임은 CSS 애니메이션 시작 시각으로만(렌더 도구가 시각을 맞춘다).
(function () {
  const P = window.PF;
  if (!P) return;
  const T = P.T;
  const IMG = (r) => `/products/strange-oracle/img/guide/${r}.webp`;
  const DEX = (r) => `/products/strange-oracle/img/dex/dex-${r}.webp`;
  const ORDER = ["saju", "ogham", "star", "decan", "tzolkin", "rune", "sibyl"];
  const $ = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const anim = (el, list) => { el.style.animation = list.join(", "); return el; };
  const stage = document.querySelector(".stage");
  const add = (el) => stage.insertBefore(el, stage.querySelector(".safe-guide"));
  const box = (el, x, y, w, h) => { Object.assign(el.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" }); return el; };
  const arch = (r, x, y, w, h) => { const a = box($("div", "arch10"), x, y, w, h); const p = $("div", "pt"); p.style.setProperty("--img", `url("${IMG(r)}")`); a.append(p); return a; };
  const bg = (r, t0, t1, o = 0.28) => { const b = $("div", "bg10"); b.style.setProperty("--img", `url("${DEX(r)}")`); b.style.setProperty("--o", o); anim(b, [`bgin10 0.5s ease-out ${t0}s both`, `fo10 0.4s ease-in ${t1}s forwards`]); add(b); };
  // 카드 고르기 모양(이 틀에서만)
  const css = document.createElement("style");
  css.textContent = `.card14{position:absolute;perspective:1600px;opacity:0}
.card14 .in{position:absolute;inset:0;transform-style:preserve-3d}
.card14 .bk,.card14 .fr{position:absolute;inset:0;border-radius:22px;backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;border:3px solid oklch(0.8 0.1 82)}
.card14 .bk{background:radial-gradient(circle at 50% 40%,oklch(0.28 0.07 285),oklch(0.13 0.04 285));box-shadow:0 0 0 8px oklch(0.16 0.04 285),0 18px 50px oklch(0.05 0.02 280/0.7)}
.card14 .bk i{font-style:normal;font-size:110px;color:oklch(0.82 0.1 82);text-shadow:0 0 30px oklch(0.8 0.12 75/0.6)}
.card14 .bk b{margin-top:22px;font:700 40px/1.2 var(--font-serif);color:oklch(0.9 0.06 85)}
.card14 .fr{transform:rotateY(180deg);background:linear-gradient(170deg,oklch(0.93 0.04 85),oklch(0.84 0.07 80));box-shadow:0 0 60px oklch(0.8 0.12 75/0.55)}
.card14 .fr .g{margin:0;font:700 130px/1 serif;color:oklch(0.25 0.06 285)}
.card14 .fr .n{margin:18px 0 0;font:900 46px/1.1 var(--font-serif);color:oklch(0.22 0.05 285)}
.card14 .fr .s{margin:8px 0 0;font:700 30px/1.2 var(--font-serif);color:oklch(0.4 0.06 285)}
.row15{position:absolute;opacity:0;border-radius:26px;padding:20px 34px;box-sizing:border-box;background:oklch(0.24 0.06 285/0.95);border:3px solid oklch(0.82 0.11 82);box-shadow:0 12px 40px oklch(0.05 0.02 280/0.6)}
.row15 .k{margin:0;font:700 30px/1.2 var(--font-serif);color:oklch(0.8 0.1 82);letter-spacing:0.02em}
.row15 .n{margin:6px 0 0;font:900 50px/1.15 var(--font-serif);color:oklch(0.95 0.03 85)}
.row15.c15{padding:14px 30px}.row15.c15 .k{font-size:26px}.row15.c15 .n{margin-top:2px;font-size:44px}.row15.c15 .s{margin-top:4px;font-size:29px}
.row15 .s{margin:8px 0 0;font:700 32px/1.3 var(--font-serif);color:oklch(0.92 0.03 285);word-break:keep-all}
.frame16{position:absolute;opacity:0;padding:18px;box-sizing:border-box;background:linear-gradient(135deg,oklch(0.72 0.11 80),oklch(0.5 0.09 70) 40%,oklch(0.78 0.1 85) 60%,oklch(0.48 0.08 65));border-radius:6px;box-shadow:0 0 0 3px oklch(0.3 0.05 60),0 30px 80px oklch(0.03 0.02 280/0.8)}
.frame16 .cl{position:absolute;inset:18px;overflow:hidden;box-shadow:inset 0 0 40px oklch(0.1 0.03 60/0.6)}
.frame16 .im{position:absolute;inset:0;background-size:cover;filter:sepia(0.25) contrast(1.08);box-shadow:inset 0 0 40px oklch(0.1 0.03 60/0.6)}
/* 첫 1초 시험 A 움직임(2026-12-20): hook.punch 초상이 0.3초 안에 확 다가옴, hook.blink [x,y] 깜박이는 별 */
.star20{position:absolute;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;background:radial-gradient(circle,oklch(0.99 0.02 90) 0 22%,oklch(0.9 0.1 85/0.8) 38%,transparent 70%);box-shadow:0 0 50px 18px oklch(0.85 0.12 80/0.55)}
@keyframes punch20{from{transform:scale(1.5)}to{transform:scale(1.1)}}
@keyframes blink20{0%,100%{opacity:1;transform:scale(1.15)}50%{opacity:0.08;transform:scale(0.45)}}
@keyframes push16{from{transform:scale(1.04)}to{transform:scale(1.16)}}
@keyframes flip14{from{transform:rotateY(0)}to{transform:rotateY(180deg)}}
@keyframes lift14{to{transform:translateY(-30px) scale(1.06)}}
@keyframes settle14{from{transform:translateY(-30px) scale(1.06)}to{transform:none;filter:brightness(0.75)}}`;
  document.head.append(css);
  let capN = 0;
  const cap = (html, top, t0, t1, size) => {
    const c = $("p", "cap10", html);
    c.dataset.cap = "P" + ++capN;
    c.style.top = top + "px";
    if (size) c.style.fontSize = size + "px";
    return add(anim(c, [`in10 0.4s var(--soft) ${t0}s both`, `fo10 0.25s ease-in ${t1}s forwards`]));
  };

  // ── 첫 장면: 안내자 초상 + 약속 한 줄(첫 프레임부터 보임)
  const H = P.hook;
  bg(H.bg || H.face, 0, T.b1 - 0.2, 0.26);
  const hook = add($("div", "day10"));
  const face = arch(H.face, 345, 640, 390, 520);
  face.style.opacity = 1;
  if (H.punch) hook.append(anim(face, [`punch20 0.3s cubic-bezier(.2,.9,.3,1) 0s both`, `kb10 ${T.b1 - 0.1}s linear 0.3s forwards`]));
  else hook.append(anim(face, [`kb10 ${T.b1 + 0.2}s linear 0s both`]));
  if (H.blink) { const st = $("div", "star20"); st.style.left = H.blink[0] + "px"; st.style.top = H.blink[1] + "px"; hook.append(anim(st, [`blink20 0.9s ease-in-out 0s infinite`])); }
  const hc = $("p", "cap10", H.html);
  hc.dataset.cap = "H1";
  hc.style.cssText = "top:300px;opacity:1";
  hook.append(hc);
  if (H.sub) {
    const sub = $("p", "cap10", H.sub);
    sub.style.cssText = "top:1200px;font:700 40px/1.3 var(--font-serif);color:oklch(0.86 0.06 85)";
    hook.append(anim(sub, [`in10 0.45s var(--soft) 0.5s both`]));
  }
  anim(hook, [`fo10 0.3s ease-in ${T.b1 - 0.3}s forwards`]);

  // ── 본문
  (P.segs || []).forEach((o) => {
    bg(o.bg || o.r, o.t, o.t1, 0.26);
    if (o.type === "chat") {
      const c = add($("div", "chat10", `<div class="chat10__head"><span class="chat10__face"></span><span><b>${o.n}</b><small>상담 중 · ${o.room}</small></span></div><div class="chat10__body chat13"></div>`));
      c.querySelector(".chat10__face").style.backgroundImage = `url("${IMG(o.r)}")`;
      anim(c, [`pop10 0.4s var(--soft) ${o.t}s both`, `fo10 0.25s ease-in ${o.t1}s forwards`]);
      const b = c.querySelector(".chat10__body");
      const t0 = o.t + 0.35;
      b.append(anim($("p", "msg10 me", o.q), [`grow13 0.3s var(--soft) ${t0}s both`]));
      const gap = o.gap || 1.0;
      const TS = o.say.map((_, i) => t0 + 1.0 + i * gap);
      const tyRow = $("div", "row13");
      const tf = $("span", "face10 f13"); tf.style.backgroundImage = `url("${IMG(o.r)}")`; tf.style.opacity = "1";
      tyRow.append(tf, $("span", "typing10 ty13", "<i></i><i></i><i></i>"));
      b.append(anim(tyRow, [`grow13 0.2s ease-out ${t0 + 0.35}s both`, `shrink13 0.12s ease-in ${TS[0] - 0.08}s forwards`]));
      o.say.forEach((s, i) => {
        const row = $("div", "row13");
        const fc = $("span", "face10 f13"); fc.style.backgroundImage = `url("${IMG(o.r)}")`; fc.style.opacity = "1";
        if (i) fc.style.visibility = "hidden";
        row.append(fc, $("p", "msg10 g m13" + (o.gold !== false && i === o.say.length - 1 && o.say.length > 1 ? " q" : ""), s));
        b.append(anim(row, [`grow13 0.35s var(--soft) ${TS[i]}s both`]));
      });
      if (o.label) cap(o.label, 330, o.t, o.t1, 54);
    } else if (o.type === "cards") {
      // 카드 고르기(2026-12-14): 뒤집힌 카드 n장 → 차례로 뒤집히며 앞면(기호·이름)과 아래 풀이 자막. cards [{ glyph, name, sub, text, at }]
      const n = o.cards.length, W = 236, Hh = 350, gap = 26, x0 = (1080 - (n * W + (n - 1) * gap)) / 2;
      o.cards.forEach((c, i) => {
        const at = c.at, nx = i < n - 1 ? o.cards[i + 1].at : o.t1;
        const wrap = box($("div", "card14"), x0 + i * (W + gap), 380, W, Hh);
        wrap.innerHTML = `<div class="in"><div class="bk"><i>✦</i><b>${o.backName ? c.name : ""}</b></div><div class="fr"><p class="g">${c.glyph}</p><p class="n">${c.name}</p><p class="s">${c.sub || ""}</p></div></div>`;
        anim(wrap, [`pop10 0.4s var(--soft) ${o.t + i * 0.12}s both`, `lift14 0.3s ease-out ${at}s both`, `settle14 0.3s ease-in ${nx}s forwards`, `fo10 0.25s ease-in ${o.t1}s forwards`]);
        anim(wrap.querySelector(".in"), [`flip14 0.55s var(--soft) ${at}s both`]);
        add(wrap);
        cap(c.text, 840, at + 0.35, nx - 0.05, 52);
      });
      if (o.lead) cap(o.lead[1], 840, o.lead[0], o.cards[0].at - 0.05, 56);
    } else if (o.type === "table") {
      // 생일 표(2026-12-15): 제목 + 줄(rows [{ at, k: 날짜, n: 이름, s: 한 줄 }])이 차례로 쌓이고, 아래 자막(foot [시각, html])
      if (o.title) cap(o.title, 330, o.t, o.t1, 46).style.color = "oklch(0.86 0.06 85)";
      o.rows.forEach((r, i) => {
        const el = o.compact ? box($("div", "row15 c15"), 160, 400 + i * 168, 760, 156) : box($("div", "row15"), 160, 420 + i * 214, 760, 192); // compact(2026-12-29): 다섯 줄까지 안전 영역 안에
        el.innerHTML = `<p class="k">${r.k}</p><p class="n">${r.n}</p><p class="s">${r.s}</p>`;
        el.dataset.cap = "R" + i;
        add(anim(el, [`pop10 0.4s var(--soft) ${r.at}s both`, `fo10 0.25s ease-in ${o.t1}s forwards`]));
      });
      if (o.foot) cap(o.foot[1], 1090, o.foot[0], o.t1, 54);
    } else if (o.type === "frame") {
      // 안내자가 들려주는 전설(2026-12-16): 금테 액자 속 명화 한 장(천천히 다가감) + 아래 자막이 차례로. art: legend/art 파일 이름, pos: 보이는 자리(CSS background-position)
      const f = box($("div", "frame16"), 250, 320, 580, 660);
      f.innerHTML = `<div class="cl"><div class="im"></div></div>`;
      const im = f.querySelector(".im");
      im.style.backgroundImage = `url("legend/art/${o.art}.jpg")`;
      im.style.backgroundPosition = o.pos || "50% 30%";
      add(anim(f, [`pop10 0.45s var(--soft) ${o.t}s both`, `fo10 0.3s ease-in ${o.t1}s forwards`]));
      anim(im, [`push16 ${o.t1 - o.t}s linear ${o.t}s both`]);
      if (o.guide) { const g = arch(o.r, 760, 900, 150, 200); add(anim(g, [`pop10 0.4s var(--soft) ${o.t + 0.3}s both`, `fo10 0.3s ease-in ${o.t1}s forwards`])); }
      o.lines.forEach(([t, html], i) => { const nx = i < o.lines.length - 1 ? o.lines[i + 1][0] : o.t1; cap(html, 1030, t, nx - 0.05, 54); });
    } else if (o.type === "text") {
      // 글만(2026-12-17): lines [[시각, html]…]이 가운데에 차례로 쌓인다
      let top = 640;
      o.lines.forEach(([t, html]) => { const c = cap(html, top, t, o.t1, 60); top += c.innerHTML.split("<br>").length * 100 + 60; });
    } else if (o.type === "say") {
      const a = arch(o.r, 395, 300, 290, 386);
      add(anim(a, [`pop10 0.45s var(--soft) ${o.t}s both`, `kb10 ${o.t1 - o.t}s linear ${o.t}s both`, `fo10 0.25s ease-in ${o.t1}s forwards`]));
      if (o.name) cap(o.name, 712, o.t + 0.15, o.t1, 40).style.color = "oklch(0.86 0.06 85)";
      let top = 800;
      o.lines.forEach(([t, html, keep]) => { const c = cap(html, top, t, keep === false ? Math.min(o.t1, t + 3) : o.t1); top += (c.innerHTML.split("<br>").length) * 92 + 56; });
    }
  });
  (P.notes || []).forEach(([t0, t1, s]) => { const n = $("p", "ai10", s); n.dataset.cap = "N" + t0; add(anim(n, [`fi10 0.4s ease-out ${t0}s both`, `fo10 0.3s ease-in ${t1}s forwards`])); });

  // ── 물음
  if (P.ask) {
    bg(P.ask.bg || H.face, T.q, T.end - 0.1, 0.2);
    const a = arch(P.ask.face || H.face, 395, 340, 290, 386);
    add(anim(a, [`pop10 0.4s var(--soft) ${T.q}s both`, `fo10 0.25s ease-in ${T.end - 0.1}s forwards`]));
    cap(P.ask.html, 800, T.q + 0.1, T.end - 0.1, 66);
    if (P.ask.sub) cap(P.ask.sub, 1060, T.q + 0.5, T.end - 0.1, 40);
  }

  // 별가루 결정 몇 알
  [[120, 1150, 60, 0.6, 0.6], [930, 460, 52, 2.0, 0.55], [150, 520, 50, T.b2 + 2, 0.55], [920, 1120, 62, T.b2 + 4, 0.6], [140, 420, 56, T.end + 0.3, 0.7], [930, 540, 64, T.end + 0.7, 0.75]]
    .forEach(([x, y, s, t, o]) => { const d = box($("span", "dust10"), x - s / 2, y, s, s); d.style.setProperty("--s", s + "px"); d.style.setProperty("--o", o); add(anim(d, [`float10 2.4s ease-in-out ${t}s both`])); });

  // ── 끝 화면: 로고 · 일곱 안내자 · 한 줄 · 행동 문구 · 주소
  const end = $("div", "end10");
  end.append($("p", "eb", "STRANGE ORACLE"));
  end.append(anim($("p", "logo", "낯선 점술관"), [`shimmer10 1.4s ease-in-out ${T.end + 0.6}s both`]));
  const row = $("div", "row");
  ORDER.forEach((r, i) => { const a = arch(r, 0, 0, 98, 130); a.style.position = "relative"; a.style.left = a.style.top = ""; row.append(anim(a, [`pop10 0.3s var(--soft) ${T.end + 0.25 + i * 0.06}s both`])); });
  end.append(row);
  const feat = $("p", "feat", P.end.feat);
  feat.dataset.cap = "E1";
  end.append(anim(feat, [`in10 0.4s var(--soft) ${T.end + 0.8}s both`]));
  const cta = $("p", "cta", `<span>${P.end.cta}</span>`);
  cta.dataset.cap = "C1";
  cta.style.top = "990px";
  end.append(anim(cta, [`pop10 0.45s var(--soft) ${T.end + 1.15}s both`]));
  const url = $("p", "url", P.end.url || "프로필 링크에서");
  url.style.top = "1100px";
  end.append(anim(url, [`fi10 0.4s ease-out ${T.end + 1.35}s both`]));
  add(anim(end, [`fi10 0.35s ease-out ${T.end}s both`]));
})();
