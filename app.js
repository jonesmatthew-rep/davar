(function () {
  "use strict";
  const LESSONS = window.DAVAR_LESSONS, LETTERS = window.DAVAR_LETTERS, READINGS = window.DAVAR_READINGS;
  const UNITS = window.DAVAR_UNITS || [{ id: 1, title: "Lessons" }];
  const PASSAGES = window.DAVAR_PASSAGES || [{ id: "all", ref: "Scripture", lesson: 1 }];
  const COURSE = window.DAVAR_COURSE || { reads: PASSAGES[PASSAGES.length - 1].ref };
  const versesOf = pid => READINGS.filter(r => (r.passage || PASSAGES[0].id) === pid);
  const ITEMS = {}; LESSONS.forEach(l => l.items.forEach(it => { it.lesson = l.id; ITEMS[it.id] = it; }));
  const DAY = 86400000, INTERVALS = [0, 1, 2, 4, 8, 16, 32]; // days per review box

  /* ---------- storage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("davar-" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("davar-" + k, JSON.stringify(v)); } catch (e) {} }
  };
  let progress = store.get("progress", { done: [] });     // completed lesson ids
  let cards = store.get("cards", {});                      // item id -> {box, due}
  const save = () => { store.set("progress", progress); store.set("cards", cards); };

  /* ---------- audio ---------- */
  let player = null;
  function play(name, slow) {
    if (!name) return;
    try {
      if (player) player.pause();
      player = new Audio("audio/" + name + ".mp3");
      player.playbackRate = slow ? 0.7 : 1;
      if ("preservesPitch" in player) player.preservesPitch = true;
      const p = player.play(); if (p && p.catch) p.catch(() => {});
    } catch (e) {}
  }

  /* ---------- speaking coach ---------- */
  // Uses the browser's built-in speech recognition (Chrome: Google, Safari: Apple), set to Hebrew.
  // It checks whether the recognizer understood the target word(s); spelling differences between
  // biblical and modern Hebrew (extra ו/י, final letters, vowel points) are ignored.
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  let activeRec = null;
  const NIQQUD = /[֑-ׇ]/g, FINALS = { "ך": "כ", "ם": "מ", "ן": "נ", "ף": "פ", "ץ": "צ" };
  const hebWords = s => String(s).replace(NIQQUD, "").replace(/[^א-ת\s]/g, " ").trim().split(/\s+/).filter(Boolean);
  const skel = w => { w = w.replace(/[ךםןףץ]/g, c => FINALS[c]); return w[0] + w.slice(1).replace(/[וי]/g, ""); };
  function checkSpeech(alts, target) {
    const T = hebWords(target).map(skel);
    let best = null;
    alts.forEach(a => {
      const H = hebWords(a).map(skel);
      const hits = T.map(t => H.includes(t));
      const n = hits.filter(Boolean).length;
      if (!best || n > best.n) best = { n, hits, heard: a.trim() };
    });
    return best ? { ok: best.n === T.length, heard: best.heard, hits: best.hits } : { ok: false, heard: "", hits: T.map(() => false) };
  }
  const SPEECH_ERRORS = {
    "not-allowed": "The microphone is blocked. Allow it for this site in your browser settings.",
    "service-not-allowed": "The microphone is blocked. Allow it for this site in your browser settings.",
    "no-speech": "I didn't hear anything. Tap and speak a little louder.",
    "audio-capture": "No microphone was found.",
    "network": "Checking your speech needs an internet connection.",
    "language-not-supported": "This browser can't recognize Hebrew."
  };
  function sayBox(it, el, onResult) {
    if (!el) return;
    if (!SR) { el.hidden = true; return; }
    el.innerHTML = `<button class="mic">🎙 Say it</button><div class="heard" aria-live="polite"></div>`;
    const btn = el.querySelector(".mic"), out = el.querySelector(".heard");
    const idle = () => { btn.classList.remove("on"); btn.textContent = "🎙 Say it"; };
    btn.onclick = () => {
      if (activeRec) { try { activeRec.stop(); } catch (e) {} return; }
      if (player) player.pause();
      let rec, settled = false;
      try { rec = new SR(); } catch (e) { out.className = "heard bad"; out.textContent = "Speech checking isn't available in this browser."; return; }
      rec.lang = "he-IL"; rec.interimResults = false; rec.maxAlternatives = 5; rec.continuous = false;
      rec.onresult = e => {
        settled = true;
        const res = checkSpeech(Array.from(e.results[0]).map(a => a.transcript), it.h);
        const words = it.h.split(/\s+/);
        if (res.ok) {
          out.className = "heard good";
          out.innerHTML = `✓ Yes! I heard <span class="heb-inline">${esc(res.heard)}</span>`;
        } else {
          out.className = "heard bad";
          const marked = words.length > 1 ? `<div class="heb-line" dir="rtl">${words.map((w, i) => `<span class="${res.hits[i] ? "w-ok" : "w-miss"}">${w}</span>`).join(" ")}</div>` : "";
          out.innerHTML = `${marked}Not quite. I heard <span class="heb-inline">${esc(res.heard) || "nothing clear"}</span>. Listen and try again.`;
        }
        if (onResult) onResult(res.ok);
      };
      rec.onerror = e => { settled = true; out.className = "heard bad"; out.textContent = SPEECH_ERRORS[e.error] || "Something went wrong. Tap and try again."; };
      rec.onend = () => { activeRec = null; idle(); if (!settled) { out.className = "heard"; out.textContent = "I didn't catch that. Tap and try again."; } };
      try { rec.start(); } catch (e) { out.className = "heard bad"; out.textContent = "Couldn't start the microphone. Try again."; return; }
      activeRec = rec;
      btn.classList.add("on"); btn.textContent = "● Listening… tap to stop";
      out.className = "heard"; out.textContent = "Say it now.";
    };
  }

  /* ---------- helpers ---------- */
  // Wrap each run of Hebrew (several words joined by spaces or a maqaf count as one run) so it
  // keeps right-to-left word order inside English sentences.
  const HEB_RUN = /[\u0590-\u05FF](?:[\u0590-\u05FF\s\u05BE]*[\u0590-\u05FF])?/g;
  const hebPhrases = str => String(str).replace(HEB_RUN, m => `<span class="heb-inline" dir="rtl">${m}</span>`);
  const $ = s => document.querySelector(s);
  const view = () => $("#view");
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter() : null;
  const glyphs = str => seg ? [...seg.segment(str)].length : Math.ceil([...str].length / 2);
  const picHTML = (it, extra = "") => it.img
    ? `<div class="pic img ${extra}" aria-hidden="true" data-pic="${esc(it.pic || "")}" data-multi="${glyphs(it.pic || "") >= 3 ? 1 : ""}"><img src="${it.img}" alt="" decoding="async"></div>`
    : `<div class="pic ${it.size || ""} ${glyphs(it.pic) >= 3 ? "multi" : ""} ${extra}" aria-hidden="true">${it.pic}</div>`;
  // A picture that fails to load (not drawn yet, or offline before it was cached) falls back to its emoji.
  document.addEventListener("error", e => {
    const box = e.target.tagName === "IMG" && e.target.parentElement;
    if (!box || !box.classList.contains("img") || !box.dataset.pic) return;
    box.classList.remove("img"); if (box.dataset.multi) box.classList.add("multi");
    box.textContent = box.dataset.pic;
  }, true);
  const isDone = id => progress.done.includes(id);
  const unlocked = id => id === 1 || isDone(id - 1) || isDone(id);
  const quizzable = it => it.quiz !== false;
  const learnedCount = () => Object.values(cards).filter(c => c.box >= 2).length;
  const dueList = () => Object.entries(cards).filter(([id, c]) => ITEMS[id] && c.due <= Date.now()).map(([id]) => ITEMS[id]);
  function grade(it, ok) {
    const c = cards[it.id] || { box: 0, due: 0 };
    c.box = ok ? Math.min(c.box + 1, INTERVALS.length - 1) : 1;
    c.due = Date.now() + INTERVALS[c.box] * DAY - (ok ? 0 : DAY); // wrong answers come back right away
    cards[it.id] = c; save();
  }
  function updateStat() { $("#stat").innerHTML = `<b>${learnedCount()}</b> <span class="stat-label">words</span>`; }

  /* ---------- quiz engine (shared by lessons and review) ---------- */
  // Question types: "listen" = hear it, tap the picture; "read" = read the Hebrew, tap the picture;
  // "pick" = see the picture, tap the Hebrew.
  // two pictures can share an emoji only when both are size-contrasted (big vs small star)
  const distinctPic = (a, b) => (a.img || b.img) ? (a.img || a.pic) !== (b.img || b.pic) : (a.pic !== b.pic || (a.size && b.size && a.size !== b.size));
  function distractors(it, pool) {
    const same = pool.filter(x => x !== it && quizzable(x) && (x.kind === "sentence") === (it.kind === "sentence") && distinctPic(x, it));
    let extra = [];
    if (same.length < 3) extra = Object.values(ITEMS).filter(x => x !== it && quizzable(x) && !same.includes(x) && (x.kind === "sentence") === (it.kind === "sentence") && distinctPic(x, it) && unlocked(x.lesson));
    return shuffle(same).concat(shuffle(extra)).slice(0, 3);
  }
  function runQuiz({ questions, pool, title, onDone }) {
    let i = 0, right = 0;
    function next() {
      if (i >= questions.length) return onDone(right, questions.length);
      const q = questions[i], it = q.item;
      const opts = shuffle([it, ...distractors(it, pool)]);
      const showText = q.type !== "listen";
      const prompt = q.type === "pick" ? picHTML(it) : `<div class="word">${showText ? it.h : "🔊"}</div>`;
      const optHTML = q.type === "pick"
        ? opts.map(o => `<button class="opt heb" data-id="${o.id}">${o.h}</button>`).join("")
        : opts.map(o => `<button class="opt" data-id="${o.id}" aria-label="${esc(o.en)}">${picHTML(o)}</button>`).join("");
      const label = { listen: "Listen and tap the picture", read: "Read it and tap the picture", pick: "Tap the matching Hebrew" }[q.type];
      view().innerHTML = `<h2>${title}</h2><p class="sub">${label}</p>
        <div class="card"><div class="progress"><b style="width:${(i / questions.length) * 100}%"></b></div>
        ${prompt}
        <div class="row"><button id="hear">▶ Hear it</button><button id="slow">🐢 Slower</button></div>
        <div class="grid">${optHTML}</div>
        <div class="feedback" id="fb" aria-live="polite"></div></div>`;
      $("#hear").onclick = () => play(it.audio);
      $("#slow").onclick = () => play(it.audio, true);
      if (q.type === "listen") play(it.audio);
      view().querySelectorAll(".opt").forEach(b => b.onclick = () => {
        if (view().querySelector(".opt.right")) return;
        const ok = b.dataset.id === it.id;
        if (ok) right++;
        grade(it, ok);
        b.classList.add(ok ? "right" : "wrong");
        view().querySelector(`.opt[data-id="${it.id}"]`).classList.add("right");
        const fb = $("#fb");
        fb.className = "feedback " + (ok ? "good" : "bad");
        fb.innerHTML = ok ? "טוֹב! Correct." : `That was <span class="heb-inline">${it.h}</span> (${esc(it.t)}).`;
        if (q.type !== "listen") play(it.audio);
        i++; setTimeout(next, ok ? 1000 : 2200); updateStat();
      });
    }
    next();
  }
  function buildQuestions(items) {
    const qs = [];
    items.filter(quizzable).forEach(it => {
      qs.push({ type: "listen", item: it });
      qs.push({ type: it.kind === "sentence" ? "read" : (Math.random() < .5 ? "read" : "pick"), item: it });
    });
    // keep the two questions about one item apart
    const s = shuffle(qs);
    for (let k = 1; k < s.length; k++) if (s[k].item === s[k - 1].item) { const j = (k + 2) % s.length; [s[k], s[j]] = [s[j], s[k]]; }
    return s;
  }

  /* ---------- screens ---------- */
  function home() {
    const due = dueList();
    const nextLesson = LESSONS.find(l => !isDone(l.id));
    view().innerHTML = `<div class="home">${welcomeHTML()}
      ${due.length ? `<div class="review-banner"><p><b>${due.length}</b> ${due.length === 1 ? "word is" : "words are"} ready for review.</p><a href="#review"><button class="primary">Review</button></a></div>` : ""}
      ${nextLesson ? `<div class="card"><p class="section-label">Up next</p><div class="word">${nextLesson.heb}</div><h2>Lesson ${nextLesson.id} · ${esc(nextLesson.title)}</h2><a href="#lesson-${nextLesson.id}"><button class="primary">Start lesson</button></a></div>`
        : `<div class="card"><p class="section-label">All ${LESSONS.length} lessons done</p><div class="word">בְּרֵאשִׁית</div><h2>You can read ${esc(COURSE.reads)}</h2><p class="sub">Keep your words fresh with review, and read the passage again any time.</p><div class="row"><a href="#read"><button class="primary">Read Scripture</button></a><a href="#review"><button>Review</button></a></div><a class="ask-link" href="#finish">What to do next →</a></div>`}
      <a class="drive-link" href="#drive"><span class="drive-ico" aria-hidden="true">🚗</span><span><b>Drive mode</b><span>Learn by ear, hands-free</span></span><span class="state">Listen</span></a>
      ${UNITS.map(u => {
        const ls = LESSONS.filter(l => (l.unit || 1) === u.id);
        if (!ls.length) return "";
        return `<p class="section-label">Unit ${u.id} · ${esc(u.title)}</p>
      <ul class="lessons">${ls.map(l => {
        const open = unlocked(l.id), done = isDone(l.id);
        return `<li><button class="lesson ${done ? "done" : ""}" data-id="${l.id}" ${open ? "" : "disabled"}>
          <span class="num">${done ? "✓" : l.id}</span>
          <span class="meta"><b>${esc(l.title)}</b><span>${l.heb}</span></span>
          <span class="state">${done ? "Done" : open ? "Start" : "Locked"}</span></button></li>`;
      }).join("")}</ul>`;
      }).join("")}
      <p class="home-links"><a href="#about">About Davar</a> · <a href="#support">Support</a> · <a href="#share">Share</a></p>
      <p class="home-links"><a href="https://wordandlamp.app" target="_blank" rel="noopener">More free Bible apps</a></p></div>`;
    view().querySelectorAll(".lesson").forEach(b => b.onclick = () => { location.hash = "lesson-" + b.dataset.id; });
    wireWelcome();
  }

  function lesson(id) {
    const L = LESSONS.find(l => l.id === id);
    if (!L || !unlocked(id)) return home();
    if (L.reading) return readingLesson(L);
    let i = 0;
    function step() {
      const it = L.items[i];
      view().innerHTML = `<h2>Lesson ${L.id} · ${esc(L.title)}</h2><p class="sub">Look, listen, and say it out loud.</p>
        <div class="card">
        ${i === 0 && L.tip ? `<div class="tip">${hebPhrases(L.tip)}</div>` : ""}
        ${picHTML(it)}<div class="word">${it.h}</div><div class="translit">${esc(it.t)}</div>
        <div class="row"><button id="hear">▶ Hear it</button><button id="slow">🐢 Slower</button><button id="mean" class="ghost">Show meaning</button></div>
        <div id="meaning" class="translit" hidden>${esc(it.en)}</div>
        <div class="say" id="sayBox"></div>
        <button class="ask-link" id="askBtn">💬 Ask the tutor about this</button>
        <div class="dots">${L.items.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("")}</div>
        <div class="row"><button id="back" ${i === 0 ? "disabled" : ""}>Back</button><button id="next" class="primary">${i === L.items.length - 1 ? "Practice" : "Next"}</button></div></div>`;
      play(it.audio);
      $("#hear").onclick = () => play(it.audio);
      $("#slow").onclick = () => play(it.audio, true);
      $("#mean").onclick = () => { $("#meaning").hidden = !$("#meaning").hidden; };
      sayBox(it, $("#sayBox"));
      $("#askBtn").onclick = () => askAbout(`Lesson ${L.id}: ${it.h}`, it.kind === "sentence"
        ? `Can you walk me through the sentence ${it.h} word by word?`
        : `Can you tell me more about the word ${it.h} (${it.t})?`);
      $("#back").onclick = () => { i--; step(); };
      $("#next").onclick = () => { if (i === L.items.length - 1) practice(); else { i++; step(); } };
    }
    function practice() {
      runQuiz({ questions: buildQuestions(L.items), pool: L.items, title: `Lesson ${L.id} · Practice`, onDone(right, total) {
        if (!isDone(L.id)) progress.done.push(L.id);
        L.items.filter(quizzable).forEach(it => { if (!cards[it.id]) cards[it.id] = { box: 1, due: Date.now() + DAY }; });
        save(); updateStat();
        const nextL = LESSONS.find(l => l.id === L.id + 1);
        view().innerHTML = `<div class="card"><p class="section-label">Lesson ${L.id} complete</p><p class="big-num">${right}/${total}</p>
          <p class="sub">These words will come back in review so they stick.</p>${supportNudge(L.id)}
          <div class="row"><a href="#home"><button>Home</button></a>${nextL ? `<a href="#lesson-${nextL.id}"><button class="primary">Next lesson</button></a>` : ""}</div></div>`;
      }});
    }
    step();
  }

  // The capstone lesson: read the whole passage verse by verse, then a mixed quiz over the unit.
  function readingLesson(L) {
    const P = PASSAGES.find(p => p.id === L.reading) || PASSAGES[0], VERSES = versesOf(P.id);
    let v = 0;
    function step() {
      const R = VERSES[v];
      view().innerHTML = `<h2>Lesson ${L.id} · ${esc(L.title)}</h2><p class="sub">${esc(P.ref)}, verse ${v + 1} of ${VERSES.length}. Read it on your own first.</p>
        ${v === 0 ? `<div class="tip">${hebPhrases(L.tip)}</div>` : ""}
        ${verseHTML(R, { hint: "Stuck on a word? Tap it." })}
        <div class="row lesson-nav"><button id="back" ${v ? "" : "disabled"}>Back</button><button id="next" class="primary">${v === VERSES.length - 1 ? "Practice" : "Next verse"}</button></div>`;
      wireVerse(R);
      $("#back").onclick = () => { v--; step(); };
      $("#next").onclick = () => { if (v === VERSES.length - 1) practice(); else { v++; step(); window.scrollTo(0, 0); } };
    }
    function practice() {
      const pool = LESSONS.filter(l => l.unit === L.unit && !l.reading).flatMap(l => l.items).filter(quizzable);
      const qs = shuffle(buildQuestions(pool)).slice(0, 12);
      runQuiz({ questions: qs, pool, title: `Lesson ${L.id} · Practice`, onDone(right, total) {
        if (!isDone(L.id)) progress.done.push(L.id);
        save(); updateStat();
        const nextL = LESSONS.find(l => l.id === L.id + 1);
        if (L.id === LESSONS[LESSONS.length - 1].id) return courseComplete({ id: L.id, right, total });
        view().innerHTML = `<div class="card"><p class="section-label">Lesson ${L.id} complete</p><p class="big-num">${right}/${total}</p>
          <div class="word">${P.heb || ""}</div>
          <p class="sub">${esc(P.done || `You just read ${P.ref} in Hebrew. Come back to it in the Read tab any time.`)}</p>${supportNudge(L.id)}
          <div class="row"><a href="#home"><button>Home</button></a>${nextL ? `<a href="#lesson-${nextL.id}"><button>Next lesson</button></a>` : ""}<a href="#read-${esc(P.id)}"><button class="primary">Read again</button></a></div></div>`;
      }});
    }
    step();
  }

  function review() {
    const due = shuffle(dueList()).slice(0, 15);
    if (!due.length) {
      view().innerHTML = `<h2>Review</h2><div class="card"><p class="big-num">✓</p><p class="sub">Nothing is due right now. Finish a lesson, or come back tomorrow.</p><a href="#home"><button class="primary">Home</button></a></div>`;
      return;
    }
    const qs = due.map(it => ({ type: it.kind === "sentence" ? (Math.random() < .5 ? "listen" : "read") : ["listen", "read", "pick"][Math.floor(Math.random() * 3)], item: it }));
    runQuiz({ questions: qs, pool: due, title: "Review", onDone(right, total) {
      view().innerHTML = `<div class="card"><p class="section-label">Review done</p><p class="big-num">${right}/${total}</p>
        <p class="sub">Missed words will come back sooner.</p><a href="#home"><button class="primary">Home</button></a></div>`;
    }});
  }

  /* ---------- speak tab ---------- */
  let spRight = 0, spCount = 0, spLast = null;
  function speak() {
    if (!SR) {
      view().innerHTML = `<h2>Speak</h2><div class="card"><p class="sub">This browser can't check speech. Speaking practice works in Chrome (Android, Windows, Mac) and in Safari on iPhone and Mac.</p></div>`;
      return;
    }
    const pool = LESSONS.filter(l => isDone(l.id)).flatMap(l => l.items);
    const items = pool.length ? pool : LESSONS[0].items;
    let it; do { it = items[Math.floor(Math.random() * items.length)]; } while (items.length > 1 && it === spLast);
    spLast = it;
    const tally = () => `Listen, then say it back. Said right: ${spRight} of ${spCount}`;
    view().innerHTML = `<h2>Speak</h2><p class="sub" id="tally">${tally()}</p>
      <div class="card">${picHTML(it)}<div class="word">${it.h}</div><div class="translit">${esc(it.t)}</div>
      <div class="row"><button id="hear">▶ Hear it</button><button id="slow">🐢 Slower</button></div>
      <div class="say" id="sayBox"></div>
      <div class="row"><button id="nxt" class="primary">Next word</button></div></div>
      <p class="note">${pool.length ? "Words come from the lessons you've finished." : "Finish a lesson to practice its words here. For now, here are Lesson 1's words."}
      When you tap Say it, your browser sends your voice to its speech service (Google in Chrome, Apple in Safari) to check it. Davar doesn't record or keep it.</p>`;
    $("#hear").onclick = () => play(it.audio);
    $("#slow").onclick = () => play(it.audio, true);
    $("#nxt").onclick = speak;
    sayBox(it, $("#sayBox"), ok => { spCount++; if (ok) spRight++; $("#tally").textContent = tally(); });
  }

  /* ---------- letters: name, trace, write ---------- */
  const segHTML = cur => `<div class="seg">${[["letters", "Alphabet"], ["letters-name", "Name it"], ["letters-trace", "Trace"], ["letters-write", "Write"]]
    .map(([h, l]) => `<a href="#${h}" ${cur === h ? 'aria-current="page"' : ""}>${l}</a>`).join("")}</div>`;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const GLYPH_FONT = '"Noto Sans Hebrew", "Arial Hebrew", "FreeSans", sans-serif';
  let fontReady = null;
  const loadFont = () => fontReady || (fontReady = Promise.race([
    document.fonts ? document.fonts.load('600 100px "Noto Sans Hebrew"', "אב").catch(() => {}) : Promise.resolve(),
    new Promise(r => setTimeout(r, 1500))
  ]));
  // Place a glyph inside a square of side s: centered left-to-right, sitting on a shared baseline,
  // so tall letters (ל) rise above the top line and final letters (ן ך ף ץ) and ק drop below the baseline.
  function glyphBox(ctx, ch, s, font) {
    ctx.font = `600 ${s * 0.6}px ${font || GLYPH_FONT}`;
    const bh = ctx.measureText("ב").actualBoundingBoxAscent;
    const m = ctx.measureText(ch);
    const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const base = (s + bh) / 2;
    return { x: (s - w) / 2 + m.actualBoundingBoxLeft, y: base, top: base - bh, base };
  }

  // Shape check: draw both shapes on a small grid, then ask how much of the letter the
  // drawing covers and how much of the drawing stays on the letter (with some tolerance).
  const GN = 56;
  function maskFrom(draw) {
    const c = document.createElement("canvas"); c.width = c.height = GN;
    const x = c.getContext("2d"); x.fillStyle = x.strokeStyle = "#000"; draw(x);
    const d = x.getImageData(0, 0, GN, GN).data, m = new Uint8Array(GN * GN);
    for (let i = 0; i < GN * GN; i++) m[i] = d[i * 4 + 3] > 80 ? 1 : 0;
    return m;
  }
  function dilate(m, r) {
    const o = new Uint8Array(GN * GN);
    for (let y = 0; y < GN; y++) for (let x = 0; x < GN; x++) if (m[y * GN + x])
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy > r * r) continue;
        const X = x + dx, Y = y + dy;
        if (X >= 0 && Y >= 0 && X < GN && Y < GN) o[Y * GN + X] = 1;
      }
    return o;
  }
  function strokePath(x, strokes, map, lw) {
    x.lineWidth = lw; x.lineCap = "round"; x.lineJoin = "round";
    strokes.forEach(st => {
      x.beginPath();
      st.forEach((p, i) => { const [a, b] = map(p); if (i) x.lineTo(a, b); else x.moveTo(a, b); });
      if (st.length === 1) { const [a, b] = map(st[0]); x.lineTo(a + 0.01, b); }
      x.stroke();
    });
  }
  const glyphMask = (ch, font) => maskFrom(x => { const g = glyphBox(x, ch, GN, font); x.fillText(ch, g.x, g.y); });
  const R = 2;
  let TARGETS = null;
  const targets = () => TARGETS || (TARGETS = LETTERS.map(l => {
    const T = glyphMask(l[0]); let t = 0; for (let i = 0; i < T.length; i++) t += T[i];
    return { ch: l[0], T, dT: dilate(T, R), t };
  }));
  // Score a drawing against every letter, in the pad's own frame (so size and position count).
  // When writing from memory, also try small shifts and size changes and keep each letter's best fit.
  function scoreAll(strokes, S, loose) {
    const k = GN / S, lw = S * 0.07 * k;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    strokes.forEach(st => st.forEach(p => { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }));
    const cx = (x0 + x1) / 2 * k, cy = (y0 + y1) / 2 * k;
    const shifts = loose ? [-4, -2, 0, 2, 4] : [-1, 0, 1], scales = loose ? [0.85, 1, 1.18] : [1];
    const tg = targets(), best = new Map(tg.map(o => [o.ch, 0]));
    for (const sc of scales) for (const dx of shifts) for (const dy of shifts) {
      const U = maskFrom(x => strokePath(x, strokes, p => [cx + (p.x * k - cx) * sc + dx, cy + (p.y * k - cy) * sc + dy], lw));
      const dU = dilate(U, R);
      let u = 0; for (let i = 0; i < U.length; i++) u += U[i];
      if (!u) continue;
      for (const o of tg) {
        if (!o.t) continue;
        let tc = 0, up = 0;
        for (let i = 0; i < U.length; i++) { if (o.T[i] && dU[i]) tc++; if (U[i] && o.dT[i]) up++; }
        const c = tc / o.t, p = up / u, f = c + p ? 2 * c * p / (c + p) : 0;
        if (f > best.get(o.ch)) best.set(o.ch, f);
      }
    }
    return best;
  }
  const WRITE_GOOD = 0.75, WRITE_CLOSE = 0.55, MARGIN = 0.03;
  // Pass when the drawing fits the target at least about as well as any other letter.
  function judge(scores, ch) {
    const s = scores.get(ch) || 0;
    let rival = null, rs = 0;
    scores.forEach((v, c) => { if (c !== ch && v > rs) { rs = v; rival = c; } });
    const clearRival = rs > s + MARGIN && rs >= WRITE_GOOD ? rival : null;
    if (s >= WRITE_GOOD && !clearRival) return { level: "good" };
    if (s >= WRITE_CLOSE) return { level: "close", rival: clearRival };
    return { level: "miss", rival: clearRival };
  }

  function makePad(host) {
    host.innerHTML = `<canvas class="guide"></canvas><canvas class="ink"></canvas>`;
    const gc = host.querySelector(".guide"), ic = host.querySelector(".ink");
    const S = host.clientWidth || 280, dpr = window.devicePixelRatio || 1;
    [gc, ic].forEach(c => { c.width = S * dpr; c.height = S * dpr; c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); });
    const g = gc.getContext("2d"), k = ic.getContext("2d");
    const pad = { S, strokes: [] };
    function redraw() {
      k.clearRect(0, 0, S, S);
      k.strokeStyle = css("--ink"); k.lineWidth = S * 0.07; k.lineCap = "round"; k.lineJoin = "round";
      pad.strokes.forEach(st => {
        k.beginPath();
        st.forEach((p, i) => i ? k.lineTo(p.x, p.y) : k.moveTo(p.x, p.y));
        if (st.length === 1) k.lineTo(st[0].x + 0.1, st[0].y);
        k.stroke();
      });
    }
    // Writing lines: top line and baseline, like lined handwriting paper.
    pad.guide = (ch, color, alpha) => {
      g.clearRect(0, 0, S, S);
      const b = glyphBox(g, ch || "ב", S);
      g.save(); g.strokeStyle = css("--line"); g.lineWidth = 1.5; g.setLineDash([6, 6]);
      [b.top, b.base].forEach(y => { g.beginPath(); g.moveTo(S * 0.06, y); g.lineTo(S * 0.94, y); g.stroke(); });
      g.restore();
      if (!ch) return;
      g.globalAlpha = alpha; g.fillStyle = color; g.fillText(ch, b.x, b.y); g.globalAlpha = 1;
    };
    pad.clear = () => { pad.strokes = []; redraw(); };
    let cur = null;
    const pos = e => { const r = ic.getBoundingClientRect(); return { x: (e.clientX - r.left) * S / r.width, y: (e.clientY - r.top) * S / r.height }; };
    ic.addEventListener("pointerdown", e => { e.preventDefault(); try { ic.setPointerCapture(e.pointerId); } catch (_) {} cur = [pos(e)]; pad.strokes.push(cur); redraw(); if (pad.onInk) pad.onInk(); });
    ic.addEventListener("pointermove", e => { if (!cur) return; e.preventDefault(); cur.push(pos(e)); redraw(); });
    const end = () => { cur = null; };
    ic.addEventListener("pointerup", end); ic.addEventListener("pointercancel", end);
    return pad;
  }
  function writeFeedback(v, ch, fb) {
    const like = v.rival ? ` It looks more like <span class="heb-inline">${v.rival}</span> (${esc(LETTERS.find(l => l[0] === v.rival)[1])}).` : "";
    if (v.level === "good") { fb.className = "feedback good"; fb.innerHTML = `Well done! That's <span class="heb-inline">${ch}</span>.`; }
    else if (v.level === "close") { fb.className = "feedback"; fb.innerHTML = `Close.${like} Compare your letter with the outline.`; }
    else { fb.className = "feedback bad"; fb.innerHTML = `Not quite.${like} Compare with the outline and try again.`; }
  }

  /* ---------- alphabet guide ---------- */
  const AB = window.DAVAR_ALEPHBET || [], VOW = window.DAVAR_VOWELS || [];
  const abOf = ch => AB.find(a => a.ch === ch);
  const hebSpans = str => hebPhrases(esc(str));
  const markLetter = (word, ch) => word.replace(new RegExp(ch + "[\\u0591-\\u05C7]*", "g"), m => `<mark>${m}</mark>`);
  function infoHTML(ch) {
    const a = abOf(ch); if (!a) return "";
    const ex = a.ex && ITEMS[a.ex];
    return `<div class="linfo">
      <div class="linfo-head"><span class="ltr-big">${a.ch}</span>
        <div><b>${esc(a.name)}</b> <span class="heb-inline">${a.heb}</span><div class="muted">Sound: ${esc(a.sound)} · Number value: ${a.value}</div></div>
        <button class="say-name" data-audio="${a.audio}" aria-label="Hear the name ${esc(a.name)}">▶</button></div>
      <p><b>How it's used.</b> ${hebSpans(a.use)}</p>
      <p><b>Writing it.</b> ${hebSpans(a.write)}</p>
      ${ex ? `<button class="ex" data-audio="${ex.audio}">${picHTML(ex, "sm")}<span class="ex-word">${markLetter(ex.h, a.ch)}</span><span class="muted">${esc(ex.en)}</span></button>` : ""}
    </div>`;
  }
  const bindAudio = root => root && root.querySelectorAll("[data-audio]").forEach(b => b.onclick = () => play(b.dataset.audio));

  let alphaSel = 0;
  function alphabet() {
    const tile = a => { const i = AB.indexOf(a); return `<button class="atile ${i === alphaSel ? "sel" : ""}" data-i="${i}"><span class="ach">${a.ch}</span><span class="aname">${esc(a.name)}</span></button>`; };
    view().innerHTML = `<h2>Letters</h2>${segHTML("letters")}
      <p class="sub">Hebrew has 22 letters, and all of them are consonants. It reads from right to left. Five letters change shape at the end of a word. Vowels are small marks added under, over, or inside the letters. Tap a letter to learn it.</p>
      <div class="agrid" dir="rtl">${AB.filter(a => !a.final).map(tile).join("")}</div>
      <p class="section-label">Final forms · used at the end of a word</p>
      <div class="agrid" dir="rtl">${AB.filter(a => a.final).map(tile).join("")}</div>
      <div class="card" id="adetail"></div>
      <p class="section-label">Vowel marks</p>
      <p class="sub">The Bible was first written with letters only. Centuries later, scribes added these marks so it would be read aloud the same way everywhere. Tap a row to hear an example word.</p>
      <ul class="vlist">${VOW.map(v => { const ex = ITEMS[v.ex]; return `<li><button class="vrow" data-audio="${ex ? ex.audio : ""}"><span class="vmark">${v.mark}</span><span class="vmeta"><b>${esc(v.name)}</b><span>${esc(v.sound)}</span><small>${hebSpans(v.note)}</small></span>${ex ? `<span class="vex">${ex.h}</span>` : ""}</button></li>`; }).join("")}</ul>
      <p class="note">Printed Bibles also carry accent marks above and below the words that show stress and how the text is chanted. Davar leaves them out for now.</p>`;
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const showDetail = (i, scroll) => {
      alphaSel = i; const a = AB[i];
      view().querySelectorAll(".atile").forEach(t => t.classList.toggle("sel", +t.dataset.i === i));
      const d = $("#adetail");
      d.innerHTML = infoHTML(a.ch) + `<div class="row"><button id="aTrace" class="primary">Trace it</button><button id="aNext">Next letter</button></div><button class="ask-link" id="aAsk">💬 Ask the tutor about ${esc(a.name)}</button>`;
      $("#aAsk").onclick = () => askAbout(`the alphabet guide: ${a.name} (${a.ch})`, `Can you explain the letter ${a.name} (${a.ch}) a little more?`);
      bindAudio(d);
      $("#aTrace").onclick = () => { traceIdx = Math.max(0, LETTERS.findIndex(l => l[0] === a.ch)); location.hash = "letters-trace"; };
      $("#aNext").onclick = () => showDetail((i + 1) % AB.length, true);
      if (scroll) d.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    view().querySelectorAll(".atile").forEach(t => t.onclick = () => { showDetail(+t.dataset.i, true); play(AB[+t.dataset.i].audio); });
    bindAudio(view().querySelector(".vlist"));
    showDetail(alphaSel, false);
  }

  let traceIdx = 0;
  function trace() {
    const L = LETTERS[traceIdx];
    view().innerHTML = `<h2>Letters</h2>${segHTML("letters-trace")}<p class="sub">Trace the letter with your finger or mouse, then tap Check.</p>
      <div class="card"><div class="letter-head"><span class="ltr">${L[0]}</span><span><b>${L[1]}</b> · ${L[2]}</span><span class="count">${traceIdx + 1} of ${LETTERS.length}</span></div>
      <div class="pad" id="pad"></div>
      <div class="feedback" id="fb" aria-live="polite"></div>
      <div class="row"><button id="clr">Clear</button><button id="chk" class="primary">Check</button></div>
      <div class="row"><button id="prv" ${traceIdx === 0 ? "disabled" : ""}>Previous letter</button><button id="nxt">Next letter</button></div></div>
      <div class="card" id="info">${infoHTML(L[0])}</div>`;
    $("#info").insertAdjacentHTML("beforeend", `<button class="ask-link" id="tAsk">💬 Ask the tutor about ${esc(L[1])}</button>`);
    $("#tAsk").onclick = () => askAbout(`tracing practice: ${L[1]} (${L[0]})`, `I'm practicing writing ${L[1]} (${L[0]}). Any tips, and what is it used for?`);
    bindAudio($("#info"));
    $("#prv").onclick = () => { traceIdx = Math.max(0, traceIdx - 1); trace(); };
    $("#nxt").onclick = () => { traceIdx = (traceIdx + 1) % LETTERS.length; trace(); };
    loadFont().then(() => {
      if (location.hash !== "#letters-trace") return;
      const pad = makePad($("#pad")), fb = $("#fb");
      const fresh = () => pad.guide(L[0], css("--muted"), 0.3);
      fresh();
      pad.onInk = () => { if (fb.textContent) { fb.textContent = ""; fresh(); } };
      $("#clr").onclick = () => { pad.clear(); fb.textContent = ""; fresh(); };
      $("#chk").onclick = () => {
        if (!pad.strokes.length) { fb.className = "feedback"; fb.textContent = "Trace the letter first."; return; }
        writeFeedback(judge(scoreAll(pad.strokes, pad.S, false), L[0]), L[0], fb);
        pad.guide(L[0], css("--accent"), 0.45);
      };
    });
  }

  let wLast = null, wRight = 0, wCount = 0;
  function write() {
    let L; do { L = LETTERS[Math.floor(Math.random() * LETTERS.length)]; } while (L === wLast);
    wLast = L;
    view().innerHTML = `<h2>Letters</h2>${segHTML("letters-write")}<p class="sub">Write the letter from memory between the lines, then tap Check. Well done: ${wRight} of ${wCount}</p>
      <div class="card"><div class="letter-head"><span>Write <b>${L[1]}</b> · ${L[2]}</span>${abOf(L[0]) ? `<button class="say-name count" data-audio="${abOf(L[0]).audio}" aria-label="Hear the name">▶ Name</button>` : ""}</div>
      <div class="pad" id="pad"></div>
      <div class="feedback" id="fb" aria-live="polite"></div>
      <div class="row"><button id="clr">Clear</button><button id="chk" class="primary">Check</button><button id="nxt">Next letter</button></div></div>
      <div class="card" id="info" hidden></div>`;
    bindAudio(view().querySelector(".letter-head"));
    $("#nxt").onclick = write;
    loadFont().then(() => {
      if (location.hash !== "#letters-write") return;
      const pad = makePad($("#pad")), fb = $("#fb");
      let checked = false;
      pad.guide(null);
      $("#clr").onclick = () => { pad.clear(); pad.guide(null); fb.textContent = ""; };
      $("#chk").onclick = () => {
        if (!pad.strokes.length) { fb.className = "feedback"; fb.textContent = "Write the letter first."; return; }
        const v = judge(scoreAll(pad.strokes, pad.S, true), L[0]);
        if (!checked) { checked = true; wCount++; if (v.level === "good") wRight++; }
        writeFeedback(v, L[0], fb);
        pad.guide(L[0], css("--accent"), 0.35);
        const info = $("#info"); if (info.hidden) { info.innerHTML = infoHTML(L[0]); info.hidden = !info.innerHTML; bindAudio(info); }
      };
    });
  }

  let lScore = 0, lCount = 0;
  function nameDrill() {
    const L = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    const opts = shuffle([L, ...shuffle(LETTERS.filter(x => x !== L)).slice(0, 3)]);
    view().innerHTML = `<h2>Letters</h2>${segHTML("letters-name")}<p class="sub">Name the letter. Score: ${lScore}/${lCount}</p>
      <div class="card"><div class="prompt">${L[0]}</div>
      <div class="grid">${opts.map(o => `<button class="opt text" data-n="${o[1]}">${o[1]}<small style="color:var(--muted)">${o[2]}</small></button>`).join("")}</div>
      <div class="feedback" id="fb" aria-live="polite"></div></div>`;
    view().querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (view().querySelector(".opt.right")) return;
      const ok = b.dataset.n === L[1]; lCount++; if (ok) lScore++;
      b.classList.add(ok ? "right" : "wrong");
      view().querySelector(`.opt[data-n="${L[1]}"]`).classList.add("right");
      const fb = $("#fb"); fb.className = "feedback " + (ok ? "good" : "bad"); fb.textContent = ok ? "Correct." : `That's ${L[1]}.`;
      setTimeout(() => { if (location.hash === "#letters-name") nameDrill(); }, ok ? 800 : 1600);
    });
  }

  // One verse: tap a word to hear it and see its meaning; hear the whole verse; reveal the English.
  function verseHTML(R, opts = {}) {
    return `<div class="card verse-card"><div class="ref">${R.ref}</div>
      <div class="verse">${R.words.map((w, k) => `<span tabindex="0" role="button" data-i="${k}">${w.h}</span>`).join(" ")}</div>
      <div class="gloss" id="gl" aria-live="polite"><span class="g-note">${opts.hint || "Tap any word. Start with the first word on the right."}</span></div>
      <div class="row"><button id="hear">▶ Hear the verse</button><button id="slow">🐢 Slower</button><button id="vMean" class="ghost">Show meaning</button></div>
      <p class="verse-en" id="vEn" hidden>${esc(R.en)}</p></div>`;
  }
  function wireVerse(R) {
    const show = k => {
      const w = R.words[k];
      if (w.audio) play(w.audio);
      view().querySelectorAll(".verse span").forEach(s => s.classList.toggle("sel", s.dataset.i == k));
      $("#gl").innerHTML = `<div class="g-heb">${w.h}</div><div class="g-en">${esc(w.en)}</div>${w.n ? `<div class="g-note">${hebPhrases(w.n)}</div>` : ""}<button class="ask-link" id="gAsk">💬 Ask the tutor about this word</button>`;
      $("#gAsk").onclick = () => askAbout(`${R.ref}, the word ${w.h}`, `In ${R.ref}, can you explain the word ${w.h} (${w.en}) more?`);
    };
    view().querySelectorAll(".verse span").forEach(s => { s.onclick = () => show(s.dataset.i); s.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(s.dataset.i); } }; });
    $("#hear").onclick = () => play(R.audio);
    $("#slow").onclick = () => play(R.audio, true);
    $("#vMean").onclick = () => { const e = $("#vEn"); e.hidden = !e.hidden; $("#vMean").textContent = e.hidden ? "Show meaning" : "Hide meaning"; };
  }
  // The first passage is always open; later ones open once the learner reaches their reading lesson.
  let readIdx = 0, readPid = null;
  const openPassages = () => PASSAGES.filter((p, k) => k === 0 || unlocked(p.lesson));
  function read(pid) {
    const open = openPassages();
    if (pid && pid !== readPid && open.some(p => p.id === pid)) { readPid = pid; readIdx = 0; }
    if (!open.some(p => p.id === readPid)) { readPid = open[open.length - 1].id; readIdx = 0; }
    const P = open.find(p => p.id === readPid), VERSES = versesOf(P.id);
    readIdx = Math.min(readIdx, VERSES.length - 1);
    const R = VERSES[readIdx];
    view().innerHTML = `<h2>Read Scripture</h2><p class="sub">${esc(P.ref)}. Tap any word to hear it and see what it means. Hebrew reads right to left.</p>
      ${open.length > 1 ? `<div class="verse-tabs passage-tabs" role="tablist" aria-label="Passage">${open.map(p => `<button role="tab" aria-selected="${p.id === P.id}" data-p="${esc(p.id)}">${esc(p.title || p.ref)}</button>`).join("")}</div>` : ""}
      <div class="verse-tabs" role="tablist" aria-label="Verse">${VERSES.map((r, k) => `<button role="tab" aria-selected="${k === readIdx}" data-k="${k}">${r.ref.replace(/^\D+/, "")}</button>`).join("")}</div>
      ${verseHTML(R)}
      <div class="row verse-nav"><button id="vPrev" ${readIdx ? "" : "disabled"}>← Previous verse</button><button id="vNext" class="primary" ${readIdx < VERSES.length - 1 ? "" : "disabled"}>Next verse →</button></div>`;
    wireVerse(R);
    view().querySelectorAll(".passage-tabs button").forEach(b => b.onclick = () => { readPid = b.dataset.p; readIdx = 0; read(); });
    view().querySelectorAll(".verse-tabs:not(.passage-tabs) button").forEach(b => b.onclick = () => { readIdx = +b.dataset.k; read(); });
    view().querySelectorAll(".verse-tabs").forEach(row => { // keep the selected tab visible when the row scrolls sideways
      const on = row.querySelector('[aria-selected="true"]');
      if (on && row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
    });
    $("#vPrev").onclick = () => { readIdx--; read(); window.scrollTo(0, 0); };
    $("#vNext").onclick = () => { readIdx++; read(); window.scrollTo(0, 0); };
  }

  /* ---------- share ---------- */
  const SHARE_URL = "https://davarhebrew.app";
  const SHARE_TEXT = "Learn to read the Bible in Hebrew with Davar, a free app with pictures, audio and practice.";
  function share() {
    const canShare = !!navigator.share;
    view().innerHTML = `<h2>Share Davar</h2><p class="sub">Let someone scan this code with their phone camera, or send them the link.</p>
      <div class="card share-card">
        <img class="share-qr" src="img/share-qr.svg" alt="QR code that opens davarhebrew.app" width="240" height="240">
        <p class="share-url" id="shareUrl">davarhebrew.app</p>
        <div class="row">
          ${canShare ? `<button class="primary" id="shareNative">Share link…</button>` : ""}
          <button id="shareCopy" ${canShare ? "" : 'class="primary"'}>Copy link</button>
        </div>
        <div class="feedback" id="shareMsg" aria-live="polite"></div>
      </div>
      <p class="note">Davar is free. <a href="#support">Ways to support it</a>.</p><p class="note">Tip: turn your screen brightness up so the code scans easily. On their phone, they can add Davar to the home screen from the Share menu (iPhone) or the ⋮ menu (Android).</p>`;
    const msg = $("#shareMsg");
    if (canShare) $("#shareNative").onclick = async () => {
      try { await navigator.share({ title: "Davar", text: SHARE_TEXT, url: SHARE_URL }); }
      catch (e) { if (e && e.name !== "AbortError") { msg.className = "feedback"; msg.textContent = "Sharing didn't open. Use Copy link instead."; } }
    };
    $("#shareCopy").onclick = async () => {
      try { await navigator.clipboard.writeText(SHARE_URL); msg.className = "feedback good"; msg.textContent = "Link copied. Paste it into a text or email."; }
      catch (e) {
        // clipboard blocked: select the address so it can be copied by hand
        const r = document.createRange(); r.selectNodeContents($("#shareUrl"));
        const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
        msg.className = "feedback"; msg.textContent = "Press and hold the address above to copy it.";
      }
    };
  }



  /* ---------- welcome + about ---------- */
  let installEvt = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; const b = $("#wInstall"); if (b) b.hidden = false; });
  const standalone = () => (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
  function welcomeHTML() {
    if (progress.done.length || store.get("welcomed", false)) return "";
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    return `<div class="card welcome" id="welcome">
      <div class="word">שָׁלוֹם</div><h2>Welcome to Davar</h2>
      <p>Learn to read the Bible in its original Hebrew, one picture at a time. No account, no ads, free.</p>
      <ol class="welcome-steps"><li><b>Look and listen.</b> Each word comes with a picture and audio.</li>
        <li><b>Practice.</b> A quick quiz at the end of each lesson.</li>
        <li><b>Review.</b> Words come back right before you'd forget them.</li></ol>
      <p class="sub">In ${LESSONS.length} short lessons you'll read ${esc(COURSE.reads)} yourself.</p>
      ${standalone() ? "" : `<p class="note">${ios ? "Tip: tap the Share button in Safari, then “Add to Home Screen,” to keep Davar like an app." : `Tip: install Davar on your home screen so it works offline. <button class="linkish" id="wInstall" ${installEvt ? "" : "hidden"}>Install now</button>`}</p>`}
      <div class="row"><a href="#lesson-1"><button class="primary" id="wStart">Start lesson 1</button></a><button id="wClose" class="ghost">Look around first</button></div></div>`;
  }
  function wireWelcome() {
    if (!$("#welcome")) return;
    const done = () => store.set("welcomed", true);
    $("#wStart").addEventListener("click", done);
    $("#wClose").onclick = () => { done(); $("#welcome").remove(); };
    const ib = $("#wInstall"); if (ib) ib.onclick = async () => { if (!installEvt) return; installEvt.prompt(); try { await installEvt.userChoice; } catch (e) {} installEvt = null; ib.hidden = true; };
  }
  function about() {
    view().innerHTML = `<h2>About Davar</h2><p class="sub">דָּבָר (davar) means “word.” Davar is a free app for learning to read the Hebrew Bible.</p>
      <div class="card about-card">
        <p><b>How it teaches.</b> Pictures and sound come first, and English stays behind a tap. You learn a few words at a time, then short sentences, then stories, and by Lesson ${LESSONS[LESSONS.length - 1].id} you read ${esc(COURSE.reads)} on your own.</p>
        <p><b>What's inside.</b></p>
        <ul><li>${LESSONS.length} lessons in ${UNITS.length} units, each with a practice quiz</li><li>Spaced review that brings words back at the right time</li>
          <li>A speaking coach that listens to you say each word</li><li>An alphabet guide, plus tracing and writing practice for every letter</li>
          <li>${esc(COURSE.reads)} with tap-to-hear, word-by-word meanings</li><li>An AI tutor for your questions</li><li>Drive mode, for learning by ear, hands-free</li></ul>
        <p><b>Pronunciation.</b> The audio uses modern Hebrew pronunciation, the way Hebrew is read aloud in Israel today. Scholars reconstruct ancient pronunciation in slightly different ways, and modern pronunciation is the common, practical choice.</p>
        <p><b>Your privacy.</b> There's no account. Your progress stays on this device. Questions you ask the tutor are sent to Google's Gemini AI to be answered. Speaking practice uses your browser's own speech recognition. If you sign up for news after the last lesson, your email goes only to Davar's maker. Visits are counted anonymously, with no cookies, so its maker can see whether Davar is being used.</p>
        <p><b>Who made it.</b> A Sunday school teacher in Ohio built Davar for his class, his church, and anyone who wants to read Scripture in Hebrew. More free Bible apps from the same maker are at <a href="https://wordandlamp.app" target="_blank" rel="noopener">wordandlamp.app</a>.</p>
      <video controls playsinline preload="none" poster="https://wordandlamp.app/assets/video/davar-poster.jpg" style="display:block;width:min(260px,70%);aspect-ratio:9/16;margin:14px auto;border-radius:16px;background:#14213A" aria-label="A 45-second tour of Davar"><source src="https://wordandlamp.app/assets/video/davar.mp4" type="video/mp4"></video>
        <div class="row"><a href="#support"><button class="primary">Support Davar</button></a><a href="#share"><button>Share it</button></a></div>
      </div>`;
  }

  /* ---------- support (gifts) ---------- */
  const GIVE_URL = "https://paypal.me/JonesMatthewS";
  const giveLink = (label, cls) => `<a class="give-link ${cls || ""}" href="${GIVE_URL}" target="_blank" rel="noopener">${label}</a>`;
  function support() {
    view().innerHTML = `<h2>Support Davar</h2><p class="sub">Davar is free, with no ads and no account, and it will stay that way.</p>
      <div class="card support-card">
        <div class="word">תּוֹדָה</div><p class="translit">todah · thank you</p>
        <p>Davar was made by a Sunday school teacher in Ohio so anyone can learn to read the Bible in Hebrew. If it has helped you, a gift helps keep it going and growing.</p>
        <ul class="support-list">
          <li>The AI tutor that answers your questions</li>
          <li>Recording new lessons and audio</li>
          <li>Keeping the app online at davarhebrew.app</li>
        </ul>
        ${giveLink("Give with PayPal", "primary-link")}
        <p class="note"><a href="#about">About Davar</a> · <a href="https://wordandlamp.app" target="_blank" rel="noopener">More free Bible apps</a></p><p class="note">Any amount helps. Gifts go to Davar's maker personally, not to a registered charity, so they aren't tax-deductible.</p>
      </div>
      <div class="card support-card"><p><b>Can't give right now?</b> Sharing Davar with your church, class, or a friend helps just as much.</p><a href="#share"><button>Share Davar</button></a></div>`;
  }
  // A one-time thank-you after finishing each unit (lessons 5, 10, 15, …).
  function supportNudge(lessonId) {
    const UNIT_ENDS = UNITS.map(u => Math.max(...LESSONS.filter(l => (l.unit || 1) === u.id).map(l => l.id)));
    const seen = store.get("giveAsked", []);
    if (!UNIT_ENDS.includes(lessonId) || seen.includes(lessonId)) return "";
    seen.push(lessonId); store.set("giveAsked", seen);
    return `<div class="tip give-tip"><b>You finished a whole unit!</b> Davar is free and supported by people like you. If it's helping, would you consider a small gift?
      <div class="row">${giveLink("Support Davar")}<span class="muted-small">or just keep going. Either is great.</span></div></div>`;
  }

  /* ---------- course complete ---------- */
  // Shown after the last lesson, and at #finish from Home once every lesson is done.
  const NEWS_URL = window.DAVAR_NEWS_URL || "https://forms.wordandlamp.app/submit";
  const FINISH_STARTERS = [`What should I read next in Hebrew after ${COURSE.reads}?`, "Quiz me on the words from Genesis 1.", "What does בָּרָא tell us about creation?"];
  function courseComplete(score) {
    if (!LESSONS.every(l => isDone(l.id))) return home();
    const shownAt = Date.now(), due = dueList().length, words = new Set(LESSONS.flatMap(l => l.items).filter(i => i.kind !== "sentence").map(i => i.h)).size;
    const joined = store.get("newsJoined", false);
    view().innerHTML = `<div class="finish">
      <div class="card finish-hero">
        <p class="section-label">${score ? `Lesson ${score.id} complete · ${score.right}/${score.total}` : "Course complete"}</p>
        <div class="word">כָּל הַכָּבוֹד</div><p class="translit">kol hakavod · well done</p>
        <h2>You finished all ${LESSONS.length} lessons</h2>
        <p class="sub">You can read ${esc(COURSE.reads)} in Hebrew, and you've met ${words} Hebrew words along the way. Here's how to keep it.</p>
      </div>
      <div class="card next-card">
        <span class="next-ico" aria-hidden="true">ב</span>
        <div><h3>Keep reviewing</h3><p>A few minutes a day keeps every word. Review brings each one back right before you'd forget it.</p>
          <p class="muted">${due ? `<b>${due}</b> ${due === 1 ? "word is" : "words are"} ready now.` : "Nothing is due right now. Check back tomorrow."}</p>
          <div class="row start"><a href="#review"><button class="primary">${due ? "Review now" : "Open review"}</button></a><a href="#read"><button>Read Scripture</button></a><a href="#drive"><button class="ghost">🚗 Drive mode</button></a></div></div>
      </div>
      <div class="card next-card">
        <span class="next-ico" aria-hidden="true">ו</span>
        <div><h3>Ask the tutor</h3><p>Go deeper into the verses you can now read, or ask anything about Biblical Hebrew.</p>
          <div class="starters">${FINISH_STARTERS.map((q, k) => `<button class="starter" data-k="${k}">${hebPhrases(esc(q))}</button>`).join("")}</div></div>
      </div>
      <div class="card next-card" id="newsCard">
        <span class="next-ico" aria-hidden="true">✉</span>
        <div><h3>Hear what's next</h3>
          ${joined ? `<p class="feedback good">You're on the list. Thanks!</p>` : `<p>Get an occasional email when Davar adds lessons or a new free Bible app comes out. No account, and nothing else.</p>
          <form id="newsForm" class="news-form" novalidate>
            <label class="sr-only" for="newsEmail">Email</label>
            <input id="newsEmail" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com" maxlength="200" required>
            <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
            <button class="primary" type="submit">Sign me up</button>
          </form>
          <p class="feedback" id="newsMsg" aria-live="polite"></p>
          <p class="muted-small">Your email goes only to the person who made Davar. It won't be shared, and you can ask to be taken off any time.</p>`}</div>
      </div>
      ${score ? supportNudge(score.id) : ""}
      <div class="row"><a href="#home"><button>Home</button></a><a href="#share"><button>Share Davar</button></a></div>
    </div>`;
    view().querySelectorAll(".starter").forEach(b => b.onclick = () => askAbout("Course complete: " + COURSE.reads, FINISH_STARTERS[+b.dataset.k]));
    const f = $("#newsForm");
    if (f) f.onsubmit = async e => {
      e.preventDefault();
      const email = $("#newsEmail").value.trim(), msg = $("#newsMsg"), btn = f.querySelector("button");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.className = "feedback bad"; msg.textContent = "That email address doesn't look right. Check for a typo."; return; }
      if (!navigator.onLine) { msg.className = "feedback bad"; msg.textContent = "Signing up needs an internet connection. Try again when you're back online."; return; }
      btn.disabled = true; msg.className = "feedback"; msg.textContent = "Signing you up…";
      try {
        const r = await fetch(NEWS_URL, { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ form: "news", email, app: "Davar", website: f.website.value, elapsed: Date.now() - shownAt, page: location.origin + "/#finish" }) });
        const data = await r.json().catch(() => ({}));
        if (!r.ok || !data.ok) throw new Error(data.error || "");
        store.set("newsJoined", true);
        $("#newsCard").querySelector("div").innerHTML = `<h3>Hear what's next</h3><p class="feedback good">You're on the list. Thanks!</p>`;
      } catch (err) {
        btn.disabled = false; msg.className = "feedback bad";
        msg.textContent = (err && err.message) || "That didn't go through. Try again in a minute.";
      }
    };
  }

  /* ---------- AI tutor ---------- */
  const TUTOR_URL = window.DAVAR_TUTOR_URL || "https://tutor.davarhebrew.app/chat";
  let chat = store.get("chat", []);                 // [{role: "user"|"model", text}]
  let tutorTopic = null, tutorDraft = "", tutorBusy = false;
  let speakReplies = store.get("speakReplies", false);
  const saveChat = () => store.set("chat", chat.slice(-40));
  function askAbout(topic, question) { tutorTopic = topic; tutorDraft = question; location.hash = "tutor"; }
  const learnedWords = () => Object.keys(cards).map(id => ITEMS[id]).filter(i => i && i.kind !== "sentence").map(i => `${i.h} (${i.en})`).slice(0, 120);

  // Light formatting for replies: **bold**, *italic*, line breaks and "- " lists. Text is escaped first.
  const inlineFmt = str => hebPhrases(str.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*(?!\s)([^*]+?)\*/g, "$1<i>$2</i>"));
  function fmt(text) {
    let html = "", inList = false;
    esc(text).split(/\n/).forEach(line => {
      const m = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);
      if (m) { if (!inList) { html += "<ul>"; inList = true; } html += `<li>${inlineFmt(m[1])}</li>`; return; }
      if (inList) { html += "</ul>"; inList = false; }
      if (line.trim()) html += `<p>${inlineFmt(line)}</p>`;
    });
    return html + (inList ? "</ul>" : "");
  }

  // Read a reply aloud with the phone's own voices: Hebrew parts in a Hebrew voice when the phone has one.
  let voices = [];
  const loadVoices = () => { try { voices = speechSynthesis.getVoices(); } catch (e) {} };
  if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", loadVoices); }
  function speakText(text) {
    if (!("speechSynthesis" in window)) return false;
    try {
      speechSynthesis.cancel(); if (!voices.length) loadVoices();
      const he = voices.find(v => /^(he|iw)/i.test(v.lang));
      const en = voices.find(v => /^en/i.test(v.lang) && v.localService) || voices.find(v => /^en/i.test(v.lang));
      const clean = text.replace(/[*_`#>]/g, "").replace(/\s+/g, " ");
      clean.split(/([֐-׿][֐-׿\s־]*)/).filter(p => p.trim()).forEach(p => {
        const heb = /[֐-׿]/.test(p);
        if (heb && !he) return; // no Hebrew voice on this phone: the transliteration is read instead
        const u = new SpeechSynthesisUtterance(p);
        u.lang = heb ? "he-IL" : (en ? en.lang : "en-US");
        const v = heb ? he : en; if (v) u.voice = v;
        u.rate = heb ? 0.8 : 1;
        speechSynthesis.speak(u);
      });
      return true;
    } catch (e) { return false; }
  }
  const stopSpeaking = () => { try { speechSynthesis.cancel(); } catch (e) {} };

  const STARTERS = [
    "Aleph has no sound. So what does it do?",
    "Why does Hebrew read right to left?",
    "How do I tell ב and כ apart?",
    "What does בְּרֵאשִׁית mean?"
  ];
  function tutor() {
    const msgHTML = (m, i) => m.role === "user"
      ? `<div class="msg me">${hebPhrases(esc(m.text))}</div>`
      : `<div class="msg bot">${fmt(m.text)}<button class="msg-say" data-i="${i}" aria-label="Read this answer aloud">🔊 Listen</button></div>`;
    view().innerHTML = `<h2>Tutor</h2><p class="sub">Ask anything about Biblical Hebrew, like a letter, a word, or a verse. Type, or tap the mic and ask out loud.</p>
      <div class="chat" id="chatlog" aria-live="polite">
        ${chat.length ? chat.map(msgHTML).join("") : `<div class="msg bot"><p>Shalom! I'm your Davar tutor. What would you like to understand better?</p></div>
          <div class="starters">${STARTERS.map(q => `<button class="starter">${hebPhrases(esc(q))}</button>`).join("")}</div>`}
        ${tutorBusy ? `<div class="msg bot typing"><span></span><span></span><span></span></div>` : ""}
      </div>
      <form class="composer" id="composer">
        ${SR ? `<button type="button" class="tmic" id="tmic" aria-label="Ask out loud">🎙</button>` : ""}
        <label for="tq" class="sr-only">Your question</label>
        <textarea id="tq" rows="1" maxlength="1500" placeholder="Ask a question…"></textarea>
        <button class="primary" id="tsend" type="submit">Send</button>
      </form>
      <div class="chat-tools">
        <label class="toggle"><input type="checkbox" id="tspeak" ${speakReplies ? "checked" : ""}> Read answers aloud</label>
        <button class="ghost" id="tnew" ${chat.length ? "" : "disabled"}>New conversation</button>
      </div>
      <p class="note">Answers come from Google's Gemini AI and can be wrong, so check them against your lessons. Please don't share personal details.</p>`;
    const q = $("#tq"), log = $("#chatlog");
    if (tutorDraft) { q.value = tutorDraft; tutorDraft = ""; }
    const grow = () => { q.style.height = "auto"; q.style.height = Math.min(q.scrollHeight, 160) + "px"; };
    q.addEventListener("input", grow); grow();
    if (q.value) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
    log.querySelectorAll(".starter").forEach(b => b.onclick = () => send(b.textContent));
    log.querySelectorAll(".msg-say").forEach(b => b.onclick = () => speakText(chat[+b.dataset.i].text));
    $("#composer").onsubmit = e => { e.preventDefault(); send(q.value); };
    q.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(q.value); } });
    $("#tspeak").onchange = e => { speakReplies = e.target.checked; store.set("speakReplies", speakReplies); if (!speakReplies) stopSpeaking(); };
    $("#tnew").onclick = () => { stopSpeaking(); chat = []; tutorTopic = null; saveChat(); tutor(); };
    if ($("#tmic")) $("#tmic").onclick = () => listenQuestion(q);
    const last = log.lastElementChild; if (last && chat.length) last.scrollIntoView({ block: "end" });
  }
  function listenQuestion(q) {
    if (activeRec) { try { activeRec.stop(); } catch (e) {} return; }
    stopSpeaking();
    let rec; try { rec = new SR(); } catch (e) { return; }
    rec.lang = navigator.language || "en-US"; rec.interimResults = true; rec.continuous = false;
    const btn = $("#tmic"); btn.classList.add("on");
    rec.onresult = e => { q.value = Array.from(e.results).map(r => r[0].transcript).join(" "); q.dispatchEvent(new Event("input")); if (e.results[e.results.length - 1].isFinal) { activeRec = null; send(q.value); } };
    rec.onerror = () => {}; rec.onend = () => { activeRec = null; if (btn) btn.classList.remove("on"); };
    try { rec.start(); activeRec = rec; } catch (e) { btn.classList.remove("on"); }
  }
  async function send(text) {
    text = String(text || "").trim();
    if (!text || tutorBusy) return;
    stopSpeaking();
    chat.push({ role: "user", text }); saveChat();
    if (!navigator.onLine) { chat.push({ role: "model", text: "The tutor needs an internet connection. Try again when you're back online." }); saveChat(); tutor(); return; }
    tutorBusy = true; tutor();
    let answer;
    try {
      const r = await fetch(TUTOR_URL, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chat.slice(-12), context: { lessonsDone: progress.done.length, learnedWords: learnedWords(), topic: tutorTopic } }) });
      const data = await r.json().catch(() => ({}));
      answer = r.ok && data.reply ? data.reply : (data.error || "The tutor couldn't answer just now. Try again in a moment.");
    } catch (e) { answer = "I couldn't reach the tutor. Check your connection and try again."; }
    tutorBusy = false;
    chat.push({ role: "model", text: answer }); saveChat();
    if (location.hash === "#tutor") { tutor(); if (speakReplies) speakText(answer); }
  }


  /* ---------- drive mode (audio only) ---------- */
  // One prebuilt track per lesson: hear each word with its meaning, then say it in Hebrew before
  // you hear it, then hear the Hebrew and say the meaning. Works with the screen locked, and from
  // the steering wheel / lock screen via the Media Session API.
  const DRIVE_LEN = {"1": 189, "2": 189, "3": 190, "4": 282, "5": 257, "6": 259, "7": 321, "8": 224, "9": 224, "10": 251, "11": 263, "12": 226, "13": 251, "14": 294, "15": 228, "16": 275, "17": 288, "18": 363, "19": 307, "20": 153, "21": 210, "22": 157, "23": 201, "24": 240, "25": 271, "26": 173, "27": 176, "28": 262, "29": 197, "30": 183, "31": 224, "32": 221, "33": 306, "34": 193, "35": 293, "36": 204, "37": 247, "38": 253, "39": 195, "40": 228, "41": 322, "42": 262, "43": 302, "44": 198, "45": 374, "46": 291, "47": 284, "48": 334, "49": 190, "50": 344}; // seconds per lesson track
  const DRIVE_CACHE = "davar-drive-v1";
  let drv = { audio: null, id: store.get("driveLesson", 1), auto: store.get("driveAuto", true), url: null };
  const driveSrc = id => "drive/lesson-" + id + ".mp3";
  const mmss = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  async function driveCached(id) {
    try { if (!("caches" in window)) return null; const c = await caches.open(DRIVE_CACHE); return await c.match(driveSrc(id)); } catch (e) { return null; }
  }
  function driveAudio() {
    if (drv.audio) return drv.audio;
    const a = drv.audio = new Audio();
    a.preload = "auto";
    a.addEventListener("timeupdate", driveTick);
    a.addEventListener("play", driveTick); a.addEventListener("pause", driveTick);
    a.addEventListener("ended", () => {
      store.set("drivePos", { id: drv.id, t: 0 });
      if (drv.auto && drv.id < LESSONS.length) driveLoad(drv.id + 1, true); else driveTick();
    });
    a.addEventListener("error", () => { const m = $("#driveMsg"); if (m) m.textContent = "Couldn't load this lesson. Check your signal, or save lessons for offline below."; });
    if ("mediaSession" in navigator) {
      const ms = navigator.mediaSession, set = (k, f) => { try { ms.setActionHandler(k, f); } catch (e) {} };
      set("play", () => a.play()); set("pause", () => a.pause());
      set("previoustrack", () => driveSkipLesson(-1)); set("nexttrack", () => driveSkipLesson(1));
      set("seekbackward", d => driveSeek(-((d && d.seekOffset) || 10))); set("seekforward", d => driveSeek((d && d.seekOffset) || 10));
    }
    return a;
  }
  async function driveLoad(id, autoplay, at) {
    const L = LESSONS.find(l => l.id === id); if (!L) return;
    const a = driveAudio();
    drv.id = id; store.set("driveLesson", id);
    if (drv.url) { URL.revokeObjectURL(drv.url); drv.url = null; }
    const hit = await driveCached(id);
    if (hit) { drv.url = URL.createObjectURL(await hit.blob()); a.src = drv.url; } else a.src = driveSrc(id);
    if (at) { const seek = () => { try { a.currentTime = at; } catch (e) {} a.removeEventListener("loadedmetadata", seek); }; a.addEventListener("loadedmetadata", seek); }
    if ("mediaSession" in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: "Lesson " + L.id + " · " + L.title, artist: "Davar", album: "Drive mode",
        artwork: [{ src: "icons/icon-512.png", sizes: "512x512", type: "image/png" }] });
    }
    if (autoplay) { const p = a.play(); if (p && p.catch) p.catch(() => {}); }
    driveTick(true);
  }
  function driveSeek(d) { const a = drv.audio; if (!a) return; a.currentTime = Math.max(0, Math.min((a.duration || 1e9) - 0.2, a.currentTime + d)); }
  function driveSkipLesson(d) {
    const a = drv.audio;
    if (d < 0 && a && a.currentTime > 5) { a.currentTime = 0; return; }
    const n = drv.id + d; if (n >= 1 && n <= LESSONS.length) driveLoad(n, !a || !a.paused || d !== 0);
  }
  let lastSave = 0;
  function driveTick(full) {
    const a = drv.audio, playing = a && !a.paused;
    if (a && Date.now() - lastSave > 3000) { lastSave = Date.now(); store.set("drivePos", { id: drv.id, t: a.currentTime || 0 }); }
    if (location.hash !== "#drive") return;
    if (full === true) return drive();
    const t = a ? a.currentTime : 0, dur = (a && isFinite(a.duration) && a.duration) || DRIVE_LEN[drv.id] || 0;
    const bar = $("#dBar"), pp = $("#dPlay");
    if (bar) bar.style.width = (dur ? 100 * t / dur : 0) + "%";
    if ($("#dTime")) $("#dTime").textContent = mmss(t) + " / " + mmss(dur);
    if (pp) { pp.textContent = playing ? "❚❚" : "▶"; pp.setAttribute("aria-label", playing ? "Pause" : "Play"); }
    if ("mediaSession" in navigator) navigator.mediaSession.playbackState = playing ? "playing" : "paused";
  }
  function drive() {
    const L = LESSONS.find(l => l.id === drv.id) || LESSONS[0];
    view().innerHTML = `<h2>Drive mode</h2><p class="sub">Audio only. Pick a lesson and press play before you pull out. After that, use your steering-wheel or lock-screen controls.</p>
      <div class="card drive-now">
        <p class="section-label">Lesson ${L.id} of ${LESSONS.length}</p>
        <div class="word">${L.heb}</div><h2>${esc(L.title)}</h2>
        <div class="drive-track"><div class="drive-bar" id="dBar"></div></div>
        <div class="drive-time" id="dTime">0:00 / ${mmss(DRIVE_LEN[L.id])}</div>
        <div class="drive-controls">
          <button id="dPrev" aria-label="Previous lesson">⏮</button>
          <button id="dBack" aria-label="Back 10 seconds">↺10</button>
          <button id="dPlay" class="primary drive-play" aria-label="Play">▶</button>
          <button id="dFwd" aria-label="Forward 10 seconds">10↻</button>
          <button id="dNext" aria-label="Next lesson">⏭</button>
        </div>
        <label class="toggle"><input type="checkbox" id="dAuto" ${drv.auto ? "checked" : ""}> Go on to the next lesson automatically</label>
        <div class="feedback" id="driveMsg" aria-live="polite"></div>
      </div>
      <div class="tip drive-how"><b>How each lesson goes</b><br>1. Hear each word, then its meaning.<br>2. Hear the English and say the Hebrew out loud, before Davar says it.<br>3. Hear the Hebrew and say what it means.</div>
      <p class="section-label">Lessons</p>
      <ul class="lessons">${LESSONS.map(l => `<li><button class="lesson drive-pick ${l.id === drv.id ? "current" : ""}" data-id="${l.id}">
        <span class="num">${l.id === drv.id ? "♪" : l.id}</span><span class="meta"><b>${esc(l.title)}</b><span>${l.heb}</span></span>
        <span class="state">${Math.round(DRIVE_LEN[l.id] / 60)} min${isDone(l.id) ? " · ✓" : ""}</span></button></li>`).join("")}</ul>
      <div class="card drive-offline"><p><b>No signal on your route?</b> Save every lesson on this phone first (about 30 MB, best on Wi-Fi).</p>
        <button id="dSave">Save lessons for offline</button><div class="feedback" id="dSaveMsg" aria-live="polite"></div></div>`;
    const a = driveAudio();
    if (!a.src) { const pos = store.get("drivePos", null); driveLoad(drv.id, false, pos && pos.id === drv.id ? pos.t : 0); return; }
    $("#dPlay").onclick = () => { if (a.paused) { const p = a.play(); if (p && p.catch) p.catch(() => {}); } else a.pause(); };
    $("#dBack").onclick = () => driveSeek(-10); $("#dFwd").onclick = () => driveSeek(10);
    $("#dPrev").onclick = () => driveSkipLesson(-1); $("#dNext").onclick = () => driveSkipLesson(1);
    $("#dAuto").onchange = e => { drv.auto = e.target.checked; store.set("driveAuto", drv.auto); };
    view().querySelectorAll(".drive-pick").forEach(b => b.onclick = () => driveLoad(+b.dataset.id, true));
    $("#dSave").onclick = driveSaveAll;
    (async () => { let n = 0; for (const l of LESSONS) if (await driveCached(l.id)) n++;
      const m = $("#dSaveMsg"); if (m && n) { m.className = "feedback good"; m.textContent = n === LESSONS.length ? "All lessons are saved on this phone." : n + " of " + LESSONS.length + " lessons saved."; } })();
    driveTick();
  }
  async function driveSaveAll() {
    const m = $("#dSaveMsg"), b = $("#dSave");
    if (!("caches" in window)) { m.textContent = "This browser can't save lessons. They'll stream instead."; return; }
    b.disabled = true;
    try {
      const c = await caches.open(DRIVE_CACHE);
      for (const l of LESSONS) {
        if (!(await c.match(driveSrc(l.id)))) { const r = await fetch(driveSrc(l.id)); if (!r.ok) throw new Error(r.status); await c.put(driveSrc(l.id), r); }
        if (location.hash === "#drive") { m.className = "feedback"; m.textContent = "Saving… " + l.id + " of " + LESSONS.length; }
      }
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      m.className = "feedback good"; m.textContent = "All lessons are saved on this phone.";
    } catch (e) { m.className = "feedback bad"; m.textContent = "Saving stopped. Check your connection and try again."; }
    b.disabled = false;
  }

  /* ---------- router ---------- */
  function route() {
    if (player) player.pause();
    if (drv.audio && location.hash !== "#drive") drv.audio.pause();
    if (activeRec) { try { activeRec.abort(); } catch (e) {} activeRec = null; }
    stopSpeaking();
    const h = location.hash.replace("#", "") || "home";
    const tab = h.startsWith("lesson") || h === "finish" ? "home" : h.startsWith("letters") ? "letters" : h.startsWith("read") ? "read" : h;
    document.querySelectorAll("nav a").forEach(a => a.setAttribute("aria-current", a.dataset.tab === tab ? "page" : "false"));
    const m = h.match(/^lesson-(\d+)$/);
    if (m) lesson(+m[1]);
    else if (h === "review") review();
    else if (h === "letters") alphabet();
    else if (h === "letters-name") nameDrill();
    else if (h === "letters-trace") trace();
    else if (h === "letters-write") write();
    else if (h === "speak") speak();
    else if (h === "tutor") tutor();
    else if (h === "share") share();
    else if (h === "drive") drive();
    else if (h === "support") support();
    else if (h === "about") about();
    else if (h === "finish") courseComplete();
    else if (h === "read") read();
    else if (h.startsWith("read-")) read(h.slice(5));
    else home();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  window.__davarTest = { drive: () => drv, checkSpeech, glyphBox, scoreAll, judge, loadFont, LETTERS };
  updateStat(); route();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost") &&!location.hostname.endsWith("claude.ai") && !location.hostname.includes("claudeusercontent")) {
    // When a new version finishes downloading, switch to it right away (unless something is playing).
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloading) return;
      if (drv.audio && !drv.audio.paused) return; // don't cut off a Drive lesson; it updates next time
      reloading = true; location.reload();
    });
    navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(() => {});
    document.addEventListener("visibilitychange", () => { if (!document.hidden) navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); });
  }
})();
