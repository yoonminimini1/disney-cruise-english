/* Cruise English — app logic
   Flow: hear the other person → read the Korean mission → say it yourself →
         reveal the native model + nuance tip → compare + shadow 3x            */

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

const LS = "cruiseEn.v1.";
const store = {
  get(k, d) {
    try { const v = localStorage.getItem(LS + k); return v === null ? d : JSON.parse(v); }
    catch (e) { return d; }
  },
  set(k, v) { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} }
};

const settings = Object.assign({
  voiceURI: "", slow: false, autoPlay: true, showKo: true, apiKey: "", aiOn: false
}, store.get("settings", {}));

let done = store.get("done", {});            // { "airport:0": true }
let bookmarks = store.get("bookmarks", []);  // ["airport:0", ...]

const state = {
  view: "home",
  origin: "home",
  deck: [],
  pos: 0,
  revealed: false,
  heard: "",
  itemDone: false,
  echo: null,
  echoCount: 0,
  timer: { left: 600, running: false, id: null, total: 600 }
};

/* ───────────────────────── speech ───────────────────────── */
let voices = [];
const PREF = /premium|enhanced|natural|neural|siri|google us|google uk|samantha|karen|moira|tessa|ava|allison|serena|daniel|alex/i;

function loadVoices() {
  const all = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  voices = all.filter(v => /^en[-_]/i.test(v.lang)).sort((a, b) => {
    const pa = PREF.test(a.name) ? 0 : 1, pb = PREF.test(b.name) ? 0 : 1;
    if (pa !== pb) return pa - pb;
    const la = /^en[-_]US/i.test(a.lang) ? 0 : 1, lb = /^en[-_]US/i.test(b.lang) ? 0 : 1;
    return la - lb || a.name.localeCompare(b.name);
  });
  const sel = $("#voiceSelect");
  if (!sel) return;
  sel.innerHTML = "";
  if (!voices.length) { sel.innerHTML = '<option value="">이 기기의 영어 목소리 없음</option>'; return; }
  const auto = document.createElement("option");
  auto.value = ""; auto.textContent = "자동 (가장 좋은 목소리)";
  sel.appendChild(auto);
  voices.forEach(v => {
    const o = document.createElement("option");
    o.value = v.voiceURI;
    o.textContent = v.name.replace(/\s*\(.*?\)\s*/g, " ").trim() + " · " + v.lang;
    sel.appendChild(o);
  });
  sel.value = settings.voiceURI || "";
}
if (window.speechSynthesis) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

function pickVoice() {
  if (!voices.length) loadVoices();
  const byUri = voices.find(v => v.voiceURI === settings.voiceURI);
  return byUri || voices[0] || null;
}

function speak(text, opts) {
  if (!window.speechSynthesis || !text) return;
  const o = opts || {};
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  if (v) u.voice = v;
  u.lang = (v && v.lang) || "en-US";
  u.pitch = 1.0;
  u.rate = o.slow || settings.slow ? 0.82 : 0.98;
  u.volume = 1;
  speechSynthesis.speak(u);
}

/* ───────────────────────── recognition ───────────────────────── */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let recog = null, listening = false;

function stopListen() {
  if (recog) { try { recog.stop(); } catch (e) {} }
  listening = false;
}

function listen(onResult, onEnd) {
  if (!SR) {
    toast("이 브라우저는 마이크 인식을 지원하지 않아요. 소리 내어 말한 뒤 모범 표현과 비교해 보세요 🙂");
    if (onEnd) onEnd();
    return;
  }
  stopListen();
  recog = new SR();
  recog.lang = "en-US";
  recog.interimResults = false;
  recog.maxAlternatives = 1;
  recog.continuous = false;
  let got = false;
  recog.onresult = e => {
    got = true;
    let text = "";
    for (let i = 0; i < e.results.length; i++) text += " " + e.results[i][0].transcript;
    if (onResult) onResult(text.trim());
  };
  recog.onerror = e => {
    listening = false;
    if (/not-allowed|service-not-allowed/i.test(e.error)) toast("마이크 권한을 허용해 주세요.");
    else if (/no-speech/i.test(e.error)) toast("잘 안 들렸어요. 조금 크게 한 번 더 🙂");
    if (onEnd) onEnd();
  };
  recog.onend = () => {
    listening = false;
    if (!got && onEnd) onEnd();
  };
  try { recog.start(); listening = true; }
  catch (e) { listening = false; toast("마이크를 켤 수 없어요."); if (onEnd) onEnd(); }
}

/* ───────────────────────── text compare ───────────────────────── */
const STOP = new Set(["a","an","the","to","of","and","or","is","are","was","were","be","been","we","i","you","it","its","in","on","at","for","with","do","does","did","could","can","would","will","that","this","these","those","just","so","my","our","me","us","please","if","about","as","by","from","have","has","had","not","but"]);

function tokens(t) {
  return expand(((t || "").toLowerCase().replace(/[’]/g, "'"))).match(/[a-z0-9']+/g) || [];
}

const CONTRACTIONS = {
  "i'm": "i am", "i've": "i have", "i'll": "i will", "i'd": "i would",
  "we're": "we are", "we've": "we have", "we'll": "we will", "we'd": "we would",
  "you're": "you are", "you've": "you have", "you'll": "you will", "you'd": "you would",
  "they're": "they are", "they've": "they have", "they'll": "they will", "they'd": "they would",
  "he's": "he is", "she's": "she is", "it's": "it is", "that's": "that is",
  "there's": "there is", "what's": "what is", "let's": "let us",
  "don't": "do not", "doesn't": "does not", "didn't": "did not",
  "can't": "cannot", "couldn't": "could not", "won't": "will not",
  "wouldn't": "would not", "shouldn't": "should not", "isn't": "is not",
  "aren't": "are not", "wasn't": "was not", "weren't": "were not",
  "haven't": "have not", "hasn't": "has not", "hadn't": "had not",
  "gonna": "going to", "wanna": "want to", "gotta": "got to"
};
const NUMWORDS = { "0":"zero","1":"one","2":"two","3":"three","4":"four","5":"five","6":"six","7":"seven","8":"eight","9":"nine","10":"ten","11":"eleven","12":"twelve","13":"thirteen","14":"fourteen","15":"fifteen","16":"sixteen","17":"seventeen","18":"eighteen","19":"nineteen","20":"twenty" };

function expand(t) {
  const s = " " + t.replace(/\s+/g, " ").trim() + " ";
  let out = s;
  Object.keys(CONTRACTIONS).forEach(k => {
    out = out.split(" " + k + " ").join(" " + CONTRACTIONS[k] + " ");
    out = out.split(" " + k + ",").join(" " + CONTRACTIONS[k] + " ");
  });
  out = out.replace(/\b(\d{1,2})\b/g, (m) => NUMWORDS[m] || m);
  return out.trim();
}

function align(modelTokens, saidTokens) {
  const n = modelTokens.length, m = saidTokens.length;
  const dp = Array.from({ length: n + 1 }, () => new Int16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = modelTokens[i] === saidTokens[j]
        ? dp[i + 1][j + 1] + 1
        : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const hit = new Array(n).fill(false);
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (modelTokens[i] === saidTokens[j]) { hit[i] = true; i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  return hit;
}

function compare(model, said) {
  const words = model.match(/[A-Za-z0-9']+/g) || [];
  const expTok = [], tokWord = [];
  words.forEach((w, i) => tokens(w).forEach(t => { expTok.push(t); tokWord.push(i); }));
  const hitTok = align(expTok, tokens(said));
  const wordHit = new Array(words.length).fill(false);
  let total = 0, got = 0;
  expTok.forEach((t, k) => {
    if (hitTok[k]) wordHit[tokWord[k]] = true;
    if (!STOP.has(t)) { total++; if (hitTok[k]) got++; }
  });
  const ratio = total ? got / total : 0;
  let html = "", last = 0, wi = 0, m2;
  const re = /[A-Za-z0-9']+/g;
  while ((m2 = re.exec(model)) !== null) {
    html += esc(model.slice(last, m2.index));
    const parts = tokens(m2[0]);
    const isStop = parts.length > 0 && parts.every(p => STOP.has(p));
    const cls = wordHit[wi] ? "hit" : (isStop ? "stop" : "miss");
    html += '<span class="' + cls + '">' + esc(m2[0]) + "</span>";
    last = m2.index + m2[0].length;
    wi++;
  }
  html += esc(model.slice(last));
  return { ratio, html, said: said || "" };
}

function feedbackFor(ratio, said) {
  if (!said) return "마이크에 잡힌 말이 없어요. 한 번 듣고 다시 말해볼까요?";
  if (ratio >= 0.85) return "<b>거의 똑같아요.</b> 이 문장은 이제 내 표현이에요. 한 번만 더 자연스럽게 굴려보세요.";
  if (ratio >= 0.6) return "<b>핵심은 다 전달됐어요.</b> 색이 빠진 단어만 붙여서 한 번 더 말해보세요.";
  if (ratio >= 0.35) return "<b>절반쯤 왔어요.</b> 초록 단어를 이어 붙이듯 다시 말해보면 훨씬 매끄러워져요.";
  if (ratio > 0) return "<b>몇 단어는 나왔어요.</b> 문장을 한 번 듣고, 통째로 따라 말해보세요.";
  return "단어가 조금 다르게 잡혔어요. <b>듣기</b>를 한 번 누르고 천천히 따라 말해보세요.";
}

/* ───────────────────────── helpers ───────────────────────── */
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function toast(msg, ms) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), ms || 2600);
}
function itemByKey(k) { return ALL_ITEMS.find(i => i.key === k); }
function scenarioDone(s) { return s.items.filter((_, i) => done[s.id + ":" + i]).length; }
function todayStr() { return new Date().toISOString().slice(0, 10); }

function touchStreak() {
  const st = store.get("streak", { last: "", count: 0 });
  const t = todayStr();
  if (st.last === t) return st.count;
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const next = st.last === y ? st.count + 1 : 1;
  store.set("streak", { last: t, count: next });
  return next;
}
function streakCount() {
  const st = store.get("streak", { last: "", count: 0 });
  const t = todayStr();
  if (st.last === t) return st.count;
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  return st.last === y ? st.count : 0;
}

/* ───────────────────────── views ───────────────────────── */
function showView(name, opts) {
  const o = opts || {};
  state.view = name;
  $$(".view").forEach(v => (v.hidden = true));
  const el = $("#view-" + name);
  if (el) el.hidden = false;
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === name));
  document.body.classList.toggle("focus-mode", name === "practice");
  $("#tabbar").style.display = (name === "practice") ? "none" : "flex";
  if (!o.keepScroll) window.scrollTo({ top: 0, behavior: "auto" });
  if (name === "home") renderHome();
  if (name === "saved") renderSaved();
  if (name === "settings") renderSettings();
}

/* ───────────────────────── home ───────────────────────── */
function renderHome() {
  $("#statDone").textContent = Object.keys(done).length;
  $("#statSaved").textContent = bookmarks.length;
  $("#statStreak").textContent = streakCount();

  const list = $("#scenarioList");
  list.innerHTML = "";
  SCENARIOS.forEach((s, si) => {
    const d = scenarioDone(s);
    const b = document.createElement("button");
    b.className = "scn";
    b.innerHTML =
      '<span class="scn-ico" style="background:' + s.tint + '">' + s.emoji + "</span>" +
      '<span class="scn-body">' +
        '<span class="scn-no">SITUATION ' + String(s.no).padStart(2, "0") + "</span>" +
        '<span class="scn-title">' + esc(s.title) + "</span>" +
        '<span class="scn-sub">' + esc(s.sub) + " · " + d + "/" + s.items.length + "</span>" +
        '<span class="scn-bar"><i style="width:' + (d / s.items.length * 100) + '%"></i></span>' +
      "</span>" +
      '<span class="scn-arrow">›</span>';
    b.addEventListener("click", () => startDeck(s.items.map((_, i) => s.id + ":" + i), "home"));
    list.appendChild(b);
  });

  const next = ALL_ITEMS.find(i => !done[i.key]);
  $("#continueSub").textContent = next ? next.scenario.title : "처음부터 다시";
  updateAiCard();
}

function updateAiCard() {
  const on = settings.apiKey && settings.aiOn;
  $("#aiCard").classList.toggle("off", !on);
  $("#aiCta").textContent = on ? "대화 시작하기 →" : "설정에서 켜기 →";
}

/* ───────────────────────── deck & practice ───────────────────────── */
function startDeck(keys, origin) {
  if (!keys.length) { toast("연습할 문장이 없어요."); return; }
  state.deck = keys.slice();
  state.pos = 0;
  state.origin = origin || state.view;
  state.revealed = false;
  state.heard = "";
  showView("practice");
  renderPractice();
}

function startScenario(s) { startDeck(s.items.map((_, i) => s.id + ":" + i), "home"); }

function renderPractice() {
  const item = itemByKey(state.deck[state.pos]);
  if (!item) { showView("home"); return; }
  const s = item.scenario;

  $("#practiceKicker").textContent = s.emoji + "  " + s.title;
  const dots = $("#practiceDots");
  dots.innerHTML = state.deck.map((k, i) =>
    '<i class="' + (done[k] ? "done" : "") + (i === state.pos ? " now" : "") + '"></i>').join("");
  $("#practiceStar").textContent = bookmarks.includes(item.key) ? "★" : "☆";
  $("#practiceStar").classList.toggle("on", bookmarks.includes(item.key));

  state.revealed = false;
  state.heard = "";
  state.itemDone = !!done[item.key];

  const body = $("#practiceBody");
  body.innerHTML =
    '<div class="crew-card">' +
      '<div class="crew-top"><span class="crew-dot"></span><span class="crew-tag">THEY SAY</span></div>' +
      '<p class="crew-en" id="crewEn">' + esc(item.crew) + "</p>" +
      '<p class="crew-ko" id="crewKo">' + esc(item.crewKo) + "</p>" +
      '<div class="crew-tools">' +
        '<button class="tool" data-act="play">🔊 듣기</button>' +
        '<button class="tool" data-act="slow">🐢 느리게</button>' +
        '<button class="tool" data-act="hide">👁 문장 가리기</button>' +
      "</div>" +
    "</div>" +
    '<div class="mission">' +
      '<span class="m-ico">🎯</span>' +
      "<div><b>YOUR MISSION</b><p>" + esc(item.mission) + "</p></div>" +
    "</div>" +
    '<div class="mic-zone">' +
      '<button class="mic-btn" id="micBtn" aria-label="말해보기">🎙</button>' +
      '<p class="mic-label" id="micLabel">먼저 말해보기</p>' +
      '<p class="mic-hint">속으로 말했어도 괜찮아요 — 정답은 아래에 있어요.</p>' +
      '<div id="micResult"></div>' +
    "</div>" +
    '<div class="reveal-wrap" id="revealWrap"></div>' +
    '<div class="practice-nav">' +
      '<button class="btn btn-ghost" id="prevBtn"' + (state.pos === 0 ? " disabled" : "") + ">← 이전</button>" +
      '<button class="btn btn-navy" id="nextBtn">' + (state.pos === state.deck.length - 1 ? "마무리" : "다음 문장 →") + "</button>" +
    "</div>";

  applyKoVisibility();
  renderReveal();

  $("#crewKo").classList.toggle("hide", !settings.showKo);

  $$(".crew-tools .tool", body).forEach(b => {
    b.addEventListener("click", () => {
      const act = b.dataset.act;
      if (act === "play") speak(item.crew);
      if (act === "slow") speak(item.crew, { slow: true });
      if (act === "hide") {
        const card = b.closest(".crew-card");
        const on = card.classList.toggle("masked");
        b.classList.toggle("on", on);
        b.textContent = on ? "👁 문장 보기" : "👁 문장 가리기";
      }
    });
  });

  $("#micBtn").addEventListener("click", () => {
    if (listening) { stopListen(); return; }
    const btn = $("#micBtn");
    btn.classList.add("rec");
    $("#micLabel").textContent = "듣고 있어요…";
    listen(text => {
      state.heard = text;
      renderMicResult();
      btn.classList.remove("rec");
      $("#micLabel").textContent = "한 번 더 말해보기";
      if (state.revealed) renderReveal();
    }, () => {
      btn.classList.remove("rec");
      if ($("#micLabel")) $("#micLabel").textContent = state.heard ? "한 번 더 말해보기" : "먼저 말해보기";
    });
  });

  $("#prevBtn").addEventListener("click", () => go(-1));
  $("#nextBtn").addEventListener("click", () => go(1));

  if (settings.autoPlay) setTimeout(() => speak(item.crew), 260);
}

function go(dir) {
  const item = itemByKey(state.deck[state.pos]);
  if (dir > 0) {
    if (item) {
      done[item.key] = true;
      store.set("done", done);
      touchStreak();
    }
    if (state.pos >= state.deck.length - 1) {
      endDeck();
      return;
    }
    state.pos++;
  } else {
    if (state.pos === 0) return;
    state.pos--;
  }
  speechSynthesis && speechSynthesis.cancel();
  renderPractice();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function endDeck() {
  const total = state.deck.length;
  const all = Object.keys(done).length;
  toast("오늘 " + total + "문장 완료! 전체 " + all + "/40 🛳️", 3200);
  showView(state.origin === "saved" ? "saved" : "home");
}

function renderMicResult() {
  const box = $("#micResult");
  if (!box) return;
  if (!state.heard) { box.innerHTML = ""; return; }
  box.innerHTML = '<div class="mic-transcript"><b>MY VOICE</b>' + esc(state.heard) + "</div>";
}

function renderReveal() {
  const wrap = $("#revealWrap");
  if (!wrap) return;
  const item = itemByKey(state.deck[state.pos]);

  if (!state.revealed) {
    wrap.innerHTML = '<button class="reveal-btn" id="revealBtn">' +
      (state.heard ? "내 말과 비교하며 모범 표현 보기" : "모범 표현 보기") +
      " <span>↓</span></button>";
    $("#revealBtn").addEventListener("click", () => {
      state.revealed = true;
      speak(item.models[0].en);
      renderReveal();
    });
    return;
  }

  let html = "";
  item.models.forEach((m, i) => {
    html += '<div class="model">' +
      '<div class="model-top">' +
        '<span class="pill' + (i ? " alt" : "") + '">' + esc(m.label) + "</span>" +
        '<button class="play-mini" data-play="' + i + '" aria-label="듣기">🔊</button>' +
      "</div>" +
      '<p class="model-en">' + esc(m.en) + "</p>" +
      '<p class="model-ko">' + esc(m.ko) + "</p>" +
    "</div>";
  });

  html += '<div class="tip"><span class="t-ico">💡</span><span>' + esc(item.tip) + "</span></div>";

  if (state.heard) {
    const c = compare(item.models[0].en, state.heard);
    const pct = Math.round(c.ratio * 100);
    const cls = pct >= 80 ? "" : pct >= 45 ? "mid" : "low";
    html += '<div class="compare">' +
      '<div class="compare-head"><b>내 말 vs 네이티브</b><span class="score-pill ' + cls + '">' + pct + "%</span></div>" +
      '<p class="cmp-line">' + c.html + "</p>" +
      '<p class="cmp-feedback">' + feedbackFor(c.ratio, c.said) + "</p>" +
    "</div>";
  }

  html += '<div style="margin-top:12px;display:flex;gap:8px">' +
    '<button class="btn btn-ghost" id="echoBtn" style="flex:1">🔁 따라 말하기 3회</button>' +
    '<button class="btn btn-ghost" id="micAgain" style="flex:1">🎙 다시 말하기</button>' +
  "</div>";

  wrap.innerHTML = html;
  applyKoVisibility();

  $$("[data-play]", wrap).forEach(b => b.addEventListener("click", () => {
    speak(item.models[+b.dataset.play].en);
  }));
  $("#echoBtn").addEventListener("click", () => openEcho(item.models[0].en, item.models[0].ko));
  $("#micAgain").addEventListener("click", () => {
    const btn = $("#micBtn");
    btn.classList.add("rec");
    $("#micLabel").textContent = "듣고 있어요…";
    listen(text => {
      state.heard = text;
      renderMicResult();
      btn.classList.remove("rec");
      $("#micLabel").textContent = "한 번 더 말해보기";
      renderReveal();
    }, () => {
      btn.classList.remove("rec");
      if ($("#micLabel")) $("#micLabel").textContent = "한 번 더 말해보기";
    });
  });
}

function applyKoVisibility() {
  const ko = $("#crewKo");
  if (ko) ko.classList.toggle("hide", !settings.showKo);
  $$(".model-ko").forEach(el => el.classList.toggle("hide", !settings.showKo));
}

/* ───────────────────────── echo / shadowing ───────────────────────── */
function openEcho(en, ko) {
  state.echo = { en, ko };
  state.echoCount = 0;
  $("#echoText").textContent = en;
  $("#echoKo").textContent = ko;
  $("#echoStatus").textContent = "문장을 듣고, 그대로 따라 말해보세요.";
  paintEchoDots();
  $("#echoSheet").hidden = false;
  setTimeout(() => speak(en), 220);
}
function paintEchoDots() {
  $$("#echoDots i").forEach((d, i) => d.classList.toggle("on", i < state.echoCount));
}
$("#echoClose").addEventListener("click", () => { $("#echoSheet").hidden = true; stopListen(); });
$("#echoPlay").addEventListener("click", () => { if (state.echo) speak(state.echo.en); });
$("#echoMic").addEventListener("click", () => {
  if (!state.echo) return;
  const btn = $("#echoMic");
  btn.textContent = "듣고 있어요…";
  listen(text => {
    btn.textContent = "🎙 따라 말하기";
    const c = compare(state.echo.en, text);
    const ok = c.ratio >= 0.5;
    $("#echoStatus").textContent = ok
      ? (state.echoCount >= 2 ? "완료! 이제 입에 붙었어요." : "좋아요. 한 번 더!")
      : "조금 더 또렷하게 — 다시 들어보고 따라 해보세요.";
    if (ok) { state.echoCount = Math.min(3, state.echoCount + 1); paintEchoDots(); }
    if (state.echoCount >= 3) {
      $("#echoStatus").textContent = "3회 완료 🎉 이 문장은 이제 내 것.";
      setTimeout(() => { $("#echoSheet").hidden = true; }, 1400);
    } else {
      setTimeout(() => speak(state.echo.en), 500);
    }
  }, () => { btn.textContent = "🎙 따라 말하기"; });
});

/* ───────────────────────── saved ───────────────────────── */
function renderSaved() {
  const list = $("#savedList");
  const keys = bookmarks.filter(k => itemByKey(k));
  if (!keys.length) {
    list.innerHTML = '<div class="empty"><b>아직 찜한 문장이 없어요</b>연습하다가 ☆를 누르면 여기 모여요.</div>';
    return;
  }
  list.innerHTML = "";
  keys.forEach(k => {
    const it = itemByKey(k);
    const d = document.createElement("div");
    d.className = "saved-item";
    d.innerHTML =
      '<div class="si-body">' +
        '<p class="si-en">' + esc(it.models[0].en) + "</p>" +
        '<p class="si-ko">' + esc(it.models[0].ko) + "</p>" +
        '<p class="si-src">' + it.scenario.emoji + " " + esc(it.scenario.title) + "</p>" +
      "</div>" +
      '<button class="play-mini" aria-label="듣기">🔊</button>' +
      '<button class="play-mini" aria-label="찜 해제">★</button>';
    const btns = $$("button", d);
    btns[0].addEventListener("click", e => { e.stopPropagation(); speak(it.models[0].en); });
    btns[1].addEventListener("click", e => {
      e.stopPropagation();
      bookmarks = bookmarks.filter(x => x !== k);
      store.set("bookmarks", bookmarks);
      renderSaved(); renderHome();
      toast("찜을 뺐어요.");
    });
    d.addEventListener("click", () => startDeck([k], "saved"));
    list.appendChild(d);
  });
}

/* ───────────────────────── settings ───────────────────────── */
function renderSettings() {
  const sel = $("#voiceSelect");
  if (sel) sel.value = settings.voiceURI || "";
  setSwitch("#slowToggle", settings.slow);
  setSwitch("#autoToggle", settings.autoPlay);
  setSwitch("#koToggle", settings.showKo);
  setSwitch("#aiToggle", !!(settings.apiKey && settings.aiOn));
  const key = $("#apiKey");
  if (key) key.value = settings.apiKey || "";
}
function setSwitch(sel, on) {
  const el = $(sel);
  if (el) el.setAttribute("aria-checked", on ? "true" : "false");
}
function saveSettings() { store.set("settings", settings); }
function bindSwitch(sel, key, after) {
  $(sel).addEventListener("click", () => {
    settings[key] = !settings[key];
    setSwitch(sel, settings[key]);
    saveSettings();
    if (after) after();
  });
}

/* ───────────────────────── timer ───────────────────────── */
function paintTimer() {
  const t = state.timer;
  const m = Math.floor(t.left / 60), s = t.left % 60;
  const txt = m + ":" + String(s).padStart(2, "0");
  $("#timerText").textContent = txt;
  $("#ringFg").style.strokeDashoffset = (326.7 * (1 - t.left / t.total)).toFixed(1);
  $("#timerBtn").textContent = t.running ? "일시정지" : (t.left === t.total ? "시작" : "계속");
  const doneToday = store.get("minutesDone", "") === todayStr();
  $("#timerSub").textContent = doneToday && t.left === t.total ? "오늘 완료 ✓" : "오늘의 10분";
}
function tickTimer() {
  const t = state.timer;
  if (t.left <= 0) {
    clearInterval(t.id); t.running = false; t.id = null;
    $("#timerText").textContent = "0:00";
    store.set("minutesDone", todayStr());
    touchStreak();
    toast("10분 완료! 오늘 입은 좀 풀렸어요 🛳️", 3400);
    paintTimer();
    return;
  }
  t.left--;
  paintTimer();
}
function toggleTimer() {
  const t = state.timer;
  if (t.running) {
    clearInterval(t.id); t.id = null; t.running = false;
  } else {
    t.running = true;
    t.id = setInterval(tickTimer, 1000);
  }
  paintTimer();
}

/* ───────────────────────── AI free talk ───────────────────────── */
const AI_SYSTEM = [
  "You are a friendly English speaking partner for a Korean woman (37) travelling to Singapore in February with her husband and 5-year-old daughter for a Disney cruise.",
  "Her reading and vocabulary are strong (she once scored 900+ on TOEIC) but her speaking is rusty. She wants natural, modern spoken English, not textbook English.",
  "Keep every reply short: 1-2 sentences, then one question that keeps the conversation going.",
  "Stay in a realistic travel scene (airport, Grab, hotel, cruise terminal, dining, character greeting, shopping, pharmacy). Play the other person when that fits.",
  "Never correct her grammar unless she asks. If she makes a mistake, reply naturally using the correct form so she hears it.",
  "Do not use Korean. English only. Keep it warm, light and practical."
].join(" ");

const chatHistory = [];
function openAi() {
  if (!settings.apiKey) { toast("설정에서 OpenAI 키를 먼저 넣어 주세요."); showView("settings"); return; }
  if (!settings.aiOn) { toast("설정에서 AI 프리토킹을 켜 주세요."); showView("settings"); return; }
  $("#aiSheet").hidden = false;
  setTimeout(() => $("#chatInput").focus(), 200);
}
async function sendChat() {
  const input = $("#chatInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  addMsg("me", text);
  const thinking = addMsg("ai", "…");
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + settings.apiKey },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.8,
        max_tokens: 160,
        messages: [{ role: "system", content: AI_SYSTEM }].concat(chatHistory, [{ role: "user", content: text }])
      })
    });
    if (!res.ok) throw new Error(res.status === 401 ? "키가 맞지 않는 것 같아요." : "연결에 문제가 생겼어요 (" + res.status + ")");
    const data = await res.json();
    const reply = (data.choices && data.choices[0] && data.choices[0].message.content || "").trim();
    thinking.remove();
    addMsg("ai", reply || "(no reply)");
    chatHistory.push({ role: "user", content: text }, { role: "assistant", content: reply });
    speak(reply.replace(/["“”]/g, ""));
  } catch (e) {
    thinking.remove();
    addMsg("ai", "연결이 안 됐어요. 설정의 키를 확인해 주세요.");
    toast(e.message || "AI 연결 실패");
  }
}
function addMsg(kind, text) {
  const d = document.createElement("div");
  d.className = "msg " + kind;
  d.textContent = text;
  $("#chatLog").appendChild(d);
  $("#chatLog").scrollTop = $("#chatLog").scrollHeight;
  return d;
}

/* ───────────────────────── wiring ───────────────────────── */
$("#brandHome").addEventListener("click", () => showView("home"));
$$(".tab").forEach(t => t.addEventListener("click", () => showView(t.dataset.view)));
$("#practiceBack").addEventListener("click", () => { stopListen(); speechSynthesis && speechSynthesis.cancel(); showView(state.origin === "saved" ? "saved" : "home"); });

$("#practiceStar").addEventListener("click", () => {
  const k = state.deck[state.pos];
  if (!k) return;
  if (bookmarks.includes(k)) {
    bookmarks = bookmarks.filter(x => x !== k);
    toast("찜을 뺐어요.");
  } else {
    bookmarks.push(k);
    toast("찜했어요. 복습할 때 모아 볼 수 있어요.");
  }
  store.set("bookmarks", bookmarks);
  $("#practiceStar").textContent = bookmarks.includes(k) ? "★" : "☆";
});

$("#timerBtn").addEventListener("click", toggleTimer);
$("#timerReset").addEventListener("click", () => {
  const t = state.timer;
  clearInterval(t.id); t.id = null; t.running = false; t.left = t.total;
  paintTimer();
});

$("#quickRandom").addEventListener("click", () => {
  const pool = ALL_ITEMS.slice().sort(() => Math.random() - 0.5).slice(0, 5);
  startDeck(pool.map(i => i.key), "home");
});
$("#quickContinue").addEventListener("click", () => {
  const next = ALL_ITEMS.find(i => !done[i.key]);
  if (!next) { toast("40문장을 다 했어요. 랜덤으로 다시 돌려볼까요?"); const pool = ALL_ITEMS.slice().sort(() => Math.random() - 0.5).slice(0, 5); startDeck(pool.map(i => i.key), "home"); return; }
  const rest = ALL_ITEMS.slice(ALL_ITEMS.indexOf(next)).filter(i => !done[i.key]).slice(0, 5);
  startDeck(rest.map(i => i.key), "home");
});

$("#savedPractice").addEventListener("click", () => {
  if (!bookmarks.length) { toast("찜한 문장이 없어요."); return; }
  startDeck(bookmarks.slice(), "saved");
});
$("#savedClear").addEventListener("click", () => {
  if (!bookmarks.length) return;
  bookmarks = [];
  store.set("bookmarks", bookmarks);
  renderSaved(); renderHome();
  toast("찜 목록을 비웠어요.");
});

$("#voiceSelect").addEventListener("change", e => {
  settings.voiceURI = e.target.value;
  saveSettings();
  speak("Hi! This is how I sound.", { slow: false });
});
$("#apiKey").addEventListener("change", e => {
  settings.apiKey = e.target.value.trim();
  if (!settings.apiKey) settings.aiOn = false;
  saveSettings(); renderSettings(); updateAiCard();
  toast(settings.apiKey ? "키를 저장했어요 (이 기기에만)." : "키를 지웠어요.");
});
bindSwitch("#slowToggle", "slow");
bindSwitch("#autoToggle", "autoPlay");
bindSwitch("#koToggle", "showKo", applyKoVisibility);
bindSwitch("#aiToggle", "aiOn", () => { renderSettings(); updateAiCard(); });

$("#resetAll").addEventListener("click", () => {
  done = {}; bookmarks = [];
  store.set("done", done); store.set("bookmarks", bookmarks);
  store.set("streak", { last: "", count: 0 });
  store.set("minutesDone", "");
  renderHome(); renderSettings();
  toast("학습 기록을 지웠어요.");
});

$("#aiCard").addEventListener("click", openAi);
$("#aiClose").addEventListener("click", () => { $("#aiSheet").hidden = true; });
$("#chatSend").addEventListener("click", sendChat);
$("#chatInput").addEventListener("keydown", e => { if (e.key === "Enter") sendChat(); });

/* init */
renderHome();
paintTimer();
if (!store.get("seenIntro", false)) {
  store.set("seenIntro", true);
}
