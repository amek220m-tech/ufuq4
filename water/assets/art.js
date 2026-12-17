/* رحلة نَدى — مكتبة الرسوم المشتركة (رسوم أصلية متجهة)
   تُستخدم في الموقع وفي صور الكتاب ومقاطع الفيديو. كل دالة تُرجع نص SVG. */
window.ART = (() => {
  let uid = 0;
  const id = p => p + (++uid);
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Cairo,sans-serif" font-weight="${o.w || 700}" font-size="${o.s || 22}" fill="${o.c || "#0B2A44"}" text-anchor="${o.a || "middle"}" direction="rtl" unicode-bidi="embed"${o.st ? ` stroke="${o.st}" stroke-width="${o.sw || 6}" paint-order="stroke" stroke-linejoin="round"` : ""}${o.op != null ? ` opacity="${o.op}"` : ""}>${t}</text>`;

  /* ---------- نَدى: قطرة الماء المرشدة ---------- */
  function nada(x, y, s = 1, o = {}) {
    const g = id("ng"), mood = o.mood || "happy", form = o.form || "drop", op = o.op == null ? 1 : o.op, rot = o.rot || 0;
    const body = "M0,-92 C22,-62 62,-20 62,22 C62,62 34,88 0,88 C-34,88 -62,62 -62,22 C-62,-20 -22,-62 0,-92Z";
    let fill = `url(#${g})`, extra = "";
    if (form === "vapor") {
      fill = `url(#${g})`;
      extra = `<g fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".85">
        <path d="M-40,-100 q10,-14 0,-28 q-10,-14 0,-28"/><path d="M0,-112 q10,-14 0,-28 q-10,-14 0,-28"/><path d="M40,-100 q10,-14 0,-28 q-10,-14 0,-28"/></g>`;
    }
    const eyes = mood === "sleep"
      ? `<path d="M-30,6 q10,8 20,0 M10,6 q10,8 20,0" stroke="#0B2A44" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : `<ellipse cx="-20" cy="4" rx="13" ry="16" fill="#fff"/><ellipse cx="20" cy="4" rx="13" ry="16" fill="#fff"/>
         <circle cx="-18" cy="${mood === "think" ? 0 : 7}" r="8" fill="#0B2A44"/><circle cx="22" cy="${mood === "think" ? 0 : 7}" r="8" fill="#0B2A44"/>
         <circle cx="-15" cy="${mood === "think" ? -3 : 3}" r="3" fill="#fff"/><circle cx="25" cy="${mood === "think" ? -3 : 3}" r="3" fill="#fff"/>`;
    const mouth = mood === "wow" ? `<ellipse cx="0" cy="40" rx="9" ry="11" fill="#0B2A44"/>`
      : mood === "think" ? `<path d="M-10,40 q12,-6 22,2" stroke="#0B2A44" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : mood === "sad" ? `<path d="M-14,44 q14,-12 28,0" stroke="#0B2A44" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : `<path d="M-16,34 q16,18 32,0" stroke="#0B2A44" stroke-width="5" fill="#E8546B" stroke-linecap="round"/>`;
    const arms = o.arms === false ? "" : o.wave
      ? `<path d="M56,10 q26,-10 30,-38" stroke="#2BA8E0" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="86" cy="-32" r="10" fill="#7FD9F7"/>
         <path d="M-56,26 q-20,10 -26,26" stroke="#2BA8E0" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="-84" cy="54" r="10" fill="#7FD9F7"/>`
      : `<path d="M56,26 q20,10 26,26" stroke="#2BA8E0" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="84" cy="54" r="10" fill="#7FD9F7"/>
         <path d="M-56,26 q-20,10 -26,26" stroke="#2BA8E0" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="-84" cy="54" r="10" fill="#7FD9F7"/>`;
    return `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})" opacity="${op}">
      <defs><radialGradient id="${g}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${form === "vapor" ? "#F4FBFF" : "#B9F0FF"}"/><stop offset=".55" stop-color="${form === "vapor" ? "#CFEFFC" : "#4CC3EE"}"/><stop offset="1" stop-color="${form === "vapor" ? "#9FD8F0" : "#1F86C9"}"/></radialGradient></defs>
      ${extra}${arms}
      <path d="${body}" fill="${fill}" stroke="#16679E" stroke-width="4"${form === "vapor" ? ' stroke-dasharray="10 8" fill-opacity=".8"' : ""}/>
      <ellipse cx="-30" cy="-30" rx="10" ry="20" fill="#fff" opacity=".6" transform="rotate(25 -30 -30)"/>
      ${eyes}<circle cx="-38" cy="28" r="8" fill="#FF8FA3" opacity=".55"/><circle cx="38" cy="28" r="8" fill="#FF8FA3" opacity=".55"/>${mouth}
    </g>`;
  }

  /* ---------- الأطفال: مريم وحمد ---------- */
  const SKIN = "#E9B48C", SKIN2 = "#D49A72";
  function arm(side, pose, color) {
    // side: 1 = يمين الرسم (x موجب)
    const sx = 46 * side;
    if (pose === "point" && side === 1) return `<path d="M${sx},-20 L${sx + 40},-70" stroke="${color}" stroke-width="22" stroke-linecap="round"/><circle cx="${sx + 44}" cy="-76" r="12" fill="${SKIN}"/>`;
    if (pose === "wave" && side === 1) return `<path d="M${sx},-20 q34,-20 36,-66" stroke="${color}" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="${sx + 36}" cy="-92" r="13" fill="${SKIN}"/>`;
    if (pose === "think" && side === -1) return `<path d="M${sx},-20 q-6,40 30,14" stroke="${color}" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="${sx + 30}" cy="-10" r="12" fill="${SKIN}"/>`;
    if (pose === "cheer") return `<path d="M${sx},-20 L${sx + 30 * side},-84" stroke="${color}" stroke-width="22" stroke-linecap="round"/><circle cx="${sx + 33 * side}" cy="-92" r="13" fill="${SKIN}"/>`;
    return `<path d="M${sx},-20 L${sx + 12 * side},44" stroke="${color}" stroke-width="22" stroke-linecap="round"/><circle cx="${sx + 13 * side}" cy="54" r="12" fill="${SKIN}"/>`;
  }
  function face(mood) {
    const eyes = `<ellipse cx="-17" cy="-128" rx="7" ry="9" fill="#2B1B12"/><ellipse cx="17" cy="-128" rx="7" ry="9" fill="#2B1B12"/><circle cx="-15" cy="-131" r="2.6" fill="#fff"/><circle cx="19" cy="-131" r="2.6" fill="#fff"/>`;
    const m = mood === "wow" ? `<ellipse cx="0" cy="-102" rx="8" ry="10" fill="#7A2E2E"/>`
      : mood === "think" ? `<path d="M-9,-104 q10,-4 18,2" stroke="#7A2E2E" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : `<path d="M-13,-108 q13,14 26,0" stroke="#7A2E2E" stroke-width="4" fill="#C9475B" stroke-linecap="round"/>`;
    return `${eyes}<circle cx="-30" cy="-110" r="7" fill="#F28B82" opacity=".45"/><circle cx="30" cy="-110" r="7" fill="#F28B82" opacity=".45"/>${m}`;
  }
  function hamad(x, y, s = 1, o = {}) {
    const pose = o.pose || "stand", shirt = "#3FA9F5", pants = "#1D3557";
    return `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="138" rx="56" ry="10" fill="#000" opacity=".15"/>
      <rect x="-30" y="40" width="26" height="92" rx="12" fill="${pants}"/><rect x="4" y="40" width="26" height="92" rx="12" fill="${pants}"/>
      <ellipse cx="-18" cy="132" rx="20" ry="10" fill="#2B2D42"/><ellipse cx="18" cy="132" rx="20" ry="10" fill="#2B2D42"/>
      ${arm(-1, pose, shirt)}${arm(1, pose, shirt)}
      <path d="M-48,-30 q48,-26 96,0 l-4,84 h-88z" fill="${shirt}"/><path d="M-14,-38 l14,18 l14,-18" fill="#fff"/>
      <rect x="-10" y="-62" width="20" height="24" fill="${SKIN2}"/>
      <circle cx="0" cy="-122" r="50" fill="${SKIN}"/><circle cx="-50" cy="-118" r="10" fill="${SKIN}"/><circle cx="50" cy="-118" r="10" fill="${SKIN}"/>
      <path d="M-52,-128 q-4,-56 52,-56 q56,0 52,56 q-14,-30 -40,-34 q-30,10 -64,34z" fill="#1E1A1A"/>
      ${face(o.mood)}</g>`;
  }
  function maryam(x, y, s = 1, o = {}) {
    const pose = o.pose || "stand", dress = "#7B5CD6", scarf = "#F7F7FB";
    return `<g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="138" rx="56" ry="10" fill="#000" opacity=".15"/>
      <rect x="-26" y="70" width="22" height="62" rx="10" fill="#3D2C6B"/><rect x="4" y="70" width="22" height="62" rx="10" fill="#3D2C6B"/>
      <ellipse cx="-16" cy="132" rx="18" ry="9" fill="#2B2D42"/><ellipse cx="16" cy="132" rx="18" ry="9" fill="#2B2D42"/>
      ${arm(-1, pose, dress)}${arm(1, pose, dress)}
      <path d="M-46,-30 q46,-24 92,0 l16,112 h-124z" fill="${dress}"/>
      <path d="M-62,-120 q0,-70 62,-70 q62,0 62,70 l4,96 q-66,20 -132,0z" fill="${scarf}" stroke="#D9DBEA" stroke-width="3"/>
      <ellipse cx="0" cy="-118" rx="44" ry="48" fill="${SKIN}"/>
      <path d="M-46,-140 q46,-44 92,0 q-10,-48 -46,-48 q-36,0 -46,48z" fill="${scarf}"/>
      ${face(o.mood)}</g>`;
  }

  /* ---------- عناصر الطبيعة ---------- */
  function sun(x, y, r = 50, o = {}) {
    const rays = Array.from({ length: 12 }, (_, i) => { const a = i * 30 + (o.spin || 0); return `<rect x="${-6}" y="${-r - 30}" width="12" height="22" rx="6" fill="#FFB52E" transform="rotate(${a})"/>`; }).join("");
    const g = id("sg");
    return `<g transform="translate(${x},${y})"><defs><radialGradient id="${g}"><stop offset="0" stop-color="#FFF6B0"/><stop offset=".7" stop-color="#FFD23F"/><stop offset="1" stop-color="#FFB52E"/></radialGradient></defs>
      ${o.glow ? `<circle r="${r * 2.2}" fill="#FFE08A" opacity=".25"/>` : ""}${rays}<circle r="${r}" fill="url(#${g})"/>
      ${o.face ? `<circle cx="-${r * .3}" cy="-${r * .1}" r="${r * .08}" fill="#8A4B00"/><circle cx="${r * .3}" cy="-${r * .1}" r="${r * .08}" fill="#8A4B00"/><path d="M-${r * .3},${r * .25} q${r * .3},${r * .25} ${r * .6},0" stroke="#8A4B00" stroke-width="${r * .07}" fill="none" stroke-linecap="round"/>` : ""}</g>`;
  }
  function cloud(x, y, s = 1, o = {}) {
    const c = o.dark ? "#8FA3B8" : o.color || "#FFFFFF", sh = o.dark ? "#6E8399" : "#D8E7F3";
    return `<g transform="translate(${x},${y}) scale(${s})" opacity="${o.op == null ? 1 : o.op}">
      <ellipse cx="0" cy="18" rx="92" ry="26" fill="${sh}"/>
      <circle cx="-50" cy="4" r="34" fill="${c}"/><circle cx="-8" cy="-18" r="46" fill="${c}"/><circle cx="42" cy="-4" r="36" fill="${c}"/><circle cx="72" cy="12" r="22" fill="${c}"/><circle cx="-80" cy="16" r="20" fill="${c}"/>
      <rect x="-86" y="6" width="166" height="32" rx="16" fill="${c}"/>
      ${o.face ? `<circle cx="-20" cy="0" r="5" fill="#33475B"/><circle cx="16" cy="0" r="5" fill="#33475B"/><path d="M-10,14 q8,8 16,0" stroke="#33475B" stroke-width="3" fill="none" stroke-linecap="round"/>` : ""}</g>`;
  }
  function drops(x, y, w, h, n = 14, t = 0, o = {}) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const dx = (i * 53.7) % w, ph = ((i * 37) % 100) / 100, yy = ((t * (o.speed || 1) + ph) % 1) * h;
      s += `<path d="M${x + dx},${y + yy} q-5,10 0,14 q5,-4 0,-14z" fill="${o.c || "#4CC3EE"}" opacity="${o.op || .9}"/>`;
    }
    return s;
  }
  function vapor(x, y, h = 120, n = 3, t = 0, o = {}) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const ph = (t * (o.speed || .6) + i / n) % 1, yy = y - ph * h, op = Math.sin(ph * Math.PI) * (o.op || .9);
      const xx = x + (i - (n - 1) / 2) * (o.gap || 40);
      s += `<path d="M${xx},${yy} q12,-12 0,-24 q-12,-12 0,-24" stroke="${o.c || "#FFFFFF"}" stroke-width="${o.sw || 6}" fill="none" stroke-linecap="round" opacity="${op.toFixed(3)}"/>`;
    }
    return s;
  }
  function palm(x, y, s = 1) {
    return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-6,0 q-6,-70 6,-140 l10,0 q-8,70 4,140z" fill="#8D6239"/>
      ${[-70, -30, 10, 50, 90, 140].map(a => `<path d="M2,-140 q40,-30 80,0 q-40,-10 -80,0z" fill="#2E9E5B" transform="rotate(${a - 20} 2 -140)"/>`).join("")}</g>`;
  }
  function sea(y, w, h, t = 0, o = {}) {
    const wv = Array.from({ length: Math.ceil(w / 80) + 2 }, (_, i) => `q20,-${o.amp || 8} 40,0 t40,0`).join(" ");
    const off = -((t * 40) % 80);
    return `<g><rect x="0" y="${y}" width="${w}" height="${h}" fill="${o.c || "#1E88C8"}"/>
      <path d="M${off},${y} ${wv} V${y + h} H${off} Z" fill="${o.c2 || "#2AA3DD"}"/>
      <path d="M${off - 40},${y + 22} ${wv}" stroke="#BFEAFF" stroke-width="3" fill="none" opacity=".5"/></g>`;
  }
  /* أبراج مركز البحرين التجاري العالمي (صورة ظلية مبسطة) */
  function skyline(x, y, s = 1, c = "#3E5C76") {
    return `<g transform="translate(${x},${y}) scale(${s})" fill="${c}">
      <rect x="-260" y="-40" width="60" height="40"/><rect x="-190" y="-70" width="40" height="70"/><rect x="-140" y="-52" width="50" height="52"/>
      <path d="M-70,0 L-60,-230 Q-30,-180 -20,0z"/><path d="M20,0 Q30,-180 60,-230 L70,0z"/>
      <rect x="-22" y="-80" width="44" height="7" rx="3"/><rect x="-22" y="-140" width="44" height="7" rx="3"/><rect x="-22" y="-195" width="44" height="7" rx="3"/>
      <circle cx="0" cy="-77" r="12" fill="none" stroke="${c}" stroke-width="3"/><circle cx="0" cy="-137" r="12" fill="none" stroke="${c}" stroke-width="3"/><circle cx="0" cy="-192" r="12" fill="none" stroke="${c}" stroke-width="3"/>
      <rect x="90" y="-90" width="40" height="90"/><rect x="140" y="-60" width="60" height="60"/><rect x="210" y="-110" width="34" height="110"/></g>`;
  }
  function hill(x, y, w, h, c = "#4CAF50", c2 = "#3E8E41") {
    return `<path d="M${x},${y} Q${x + w * .3},${y - h} ${x + w * .55},${y - h * .8} T${x + w},${y} Z" fill="${c}"/><path d="M${x + w * .2},${y} Q${x + w * .5},${y - h * .55} ${x + w},${y} Z" fill="${c2}" opacity=".6"/>`;
  }
  function mountain(x, y, w, h) {
    return `<path d="M${x},${y} L${x + w * .45},${y - h} L${x + w},${y}z" fill="#7C6A9E"/><path d="M${x + w * .45},${y - h} L${x + w * .35},${y - h * .72} L${x + w * .45},${y - h * .78} L${x + w * .55},${y - h * .7}z" fill="#FFFFFF"/>`;
  }
  function arrow(x1, y1, x2, y2, c = "#FFB52E", w = 10, bend = 0) {
    const mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2 - Math.abs(bend) * .3, a = Math.atan2(y2 - my, x2 - mx), L = w * 2.4;
    const p1 = [x2 - L * Math.cos(a - .5), y2 - L * Math.sin(a - .5)], p2 = [x2 - L * Math.cos(a + .5), y2 - L * Math.sin(a + .5)];
    return `<path d="M${x1},${y1} Q${mx},${my} ${x2 - Math.cos(a) * L * .6},${y2 - Math.sin(a) * L * .6}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="M${x2},${y2} L${p1[0]},${p1[1]} L${p2[0]},${p2[1]}z" fill="${c}"/>`;
  }
  const label = (x, y, t, o = {}) => {
    const w = o.w || Math.max(90, t.length * (o.s || 22) * .55 + 28), h = (o.s || 22) * 1.75;
    return `<g><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${o.bg || "#FFFFFF"}" stroke="${o.bc || "#16679E"}" stroke-width="3"/>${T(x, y + (o.s || 22) * .36, t, { s: o.s || 22, c: o.c || "#0B2A44" })}</g>`;
  };

  /* ---------- مشهد دورة الماء الكامل ---------- */
  function cycleScene(W = 1000, H = 600, o = {}) {
    const t = o.t || 0, lab = o.labels !== false, hi = o.hi || "", num = o.num !== false;
    const glow = k => hi === k ? `opacity="1"` : hi ? `opacity=".3"` : "";
    const L = (k, x, y, txt) => `<g ${glow(k)}>${label(x, y, txt, { bg: "#FFF3D6", bc: "#F08A1C", s: o.ls || 24 })}</g>`;
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD0F5"/><stop offset="1" stop-color="#E4F6FF"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#skyC)"/>
      ${sun(W * .88, H * .15, H * .08, { glow: true, spin: t * 20 })}
      ${sea(H * .7, W, H * .3, t)}
      ${mountain(W * .02, H * .72, W * .3, H * .5)}
      <path d="M0,${H * .64} Q${W * .2},${H * .5} ${W * .38},${H * .62} T${W * .6},${H * .72} L${W * .6},${H} L0,${H}Z" fill="#6CC070"/>
      <path d="M0,${H * .74} Q${W * .25},${H * .66} ${W * .45},${H * .78} T${W * .62},${H * .86} L${W * .62},${H} L0,${H}Z" fill="#4FA957"/>
      <path d="M${W * .12},${H * .64} q${W * .06},${H * .08} ${W * .16},${H * .1} t${W * .2},${H * .08} t${W * .14},${H * .06}" stroke="#2AA3DD" stroke-width="${H * .025}" fill="none" stroke-linecap="round"/>
      ${palm(W * .47, H * .79, H / 600 * .5)}${palm(W * .53, H * .83, H / 600 * .4)}
      ${cloud(W * .5, H * .16, H / 600 * 1.05, { face: o.face })}${cloud(W * .19, H * .2, H / 600 * 1.05, { dark: true })}
      <g ${glow("rain")}>${drops(W * .1, H * .28, W * .18, H * .28, 14, t)}</g>
      <g ${glow("evap")}>${vapor(W * .8, H * .68, H * .3, 3, t, { gap: W * .05 })}</g>
      <g ${glow("evap")}>${arrow(W * .7, H * .64, W * .68, H * .3, "#F08A1C", H * .02)}</g>
      <g ${glow("cond")}>${arrow(W * .62, H * .1, W * .36, H * .1, "#F08A1C", H * .02, 0)}</g>
      <g ${glow("rain")}>${arrow(W * .2, H * .3, W * .2, H * .54, "#F08A1C", H * .02)}</g>
      <g ${glow("run")}>${arrow(W * .32, H * .8, W * .66, H * .9, "#F08A1C", H * .02, -30)}</g>
      ${lab ? L("evap", W * .8, H * .48, (num ? "١ " : "") + "التبخّر") + L("cond", W * .5, H * .32, (num ? "٢ " : "") + "التكاثف") + L("rain", W * .33, H * .44, (num ? "٣ " : "") + "الهطول") + L("run", W * .82, H * .9, (num ? "٤ " : "") + "الجريان السطحي") : ""}
    </svg>`;
  }

  return { T, nada, hamad, maryam, sun, cloud, drops, vapor, palm, sea, skyline, hill, mountain, arrow, label, cycleScene };
})();
