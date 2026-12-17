/* رحلة نَدى — محرك التقييمات (مبني على محرك أُفق 4) (المسارات والتقييم النهائي)
   window.CHECK = { key, title, sub, color, need, skills:{code:{name,link}}, forms:[[q...],[q...]], pass:{t,href,label}, intro }
   q = { s:"K1.1", p:"السؤال", fig?:"svg/html", o:[...], c:0, why:"شرح الصحيح", w?:[شرح لكل بديل خاطئ] } */
(() => {
  const C = window.CHECK, {$, esc, sfx, speak, hush} = U, L = ["أ","ب","ج","د"];
  const st = U.load(C.key, { form:0, tries:[] });
  let Q = [], i = 0, ans = [], locked = false;
  document.documentElement.style.setProperty("--accent", C.color || "var(--orb)");

  document.body.insertAdjacentHTML("beforeend", `<style>
  .ck h1{font-size:clamp(28px,5vw,42px);font-weight:900}.ck .sub{color:var(--mute);margin:6px 0 14px}
  .ck .meta{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0 16px}.ck .meta span{background:var(--sp2);border:1px solid var(--line);border-radius:12px;padding:4px 14px;font-weight:700}
  .ck .qh{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap}
  .ck .dots{display:flex;gap:6px;flex-wrap:wrap}.ck .dots i{width:22px;height:8px;border-radius:5px;background:var(--sp3)}.ck .dots i.r{background:var(--ok)}.ck .dots i.x{background:var(--no)}.ck .dots i.c{background:var(--sun)}
  .ck .qt{font-size:clamp(21px,3.2vw,27px);font-weight:700;margin:4px 0 10px}
  .ck .fig{margin:8px auto;max-width:620px}.ck .fig svg{display:block;width:100%;border-radius:16px;background:#0B0F2A;border:1px solid var(--line)}
  .ck .fig table{width:100%;border-collapse:collapse;text-align:center;font-size:18px}.ck .fig th{background:var(--sp3);padding:6px}.ck .fig td{border:1px solid var(--line);padding:6px}
  .ck .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:12px}
  .ck .opt{display:flex;gap:10px;align-items:center;text-align:start;min-height:58px;padding:8px 14px;border-radius:16px;background:var(--sp);border:2px solid var(--line);font-size:19px;font-weight:700}
  .ck .opt i{font-style:normal;flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--sp3);color:var(--accent);font-weight:900}
  .ck .opt[aria-checked=true]{border-color:var(--sun)}.ck .opt.ok{border-color:var(--ok);background:#173D36}.ck .opt.no{border-color:var(--no);background:#3D1A2A}
  .ck .nav{display:flex;justify-content:flex-end;gap:10px;margin-top:14px}
  .ck .score{display:grid;grid-template-columns:auto minmax(0,1fr);gap:22px;align-items:center}
  .ck .ring{width:170px;height:170px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:44px;background:conic-gradient(var(--c) calc(var(--p)*1%),var(--sp3) 0)}
  .ck .ring span{display:grid;place-items:center;width:132px;height:132px;border-radius:50%;background:var(--sp);line-height:1.1}.ck .ring small{font-size:15px;color:var(--mute)}
  .ck .rows{display:grid;gap:8px;margin-top:10px}.ck .row{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:8px 12px;border-radius:12px;background:var(--sp)}
  .ck .rv{border-radius:14px;padding:10px 14px;background:var(--sp);border-inline-start:6px solid var(--c);margin-top:8px}
  .ck .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
  @media(max-width:560px){.ck .score{grid-template-columns:1fr;justify-items:center;text-align:center}}
  </style>
  <div class="wrap ck"><div class="topbar" id="top"></div>
    <section id="cIntro"><div class="guide"><div>${U.guide("happy")}</div><div class="bubble" id="cMsg"></div></div>
      <div class="card"><h1>${esc(C.title)}</h1><p class="sub">${esc(C.sub)}</p>
      <div class="meta"><span>${C.forms[0].length} أسئلة</span><span>النجاح: ${C.need} من ${C.forms[0].length} (80% فأكثر)</span><span>تغذية راجعة بعد كل سؤال</span></div>
      <button class="btn" id="cGo">ابدأ</button> <span id="cPrev" style="color:var(--mute);font-size:15px"></span></div></section>
    <section id="cQ" hidden><div class="card">
      <div class="qh"><b id="cN"></b><div class="dots" id="cDots"></div><button class="say" id="cSay">${U.sayIcon}استمع</button></div>
      <div class="qt" id="cQt"></div><div class="fig" id="cFig"></div><div class="opts" id="cOpts" role="radiogroup"></div>
      <div id="cFb" aria-live="polite"></div>
      <div class="nav"><button class="btn" id="cCheck" disabled>تحقّق</button><button class="btn" id="cNext" hidden>التالي</button></div></div></section>
    <section id="cRes" hidden><div class="card"><div class="score"><div class="ring" id="cRing"></div><div><h1 id="cRt"></h1><p class="sub" id="cRs"></p></div></div>
      <h3 style="margin-top:18px">مهاراتك في هذا التقييم</h3><div class="rows" id="cSk"></div>
      <div class="acts" id="cActs"></div>
      <details style="margin-top:14px"><summary style="cursor:pointer;font-weight:700">راجع إجاباتك</summary><div id="cRv"></div></details></div></section>
  </div>`);
  U.topbar($("top"), "../");
  const nm = U.name();
  $("cMsg").textContent = (nm ? `يا ${nm}، ` : "") + C.intro;
  if (st.tries.length) { const t = st.tries[st.tries.length-1]; $("cPrev").textContent = `آخر محاولة: ${t.got} من ${t.n}${t.pass ? " (اجتزت)" : ""}`; }
  const show = id => ["cIntro","cQ","cRes"].forEach(x => $(x).hidden = x !== id);

  function start() {
    Q = C.forms[st.form % C.forms.length]; i = 0; ans = Array(Q.length).fill(null);
    $("cDots").innerHTML = Q.map(() => "<i></i>").join(""); show("cQ"); render();
  }
  function render() {
    hush(); locked = false; const q = Q[i];
    $("cN").textContent = `السؤال ${i+1} من ${Q.length}`;
    [...$("cDots").children].forEach((d,j) => d.className = j === i ? "c" : ans[j] === null ? "" : ans[j] === Q[j].c ? "r" : "x");
    $("cQt").textContent = q.p; $("cFig").innerHTML = q.fig || "";
    $("cOpts").innerHTML = q.o.map((o,j) => `<button class="opt" role="radio" aria-checked="false" data-j="${j}"><i>${L[j]}</i><span>${esc(o)}</span></button>`).join("");
    $("cFb").innerHTML = ""; $("cCheck").hidden = false; $("cCheck").disabled = true; $("cNext").hidden = true;
    window.scrollTo(0, 0);
  }
  $("cOpts").onclick = e => { const b = e.target.closest(".opt"); if (!b || locked) return; sfx.tap();
    [...$("cOpts").children].forEach(x => x.setAttribute("aria-checked", x === b)); $("cCheck").disabled = false; };
  $("cCheck").onclick = () => {
    const b = $("cOpts").querySelector('[aria-checked="true"]'); if (!b) return;
    const q = Q[i], j = +b.dataset.j, ok = j === q.c; ans[i] = j; locked = true;
    b.classList.add(ok ? "ok" : "no"); if (!ok) $("cOpts").children[q.c].classList.add("ok");
    const sk = C.skills[q.s];
    const why = ok ? q.why : ((q.w && q.w[j]) ? q.w[j] + " " : "") + q.why;
    $("cFb").innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><b>${ok ? "إجابة صحيحة!" : "ليست صحيحة هذه المرة."}</b> ${esc(why)}${!ok && sk && sk.link ? ` <a href="${sk.link}">راجع: ${esc(sk.name)}</a>` : ""}</div>`;
    ok ? sfx.ok() : sfx.no();
    $("cCheck").hidden = true; $("cNext").hidden = false; $("cNext").textContent = i === Q.length-1 ? "اعرض نتيجتي" : "التالي"; $("cNext").focus();
    [...$("cDots").children][i].className = ok ? "r" : "x";
  };
  $("cNext").onclick = () => { if (i < Q.length-1) { i++; render(); } else result(); };
  $("cSay").onclick = () => { const q = Q[i]; speak(q.p + ". " + q.o.map((o,j) => L[j] + ": " + o).join(". ")); };
  $("cGo").onclick = () => { sfx.tap(); start(); };

  function result() {
    hush();
    const got = Q.filter((q,j) => ans[j] === q.c).length, pass = got >= C.need, p = Math.round(got / Q.length * 100);
    st.tries.push({ form: st.form % C.forms.length, got, n: Q.length, pass, at: new Date().toLocaleString("ar") }); st.form++; U.save(C.key, st);
    const ring = $("cRing"); ring.style.setProperty("--p", p); ring.style.setProperty("--c", pass ? "var(--ok)" : "var(--mid)");
    ring.innerHTML = `<span>${got}/${Q.length}<small>${p}%</small></span>`;
    $("cRt").textContent = pass ? C.pass.t : "اقتربت! تحتاج تدريبًا قصيرًا";
    $("cRs").textContent = pass ? `أجبت عن ${got} من ${Q.length} إجابة صحيحة، وهذا يحقق محك الاجتياز (80%).`
      : `أجبت عن ${got} من ${Q.length}، والمطلوب ${C.need}. راجع المهارات المعلّمة أدناه، ثم أعد المحاولة بأسئلة جديدة مكافئة.`;
    const codes = [...new Set(Q.map(q => q.s))];
    $("cSk").innerHTML = codes.map(c => { const qs = Q.map((q,j) => [q,j]).filter(([q]) => q.s === c), g = qs.filter(([q,j]) => ans[j] === q.c).length, okk = g === qs.length, sk = C.skills[c] || {name:c};
      return `<div class="row"><span>${okk ? "✓" : "✗"} ${esc(sk.name)}</span>${okk ? `<b style="color:var(--ok)">متقنة</b>` : (sk.link ? `<a class="btn small ghost" href="${sk.link}">راجع</a>` : `<b style="color:var(--no)">تحتاج مراجعة</b>`)}</div>`; }).join("");
    const nm = U.name(), copyTxt = [`رحلة نَدى — ${C.title}`, nm ? `الاسم: ${nm}` : "", `النتيجة: ${got} من ${Q.length} (${p}%) — ${pass ? "اجتاز" : "لم يجتز بعد"}`, `المحاولة: ${st.tries.length}`, `الإجابات: ` + Q.map((q,j) => `${j+1}${ans[j]===q.c?"✓":"✗"}`).join(" ")].filter(Boolean).join("\n");
    $("cActs").innerHTML = (pass ? `<a class="btn" href="${C.pass.href}">${esc(C.pass.label)}</a>` : `<button class="btn" id="cAgain">أعد المحاولة بأسئلة جديدة</button>`)
      + (C.back ? `<a class="btn ghost" href="${C.back.href}">${esc(C.back.label)}</a>` : "")
      + `<button class="btn ghost" id="cCopy">انسخ نتيجتي للمعلم</button>`;
    if (!pass) $("cAgain").onclick = start;
    $("cCopy").onclick = async () => { try { await navigator.clipboard.writeText(copyTxt); U.toast("نُسخت النتيجة"); } catch (e) { U.toast("تعذّر النسخ، التقط صورة للشاشة"); } };
    $("cRv").innerHTML = Q.map((q,j) => { const ok = ans[j] === q.c; return `<div class="rv" style="--c:${ok ? "var(--ok)" : "var(--no)"}"><b>${j+1}. ${esc(q.p)}</b><div style="color:var(--mute);font-size:15px">إجابتك: ${L[ans[j]]}) ${esc(q.o[ans[j]])}${ok ? "" : ` · الصحيحة: ${L[q.c]}) ${esc(q.o[q.c])}`}</div><div>${esc(q.why)}</div></div>`; }).join("");
    show("cRes"); pass ? sfx.win() : sfx.no(); window.scrollTo(0,0);
  }
})();
