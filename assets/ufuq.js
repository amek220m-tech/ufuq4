/* أُفق 4 — أدوات مشتركة: الصوت، القراءة الصوتية، الحفظ، المرشد «سهيل»، السحب والإفلات */
window.U = (() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const prefs = load("ufuq4-prefs", { sound: true });

  let ac;
  function beep(f, t = 0.09, type = "sine", delay = 0) {
    if (!prefs.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + delay;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(.12, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + t);
      o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + t);
    } catch (e) {}
  }
  const sfx = {
    tap: () => beep(620, .06),
    ok: () => { beep(660, .1); beep(880, .14, "sine", .1); },
    no: () => beep(220, .18, "triangle"),
    win: () => { [523, 659, 784, 1046].forEach((f, i) => beep(f, .16, "sine", i * .12)); }
  };

  function toast(m) {
    let t = $("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = m; t.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("on"), 2400);
  }

  let warned = false;
  function speak(text) {
    try {
      if (!("speechSynthesis" in window)) return toast("القراءة الصوتية غير متاحة على هذا الجهاز");
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.lang = "ar-SA"; u.rate = .85;
      const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("ar"));
      if (v) u.voice = v; else if (!warned) { warned = true; toast("قد لا يتوفر صوت عربي على هذا الجهاز"); }
      speechSynthesis.speak(u);
    } catch (e) { toast("القراءة الصوتية غير متاحة"); }
  }
  const hush = () => { try { speechSynthesis.cancel(); } catch (e) {} };
  try { speechSynthesis.getVoices(); } catch (e) {}

  const sayIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';

  /* المرشد «سهيل» — روبوت السفينة (رسم أصلي) */
  const guide = (mood = "") => `<svg viewBox="0 0 74 84" role="img" aria-label="سهيل، مرشد السفينة">
    <line x1="37" y1="4" x2="37" y2="16" stroke="#AEB6E3" stroke-width="3"/><circle cx="37" cy="5" r="5" fill="#FF8A3D"/>
    <rect x="10" y="14" width="54" height="40" rx="16" fill="#EEF1FF"/><rect x="17" y="22" width="40" height="22" rx="11" fill="#16183A"/>
    <circle cx="29" cy="33" r="5" fill="#5FE1E6"/><circle cx="45" cy="33" r="5" fill="#5FE1E6"/>
    ${mood === "happy" ? '<path d="M28 39 q9 7 18 0" stroke="#5FE1E6" stroke-width="2.5" fill="none"/>' : ""}
    <rect x="18" y="56" width="38" height="24" rx="10" fill="#FF8A3D"/><circle cx="37" cy="68" r="5" fill="#FFD166"/>
    <rect x="4" y="58" width="12" height="6" rx="3" fill="#EEF1FF"/><rect x="58" y="58" width="12" height="6" rx="3" fill="#EEF1FF"/></svg>`;

  const params = new URLSearchParams(location.search);
  const weak = (params.get("weak") || "").split(",").map(s => s.trim()).filter(Boolean);
  const diag = load("ufuq4-diag-v1", null);
  const name = () => (diag && diag.name) || "";

  /* السحب والإفلات + بديل اللمس (المس العنصر ثم المس المكان) */
  function dnd(root, { items = ".drag", targets = ".drop", onDrop }) {
    let sel = null, ghost = null, sx = 0, sy = 0, moved = false;
    const clear = () => { root.querySelectorAll(items).forEach(e => e.classList.remove("sel")); sel = null; };
    root.addEventListener("pointerdown", e => {
      const it = e.target.closest(items); if (!it || it.classList.contains("placed")) return;
      sel = it; sx = e.clientX; sy = e.clientY; moved = false;
      root.querySelectorAll(items).forEach(x => x.classList.toggle("sel", x === it));
      it.setPointerCapture && it.setPointerCapture(e.pointerId);
    });
    root.addEventListener("pointermove", e => {
      if (!sel || e.buttons === 0) return;
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 8) return;
      if (!moved) { moved = true; ghost = sel.cloneNode(true); ghost.style.cssText = "position:fixed;pointer-events:none;z-index:60;opacity:.9;transform:translate(-50%,-50%) scale(1.05)"; document.body.appendChild(ghost); }
      ghost.style.left = e.clientX + "px"; ghost.style.top = e.clientY + "px";
    });
    root.addEventListener("pointerup", e => {
      if (ghost) { ghost.remove(); ghost = null; }
      if (sel && moved) {
        const el = document.elementFromPoint(e.clientX, e.clientY), tg = el && el.closest(targets);
        if (tg) { onDrop(sel, tg); clear(); } moved = false; return;
      }
      if (!sel) return;
    });
    root.addEventListener("click", e => {
      const tg = e.target.closest(targets);
      const it = e.target.closest(items);
      if (tg && sel && (!it || it.classList.contains("placed"))) { onDrop(sel, tg); clear(); }
    });
    root.addEventListener("keydown", e => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const it = e.target.closest(items), tg = e.target.closest(targets);
      if (it) { e.preventDefault(); sel = it; root.querySelectorAll(items).forEach(x => x.classList.toggle("sel", x === it)); }
      else if (tg && sel) { e.preventDefault(); onDrop(sel, tg); clear(); }
    });
  }

  function topbar(el, here) {
    el.innerHTML = `<a class="brand" href="${here}../">أُفق 4 · شفرة المدارات</a>
      <nav><a class="btn ghost small" href="${here}../gate/">بوابة المهمات</a>
      <button class="btn ghost small" id="muteBtn" aria-pressed="${!prefs.sound}">${prefs.sound ? "الأصوات: تعمل" : "الأصوات: متوقفة"}</button></nav>`;
    $("muteBtn").onclick = () => { prefs.sound = !prefs.sound; save("ufuq4-prefs", prefs); $("muteBtn").textContent = prefs.sound ? "الأصوات: تعمل" : "الأصوات: متوقفة"; $("muteBtn").setAttribute("aria-pressed", !prefs.sound); };
  }

  return { $, esc, load, save, beep, sfx, toast, speak, hush, sayIcon, guide, weak, name, dnd, topbar, params };
})();
