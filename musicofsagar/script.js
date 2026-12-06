const PHONE_INTL = "919392841237";            // WhatsApp / phone with country code, no "+"
const EMAIL = "Musicofsagar@gmail.com";
/* open WhatsApp / external link; if a pop-up blocker or embedded viewer refuses, show a tappable link */
function openLink(url, statusEl, label) {
  let w = null;
  try { w = window.open(url, "_blank"); if (w) w.opener = null; } catch {}
  if (statusEl) {
    statusEl.className = "form-status ok";
    statusEl.innerHTML = w ? `Opening ${label}… just hit send!` : `<a href="${url}" target="_blank" rel="noopener" class="fallback-link">Tap here to open ${label} →</a>`;
  }
}
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- nav + scroll progress ---------- */
const nav = document.querySelector(".nav");
const bar = document.getElementById("progress");
const onScroll = () => {
  nav.classList.toggle("scrolled", scrollY > 20);
  document.body.classList.toggle("scrolled", scrollY > 60);
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
};
addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll); onScroll();

const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
const setMenu = open => {
  toggle.setAttribute("aria-expanded", open);
  links.classList.toggle("open", open);
  nav.classList.toggle("menu-open", open);
};
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
links.addEventListener("click", e => { if (e.target.tagName === "A") setMenu(false); });
addEventListener("resize", () => { if (innerWidth > 900) setMenu(false); });

/* links that preselect a service in the form */
document.querySelectorAll("[data-service]").forEach(a =>
  a.addEventListener("click", () => { document.getElementById("service").value = a.dataset.service; })
);

/* YouTube: click the poster to play on the page.
   Inside an embedded viewer (e.g. a preview frame) the poster just opens YouTube. */
const embedded = (() => { try { return window.self !== window.top; } catch { return true; } })();
document.querySelectorAll("[data-yt]").forEach(el => {
  const id = el.dataset.yt.trim(), poster = el.querySelector(".yt-poster");
  if (!id || !poster || embedded) return;
  poster.addEventListener("click", e => {
    e.preventDefault();
    el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="Music of Sagar demo video"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  });
});

/* ---------- reveal on scroll (staggered) ---------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".section-head, .mac-card, .product, .coll, .trust-item, .founder, .track, .mode, .brand-tile, .piano-wrap, .media-card, .faq details, .ticket, .form").forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.tagName === el.tagName);
  el.classList.add("reveal");
  el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 90 + "ms";
  io.observe(el);
});

/* ---------- floating notes in the hero ---------- */
const notesBg = document.getElementById("notes-bg");
if (!reduceMotion) {
  const glyphs = ["♪", "♫", "♩", "♬", "𝄞"];
  const count = innerWidth < 600 ? 9 : 16;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.textContent = glyphs[i % glyphs.length];
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 1 + Math.random() * 2.2 + "rem";
    s.style.animationDuration = 12 + Math.random() * 14 + "s";
    s.style.animationDelay = -Math.random() * 20 + "s";
    notesBg.appendChild(s);
  }
}

/* ---------- animated sound-wave dividers ---------- */
function wavePath(width, h, period, amp) {
  let d = `M0 ${h / 2}`;
  for (let x = 0; x < width; x += period) d += ` Q${x + period / 4} ${h / 2 - amp} ${x + period / 2} ${h / 2} T${x + period} ${h / 2}`;
  return d;
}
document.querySelectorAll(".wave-div").forEach((el, i) => {
  const svg = (paths) => `<svg viewBox="0 0 2880 80" preserveAspectRatio="none">${paths}</svg>`;
  el.innerHTML =
    svg(`<path class="w1" d="${wavePath(2880, 80, 240 + i * 40, 26)}"/>`) +
    svg(`<path class="w2" d="${wavePath(2880, 80, 360, 16)}"/>`);
});

/* ---------- neon wave strands behind the hero headline ---------- */
const neon = document.getElementById("neon");
if (neon) {
  const strands = (n, amp, period, color) => Array.from({ length: n }, (_, k) =>
    `<path d="${wavePath(2880, 200, period, amp * (1 - k / n))}" stroke="${color}" opacity="${0.25 + 0.6 * (1 - k / n)}"/>`).join("");
  neon.innerHTML =
    `<svg viewBox="0 0 2880 200" preserveAspectRatio="none">${strands(6, 90, 300, "#ff4d6d")}</svg>` +
    `<svg viewBox="0 0 2880 200" preserveAspectRatio="none">${strands(5, 70, 420, "#7b5cff")}</svg>`;
}

/* ---------- 3D tilt + shine on cards (mouse only) ---------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll(".mac-card, .brand-tile, .mode, .product, .coll").forEach(card => {
    card.classList.add("tilt");
    const shine = document.createElement("span"); shine.className = "shine"; card.appendChild(shine);
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--ry", (x - .5) * 10 + "deg");
      card.style.setProperty("--rx", (.5 - y) * 10 + "deg");
      card.style.setProperty("--mx", x * 100 + "%"); card.style.setProperty("--my", y * 100 + "%");
    });
    card.addEventListener("pointerleave", () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
  });

  /* magnetic buttons */
  document.querySelectorAll(".btn, .play").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .25}px`;
    });
    b.addEventListener("pointerleave", () => { b.style.translate = ""; });
  });
}

/* note burst when a button is clicked */
function burst(x, y, n = 7) {
  if (reduceMotion) return;
  const colors = ["#ff9f1c", "#ff4d6d", "#7b5cff", "#12a150"];
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = "burst"; s.textContent = ["♪", "♫", "♬", "♩"][i % 4];
    const ang = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 60;
    s.style.cssText = `left:${x - 8}px;top:${y - 12}px;color:${colors[i % 4]};--dx:${Math.cos(ang) * dist}px;--dy:${Math.sin(ang) * dist - 30}px;--rot:${Math.random() * 90 - 45}deg`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 900);
  }
}
document.addEventListener("click", e => {
  const b = e.target.closest(".btn, .chip, .card-link");
  if (b) burst(e.clientX || b.getBoundingClientRect().left, e.clientY || b.getBoundingClientRect().top);
});

/* ---------- tiny synth (Web Audio) with four tones ---------- */
let ctx, master;
function audio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = .9;
    const comp = ctx.createDynamicsCompressor(); master.connect(comp).connect(ctx.destination);
  }
  return ctx;
}
const TONES = {
  piano:  { parts: [["triangle", 1, 1], ["sine", 2, .3], ["sine", 3, .08]], a: .005, d: 1.4, sustain: false },
  epiano: { parts: [["sine", 1, 1], ["sine", 4, .12], ["triangle", 1.002, .4]], a: .01, d: 1.8, sustain: false, trem: 5.5 },
  pad:    { parts: [["sawtooth", 1, .35], ["sawtooth", 1.006, .35], ["sine", .5, .5]], a: .35, d: 2.2, sustain: true, lp: 1400 },
  organ:  { parts: [["sine", 1, 1], ["sine", 2, .6], ["sine", 3, .4], ["sine", 4, .25], ["sine", 8, .1]], a: .02, d: .7, sustain: true }
};
let currentTone = "piano";
function tone(freq, when = 0, dur, vol = .16, preset = currentTone) {
  const c = audio(), p = TONES[preset], t = c.currentTime + when, len = dur ?? p.d;
  const g = c.createGain();
  let out = g;
  if (p.lp) { const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = p.lp; g.connect(f); out = f; }
  out.connect(master);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + p.a);
  if (p.sustain) { g.gain.setValueAtTime(vol, t + Math.max(p.a, len - .3)); g.gain.linearRampToValueAtTime(0, t + len); }
  else g.gain.exponentialRampToValueAtTime(.0001, t + len);
  if (p.trem) {
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = p.trem; lg.gain.value = vol * .35;
    lfo.connect(lg).connect(g.gain); lfo.start(t); lfo.stop(t + len + .05);
  }
  p.parts.forEach(([type, mult, lvl]) => {
    const o = c.createOscillator(), og = c.createGain();
    o.type = type; o.frequency.value = freq * mult; og.gain.value = lvl / p.parts.length * 1.6;
    o.connect(og).connect(g); o.start(t); o.stop(t + len + .05);
  });
}
const hz = n => 440 * Math.pow(2, (n - 69) / 12);

/* ---------- hero demo: rig plays a loop, page pulses on the beat ---------- */
const playBtn = document.getElementById("play");
const rig = document.getElementById("rig");
const npTitle = document.getElementById("np-title");
const dawTime = document.getElementById("daw-time");
const dawMode = document.getElementById("daw-mode");
const progression = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]]; // C Am F G
const STEP = .28, BAR = STEP * 6;
let loop, clock, barN = 0, started = 0;
function beat() { document.body.classList.remove("beat"); void document.body.offsetWidth; document.body.classList.add("beat"); }
function playBar() {
  const notes = progression[barN++ % progression.length];
  tone(hz(notes[0] - 12), 0, BAR + .1, .12, "pad");
  tone(hz(notes[0] - 24), 0, .5, .2, "piano");
  [0, 1, 2, 3, 2, 1].forEach((n, i) => {
    tone(hz(notes[n]), i * STEP, .8, .1, "epiano");
    if (i % 2 === 0) setTimeout(beat, i * STEP * 1000);
  });
}
playBtn.addEventListener("click", () => {
  const on = playBtn.getAttribute("aria-pressed") !== "true";
  playBtn.setAttribute("aria-pressed", on);
  rig.classList.toggle("playing", on);
  npTitle.textContent = on ? "Live rig demo · MainStage-style loop" : "Hit play: hear the rig";
  dawMode.textContent = on ? "● Live performance" : "Studio session";
  if (on) {
    audio().resume(); barN = 0; playBar(); loop = setInterval(playBar, BAR * 1000);
    started = Date.now();
    clock = setInterval(() => { const s = Math.floor((Date.now() - started) / 1000); dawTime.textContent = `${String(s / 60 | 0).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }, 250);
  } else { clearInterval(loop); clearInterval(clock); document.body.classList.remove("beat"); }
});

/* ---------- playable piano with tone switch ---------- */
const pianoEl = document.getElementById("piano-keys");
const whites = [["C", 60, "a"], ["D", 62, "s"], ["E", 64, "d"], ["F", 65, "f"], ["G", 67, "g"], ["A", 69, "h"], ["B", 71, "j"], ["C", 72, "k"]];
const blacks = [["C#", 61, "w", 1], ["D#", 63, "e", 2], ["F#", 66, "t", 4], ["G#", 68, "y", 5], ["A#", 70, "u", 6]];
const keyMap = {};
const makeKey = ([name, midi, kb, pos], cls) => {
  const b = document.createElement("button");
  b.className = "key " + cls; b.type = "button";
  b.setAttribute("aria-label", name); b.textContent = kb.toUpperCase();
  if (pos) b.style.left = `calc(1.1rem + (100% - 2.2rem) * ${pos / 8} - (100% - 2.2rem) / 8 * .3)`;
  b.addEventListener("pointerdown", e => { e.preventDefault(); hit(b, midi, e.clientX, e.clientY); });
  b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hit(b, midi); } });
  keyMap[kb] = [b, midi];
  pianoEl.appendChild(b);
};
whites.forEach(k => makeKey(k, "white"));
blacks.forEach(k => makeKey(k, "black"));
function hit(btn, midi, x, y) {
  audio().resume(); tone(hz(midi), 0, undefined, .2);
  btn.classList.add("active"); setTimeout(() => btn.classList.remove("active"), 180);
  if (reduceMotion) return;
  const r = btn.getBoundingClientRect();
  const s = document.createElement("span"); s.className = "note-pop"; s.textContent = ["♪", "♫", "♩", "♬"][midi % 4];
  s.style.left = (x ?? r.left + r.width / 2) - 10 + "px"; s.style.top = (y ?? r.top + 20) - 30 + "px";
  document.body.appendChild(s); setTimeout(() => s.remove(), 1000);
}
addEventListener("keydown", e => {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(document.activeElement.tagName)) return;
  const k = keyMap[e.key.toLowerCase()];
  if (k) hit(k[0], k[1]);
});
document.querySelectorAll(".tone-switch button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".tone-switch button").forEach(x => x.setAttribute("aria-checked", x === b));
  currentTone = b.dataset.tone;
  audio().resume();
  [60, 64, 67].forEach((n, i) => tone(hz(n), i * .09, undefined, .14));   // quick preview chord
}));

/* ---------- contact form: WhatsApp or email, no backend needed ---------- */
const form = document.getElementById("contact-form");
const status = form.querySelector(".form-status");
form.addEventListener("submit", e => {
  e.preventDefault();
  if (form.botcheck.value) return;
  let ok = true;
  form.querySelectorAll("[required]").forEach(f => { const bad = !f.value.trim(); f.setAttribute("aria-invalid", bad); if (bad) ok = false; });
  if (!ok) { status.textContent = "Please add your name, how to reach you, and a short message."; status.className = "form-status err"; return; }
  const d = Object.fromEntries(new FormData(form));
  const text = `Hi Sagar! 🎹\n\nName: ${d.name}\nContact: ${d.contact}\nNeed: ${d.service}\nMode: ${d.mode}\nGear: ${d.gear || "-"}\n\n${d.message}`;
  const via = e.submitter?.dataset.via || "whatsapp";
  if (via === "whatsapp") openLink(`https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`, status, "WhatsApp");
  else {
    const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("Enquiry: " + d.service)}&body=${encodeURIComponent(text)}`;
    status.className = "form-status ok";
    status.innerHTML = `<a href="${mail}" class="fallback-link">Tap here to open your email app →</a> or write to ${EMAIL}`;
    location.href = mail;
  }
});

/* ---------- MacBook Pro builder ---------- */
const hint = document.getElementById("chip-hint");
const range = document.querySelector(".chip-range");
function centerChip(b, smooth) {   // scroll only the chip row, never the page or card
  range.scrollTo({ left: b.offsetLeft - range.clientWidth / 2 + b.offsetWidth / 2, behavior: smooth && !reduceMotion ? "smooth" : "auto" });
}
function radioGroup(sel, onPick) {
  const items = [...document.querySelectorAll(sel)];
  items.forEach(b => b.addEventListener("click", () => {
    items.forEach(x => x.setAttribute("aria-checked", x === b));
    onPick && onPick(b);
  }));
  return () => items.find(x => x.getAttribute("aria-checked") === "true");
}
const chipPicked = radioGroup(".cpu", b => {
  hint.innerHTML = `<b>${b.dataset.chip}</b>${b.dataset.hint}`;
  hint.style.animation = "none"; void hint.offsetWidth; hint.style.animation = "";
  centerChip(b, true);
  // each chip plays a rising note: i5 low, M5 high
  const idx = [...document.querySelectorAll(".cpu")].indexOf(b);
  try { audio().resume(); tone(hz([60, 62, 64, 67, 69, 72, 74, 76][idx]), 0, .6, .12, "epiano"); } catch {}
  const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 20, 5);
});
const usePicked = radioGroup("[data-use]");
const budgetPicked = radioGroup("[data-budget]");
document.getElementById("builder-cta").addEventListener("click", () => {
  const text = `Hi Sagar! 💻🎹 Please arrange a MacBook Pro for me.\n\nChip: ${chipPicked().dataset.chip}\nUse: ${usePicked().dataset.use}\nBudget: ${budgetPicked().dataset.budget}`;
  openLink(`https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`, document.getElementById("builder-status"), "WhatsApp");
});
centerChip(document.querySelector('.cpu[aria-checked="true"]'), false);
