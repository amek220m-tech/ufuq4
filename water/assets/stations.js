/* رحلة نَدى — محرك المحطات (مدرسة القطرات، بعثة الغيمة، مختبر الطقس)
   window.ST = { key, title, sub, color, intro, stations:[{ t, s:[codes], say, html, act }], done:{href,label,t}, check:{href,label} }
   act: { type:"mcq", q, o:[...], c, ok, no } | { type:"order", q, items:[...correct order], ok, no }
        | { type:"sort", q, bins:[...], items:[[text,binIndex]], ok } | { type:"sim", mount(el, done) } */
(() => {
  const C = window.ST, {$, esc, sfx, speak, hush, toast} = U, L = ["أ","ب","ج","د"];
  const st = U.load(C.key, { done: [] });
  document.documentElement.style.setProperty("--accent", C.color);
  document.body.insertAdjacentHTML("beforeend", `<style>
  .sx h1{font-size:clamp(26px,4.6vw,40px);font-weight:900}.sx .sub{color:var(--mute);margin:4px 0 12px}
  .sx .map{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:12px 0}
  .sx .stn{display:grid;gap:4px;justify-items:center;text-align:center;padding:12px 8px;border-radius:18px;background:var(--sp2);border:2px solid var(--line);font-weight:700;font-size:15px}
  .sx .stn b{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--sp3);color:var(--accent);font-size:20px}
  .sx .stn.on{border-color:var(--accent)}.sx .stn.ok b{background:var(--ok);color:#14243A}.sx .stn.weak:after{content:"مقترحة لك";font-size:12px;color:var(--mid)}
  .sx .teach{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px;align-items:center}
  .sx .teach p{font-size:19px;margin:0 0 8px}.sx .fig svg,.sx .fig img{display:block;width:100%;border-radius:16px;border:1px solid var(--line);background:#fff}
  .sx .act{margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)}.sx .act h3{font-size:20px;margin-bottom:8px;color:var(--accent)}
  .sx .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
  .sx .opt{display:flex;gap:10px;align-items:center;text-align:start;min-height:54px;padding:8px 14px;border-radius:16px;background:var(--sp);border:2px solid var(--line);font-size:18px;font-weight:700}
  .sx .opt i{font-style:normal;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--sp3);color:var(--accent);font-weight:900;flex:none}
  .sx .opt.ok{border-color:var(--ok);background:#163F35}.sx .opt.no{border-color:var(--no);background:#40202C}
  .sx .chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.sx .chip{padding:8px 16px;border-radius:999px;background:var(--sp);border:2px solid var(--accent);font-weight:700;font-size:18px;touch-action:none}
  .sx .chip.sel{background:var(--accent);color:#14243A}.sx .chip.placed{opacity:.35;pointer-events:none}
  .sx .seq{min-height:52px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px;border-radius:14px;border:2px dashed var(--line)}
  .sx .bins{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:8px}
  .sx .bin{min-height:120px;border-radius:16px;border:2px dashed var(--accent);padding:8px;background:var(--sp)}.sx .bin h4{margin:0 0 6px;text-align:center;font-size:18px}
  .sx .bin .chip{display:inline-block;margin:3px;font-size:15px;padding:4px 10px;border-color:var(--ok)}
  .sx .nav{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:16px}
  .sx .badge{display:inline-flex;align-items:center;gap:6px;background:var(--ok);color:#14243A;border-radius:999px;padding:2px 12px;font-weight:900;font-size:14px}
  @media(max-width:720px){.sx .teach{grid-template-columns:1fr}}
  </style>
  <div class="wrap sx"><div class="topbar" id="top"></div>
    <div class="guide"><div id="g"></div><div class="bubble"><span id="msg"></span> <button class="say" id="say" style="margin-top:6px">${U.sayIcon}استمع</button></div></div>
    <h1>${esc(C.title)}</h1><p class="sub">${esc(C.sub)}</p>
    <div class="map" id="map"></div>
    <div class="card" id="box"></div>
  </div>`);
  U.topbar($("top"), "");
  $("g").innerHTML = U.guide("happy");
  const weak = U.weak, nm = U.name();
  let cur = Math.max(0, Math.min(C.stations.length - 1, (+U.params.get("station") || 1) - 1));
  if (!U.params.get("station")) { const f = C.stations.findIndex((s, i) => !st.done.includes(i)); if (f >= 0) cur = f; }
  const isWeak = s => weak.length && s.s.some(c => weak.includes(c));
  function drawMap() {
    $("map").innerHTML = C.stations.map((s, i) => `<button class="stn${i === cur ? " on" : ""}${st.done.includes(i) ? " ok" : ""}${isWeak(s) && !st.done.includes(i) ? " weak" : ""}" data-i="${i}"><b>${st.done.includes(i) ? "✓" : i + 1}</b>${esc(s.t)}</button>`).join("");
  }
  $("map").onclick = e => { const b = e.target.closest(".stn"); if (b) { cur = +b.dataset.i; sfx.tap(); render(); } };
  function finish() {
    if (!st.done.includes(cur)) { st.done.push(cur); U.save(C.key, st); }
    sfx.win(); drawMap();
    $("afb").innerHTML += ` <span class="badge">🏅 ربحت شارة المحطة ${cur + 1}</span>`;
    $("nx").hidden = false;
  }
  function render() {
    hush(); drawMap(); const s = C.stations[cur];
    $("msg").textContent = (cur === 0 && nm ? `أهلًا يا ${nm}! ` : "") + s.say;
    $("box").innerHTML = `<div class="teach"><div><h2 style="font-size:24px;margin-bottom:8px">المحطة ${cur + 1}: ${esc(s.t)}</h2>${s.html}</div><div class="fig">${s.fig || ""}</div></div>
      <div class="act"><h3>🎯 ${esc(s.act.q)}</h3><div id="area"></div><div id="afb" aria-live="polite"></div></div>
      <div class="nav"><button class="btn ghost small" id="pv" ${cur === 0 ? "disabled" : ""}>المحطة السابقة</button>
      ${cur === C.stations.length - 1 ? `<a class="btn" id="nx" href="${C.check.href}" ${st.done.includes(cur) ? "" : "hidden"}>${esc(C.check.label)}</a>` : `<button class="btn" id="nx" ${st.done.includes(cur) ? "" : "hidden"}>المحطة التالية</button>`}</div>`;
    $("pv").onclick = () => { cur--; render(); };
    if (cur < C.stations.length - 1) $("nx").onclick = () => { cur++; render(); };
    const A = s.act, area = $("area"), fb = (ok, t) => { $("afb").innerHTML = `<div class="fb ${ok ? "ok" : "no"}">${esc(t)}</div>`; ok ? sfx.ok() : sfx.no(); };
    if (A.type === "mcq") {
      area.innerHTML = `<div class="opts">${A.o.map((o, j) => `<button class="opt" data-j="${j}"><i>${L[j]}</i><span>${esc(o)}</span></button>`).join("")}</div>`;
      area.onclick = e => { const b = e.target.closest(".opt"); if (!b) return; const j = +b.dataset.j;
        [...area.querySelectorAll(".opt")].forEach(x => x.className = "opt");
        if (j === A.c) { b.className = "opt ok"; fb(true, A.ok); finish(); } else { b.className = "opt no"; fb(false, A.no); } };
    } else if (A.type === "order") {
      const sh = A.items.map((t, i) => [t, i]).sort((a, b) => ((a[1] * 7 + 3) % 5) - ((b[1] * 7 + 3) % 5));
      area.innerHTML = `<div class="chips" id="pool">${sh.map(([t, i]) => `<button class="chip" data-i="${i}">${esc(t)}</button>`).join("")}</div><div class="seq" id="seq"></div><button class="btn ghost small" id="rs" style="margin-top:8px">من جديد</button>`;
      let picked = [];
      $("pool").onclick = e => { const b = e.target.closest(".chip"); if (!b || b.classList.contains("placed")) return; sfx.tap(); b.classList.add("placed"); picked.push(+b.dataset.i);
        $("seq").innerHTML = picked.map(i => `<span class="chip">${esc(A.items[i])}</span>`).join(" ← ");
        if (picked.length === A.items.length) { const ok = picked.every((v, k) => v === k); fb(ok, ok ? A.ok : A.no); if (ok) finish(); } };
      $("rs").onclick = () => { picked = []; $("seq").innerHTML = ""; $("afb").innerHTML = ""; area.querySelectorAll("#pool .chip").forEach(c => c.classList.remove("placed")); };
    } else if (A.type === "sort") {
      area.innerHTML = `<p style="margin:0;color:var(--mute)">اسحب كل بطاقة إلى صندوقها، أو المس البطاقة ثم المس الصندوق.</p><div class="chips" id="pool">${A.items.map(([t], i) => `<button class="chip drag" data-i="${i}">${esc(t)}</button>`).join("")}</div>
        <div class="bins">${A.bins.map((b, k) => `<div class="bin drop" data-k="${k}" tabindex="0"><h4>${esc(b)}</h4></div>`).join("")}</div>`;
      let left = A.items.length;
      U.dnd(area, { items: ".drag", targets: ".drop", onDrop: (it, tg) => {
        const i = +it.dataset.i, k = +tg.dataset.k;
        if (A.items[i][1] === k) { it.classList.add("placed"); tg.insertAdjacentHTML("beforeend", `<span class="chip">${esc(A.items[i][0])}</span>`); sfx.ok(); left--;
          if (!left) { fb(true, A.ok); finish(); } else $("afb").innerHTML = `<div class="fb ok">صحيح! بقي ${left}.</div>`; }
        else { fb(false, `«${A.items[i][0]}» ليست في «${A.bins[k]}». ` + (A.no || "فكّر: هل هي صلبة أم سائلة أم غازية؟")); } } });
    } else if (A.type === "sim") {
      A.mount(area, ok => { if (ok) finish(); }, fb);
    }
    if (st.done.includes(cur)) $("afb").innerHTML = `<span class="badge">✓ أنهيت هذه المحطة</span>`;
    window.scrollTo(0, 0);
  }
  $("say").onclick = () => { const s = C.stations[cur]; speak(s.say + ". " + s.html.replace(/<[^>]+>/g, " ") + ". " + s.act.q); };
  render();
})();
