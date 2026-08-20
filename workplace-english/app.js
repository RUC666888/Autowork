/* =========================================================================
 * 职场口语训练站 — 应用逻辑
 * 功能：视图路由 / TTS 听音 / 语音识别跟读 / 词汇翻卡 / 进度追踪(localStorage)
 * ========================================================================= */

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
const app = $("#app");

/* ---------- 进度存储 ---------- */
const STORE_KEY = "erp-english-progress-v1";
const store = {
  data: { phrases: {}, vocabSeen: {}, drillDone: 0, drillIndex: 0, scenVisited: {}, modVisited: {}, listeningDone: 0, listenIndex: 0, speakCount: 0, writingViewed: {} },
  load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) this.data = Object.assign(this.data, JSON.parse(raw));
    } catch (e) {}
  },
  save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(this.data)); } catch (e) {}
  },
  markPhrase(sid, idx) { this.data.phrases[sid + "::" + idx] = true; this.save(); },
  isPhrase(sid, idx) { return !!this.data.phrases[sid + "::" + idx]; },
  markVocab(i) { this.data.vocabSeen[i] = true; this.save(); },
  visitScenario(sid) { this.data.scenVisited[sid] = true; this.save(); },
  visitModule(mid) { this.data.modVisited[mid] = true; this.save(); },
  phraseCount() { return Object.keys(this.data.phrases).length; },
  vocabCount() { return Object.keys(this.data.vocabSeen).length; },
  scenCount() { return Object.keys(this.data.scenVisited).length; },
  modCount() { return Object.keys(this.data.modVisited).length; },
};
store.load();

/* ---------- 语音合成 TTS ---------- */
function speak(text, rate = 0.9, voiceURI = null) {
  if (!("speechSynthesis" in window)) {
    alert("当前浏览器不支持语音播放，请使用 Chrome / Edge。");
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  if (voiceURI && window.__voices) {
    const v = window.__voices.find((x) => x.voiceURI === voiceURI);
    if (v) u.voice = v;
  }
  window.speechSynthesis.speak(u);
}

/* ---------- 语音识别 ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognizer = null;
if (SR) {
  recognizer = new SR();
  recognizer.lang = "en-US";
  recognizer.interimResults = false;
  recognizer.continuous = false;
}

function normalize(s) {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ").trim();
}
function scoreSimilarity(a, b) {
  const A = normalize(a).split(" "), B = normalize(b).split(" ");
  const setB = new Set(B);
  let hit = 0;
  A.forEach((w) => { if (setB.has(w)) hit++; });
  return B.length ? Math.round((hit / B.length) * 100) : 0;
}

/* ---------- 视图路由 ---------- */
const views = {
  home: renderHome,
  scenarios: renderScenarioList,
  modules: renderModules,
  listening: renderListening,
  speaking: renderSpeaking,
  writing: renderWriting,
  vocab: renderVocab,
  drill: renderDrill,
  progress: renderProgress,
};

function go(view, arg) {
  $$(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  app.innerHTML = "";
  views[view](arg);
  window.scrollTo({ top: 0 });
}

$("#nav").addEventListener("click", (e) => {
  const btn = e.target.closest(".nav-btn");
  if (btn) go(btn.dataset.view);
});

/* ---------- 首页：诊断 + 路径 ---------- */
function renderHome() {
  const p = LEARNER_PROFILE;
  const totalPhrases = SCENARIOS.reduce((n, s) => n + s.phrases.length, 0);

  const el = document.createElement("div");
  el.innerHTML = `
    <div class="hero">
      <h1>你的口语练习楼，已经从地基开始盖了 👷</h1>
      <p>基于你的水平（六级 ${p.cet6} / 考研英一 ${p.kaoyan}）定制：阅读强、听说写弱，主攻 IT 项目管理、ERP 实施、日常办公与海外项目三条场景线，外加 ERP 各模块术语词典。</p>
      <div class="profile-box">
        <div class="pitem"><b>${p.cet6}</b><span>六级（基础刚过线）</span></div>
        <div class="pitem"><b>${p.kaoyan}</b><span>考研英一（阅读/语法强）</span></div>
        <div class="pitem"><b>${SCENARIOS.length}</b><span>真实场景</span></div>
        <div class="pitem"><b>${ERP_MODULES.length}</b><span>ERP 模块词典</span></div>
        <div class="pitem"><b>${totalPhrases}</b><span>核心句型</span></div>
        <div class="pitem"><b>${VOCAB.length}</b><span>职场术语卡</span></div>
      </div>
    </div>

    <div class="card" style="margin-bottom:20px">
      <div class="section-title">🩺 诊断：你的能力画像</div>
      <div class="muted">优势先稳住，短板重点补。下面是给你排的优先级：</div>
      <div style="margin-top:12px"><b>已具备（别丢）</b>
        <div class="chips">
          ${p.strengths.map((s) => `<span class="chip good">${s}</span>`).join("")}
        </div>
      </div>
      <div style="margin-top:12px"><b>待提升（主攻）</b>
        <div class="chips">
          ${p.gaps.map((s) => `<span class="chip warn">${s}</span>`).join("")}
        </div>
      </div>
      <div style="margin-top:14px" class="muted">
        💡 你的痛点不是"不懂英语"，而是"张不开嘴"。所以这座楼的设计是：
        <b>先听准 → 再背熟骨架句 → 放进对话 → 模拟实战</b>，一层层往上盖。
      </div>
    </div>

    <div class="card">
      <div class="section-title">🏗️ 四层学习路径（盖楼骨架）</div>
      <div class="roadmap">
        ${ROADMAP.map((r) => `
          <div class="rstep">
            <div class="lvl">${r.level}</div>
            <div>
              <h3>${r.title}</h3>
              <div class="wk">${r.weeks} · 重点：${r.focus}</div>
              <ul>${r.tasks.map((t) => `<li>${t}</li>`).join("")}</ul>
            </div>
          </div>`).join("")}
      </div>
      <div style="margin-top:18px; display:flex; gap:12px; flex-wrap:wrap">
        <button class="big-btn" onclick="go('scenarios')">▶ 从场景库开始背句型</button>
        <button class="big-btn ghost" onclick="go('drill')">🎤 先做跟读训练</button>
      </div>
    </div>
  `;
  app.appendChild(el);
}

/* ---------- 场景列表 / 详情 ---------- */
const TRACKS = [
  { key: "erp", label: "💼 IT 项目管理 / ERP 实施", desc: "围绕 ERP 实施全生命周期：启动、需求、进度、风险、UAT、切换、数据、邮件、协调、演示" },
  { key: "office", label: "🗂️ 日常办公 / 通用职场", desc: "覆盖每天都会遇到的办公沟通：约时间、闲聊、求助、请假、1-on-1、反馈、远程会议、接待、道歉、表达观点、优先级" },
  { key: "overseas", label: "🌐 海外项目 / 外企环境", desc: "满足跨国团队与海外 ERP 项目所需：全球启动会、跨时区、英文邮件、跨文化、汇报演示、出差接待、海外 1-on-1、电话会议、英文文档、商务谈判" },
];

function renderScenarioList(sid) {
  if (sid) return renderScenarioList_detail(sid);
  const el = document.createElement("div");
  let html = `
    <div class="section-title">🗂️ 口语场景库（${SCENARIOS.length} 个真实场景 · 两条主线）</div>
    <div class="muted" style="margin-bottom:18px">点开任意一个，里面有核心句型 + 实景对话 + 替换练习。每句都能听、能标记"已掌握"。建议两条线交叉练，避免只会项目词不会日常聊。</div>
  `;
  TRACKS.forEach((t) => {
    const items = SCENARIOS.filter((s) => s.track === t.key);
    html += `
      <div class="track-head">${t.label}</div>
      <div class="muted" style="margin:2px 0 12px">${t.desc}</div>
      <div class="grid scen-grid">
        ${items.map((s) => `
          <button class="card scen-card" data-id="${s.id}">
            <div class="scen-icon">${s.icon}</div>
            <h3>${s.title}</h3>
            <span class="tag">${s.tag}</span>
            <div class="muted" style="margin-top:8px; font-size:13px">${s.phrases.length} 句型 · 1 对话</div>
          </button>`).join("")}
      </div>
    `;
  });
  el.innerHTML = html;
  $$(".scen-card", el).forEach((b) =>
    b.addEventListener("click", () => { store.visitScenario(b.dataset.id); go("scenarios", b.dataset.id); })
  );
  app.appendChild(el);
}

/* ---------- 场景详情 ---------- */
function renderScenarioList_detail(sid) {
  const s = SCENARIOS.find((x) => x.id === sid);
  if (!s) return renderScenarioList();
  const el = document.createElement("div");
  el.innerHTML = `
    <button class="back-btn" onclick="go('scenarios')">← 返回场景列表</button>
    <div class="card" style="margin-bottom:16px">
      <div style="font-size:30px">${s.icon}</div>
      <div class="section-title" style="margin:6px 0">${s.title}</div>
      <div class="muted">${s.situation}</div>
    </div>

    <div class="section-title">🔑 核心句型（点 🔊 听，点 ✓ 标记掌握）</div>
    <div id="phraseList">
      ${s.phrases.map((ph, i) => `
        <div class="phrase">
          <div class="en">${ph.en}</div>
          <div class="zh">${ph.zh}</div>
          <div class="tip">💡 ${ph.tip}</div>
          <div class="phrase-actions">
            <button class="mini-btn" onclick="speak('${ph.en.replace(/'/g, "\\'")}')">🔊 听</button>
            <button class="mini-btn ${store.isPhrase(s.id, i) ? "done" : ""}" data-sid="${s.id}" data-idx="${i}">
              ${store.isPhrase(s.id, i) ? "✓ 已掌握" : "✓ 标记掌握"}
            </button>
          </div>
        </div>`).join("")}
    </div>

    <div class="section-title" style="margin-top:20px">💬 实景对话</div>
    <div class="dialogue">
      ${s.dialogue.map((d) => `
        <div class="dline">
          <div class="who">${d.speaker}</div>
          <div>
            <div class="en">${d.en} <button class="mini-btn" onclick="speak('${d.en.replace(/'/g, "\\'")}')">🔊</button></div>
            <div class="zh">${d.zh}</div>
          </div>
        </div>`).join("")}
    </div>

    <div class="drill-box">
      <div class="section-title" style="margin:0 0 4px">🔁 替换练习</div>
      <div class="muted">把下面模板里的空，用不同词替换着说，直到不卡壳：</div>
      <code>${s.drill.template}</code>
      <div class="word-row">
        ${s.drill.blanks.map((w) => `<button class="word-btn" onclick="speak('${w.replace(/'/g, "\\'")}')">${w} 🔊</button>`).join("")}
      </div>
    </div>
  `;
  $$("#phraseList .mini-btn[data-idx]", el).forEach((b) =>
    b.addEventListener("click", () => {
      const sid = b.dataset.sid, idx = +b.dataset.idx;
      if (!store.isPhrase(sid, idx)) {
        store.markPhrase(sid, idx);
        b.classList.add("done");
        b.textContent = "✓ 已掌握";
      }
    })
  );
  app.appendChild(el);
}

/* ---------- ERP 模块词典 ---------- */
function renderModules(mid) {
  if (mid) return renderModules_detail(mid);
  const el = document.createElement("div");
  el.innerHTML = `
    <div class="section-title">🗄️ ERP 各模块英语词典（${ERP_MODULES.length} 个核心模块）</div>
    <div class="muted" style="margin-bottom:16px">实施 ERP 绕不开这些模块名与术语。点开任意模块，里面是该模块的<b>英文全称 + 中文名 + 核心术语（可听发音）+ 实施常用句</b>。建议结合「口语场景库」一起刷，术语才落得到嘴上。</div>
    <div class="grid mod-grid">
      ${ERP_MODULES.map((m) => `
        <button class="card mod-card" data-id="${m.id}">
          <div class="mod-abbr">${m.abbr}</div>
          <div class="mod-icon">${m.icon}</div>
          <h3>${m.full}</h3>
          <div class="zh-sub">${m.zh}</div>
          <span class="tag">${m.terms.length} 术语 · ${m.phrases.length} 句</span>
        </button>`).join("")}
    </div>
  `;
  $$(".mod-card", el).forEach((b) =>
    b.addEventListener("click", () => { store.visitModule(b.dataset.id); go("modules", b.dataset.id); })
  );
  app.appendChild(el);
}

function renderModules_detail(mid) {
  const m = ERP_MODULES.find((x) => x.id === mid);
  if (!m) return renderModules();
  const el = document.createElement("div");
  el.innerHTML = `
    <button class="back-btn" onclick="go('modules')">← 返回模块列表</button>
    <div class="card" style="margin-bottom:16px">
      <div style="display:flex; align-items:center; gap:14px">
        <div class="mod-abbr big">${m.abbr}</div>
        <div>
          <div class="section-title" style="margin:0">${m.full} · ${m.zh}</div>
          <div class="muted" style="margin-top:4px">${m.intro}</div>
        </div>
      </div>
    </div>

    <div class="section-title">📘 核心术语（点 🔊 听英文，点 ✓ 标记掌握）</div>
    <div class="term-list">
      ${m.terms.map((t, i) => `
        <div class="term-row">
          <div class="term-l">
            <div class="term-name">${t.term} <span class="ipa">${t.ipa}</span></div>
            <div class="term-zh">${t.zh}</div>
            <div class="term-ex">${t.example}</div>
          </div>
          <div class="term-r">
            <button class="mini-btn" onclick="speak('${t.term.replace(/'/g, "\\'")}')">🔊</button>
            <button class="mini-btn ${store.data.modVisited[m.id + "::" + i] ? "done" : ""}" data-mid="${m.id}" data-i="${i}">
              ${store.data.modVisited[m.id + "::" + i] ? "✓" : "✓ 记"}
            </button>
          </div>
        </div>`).join("")}
    </div>

    <div class="section-title" style="margin-top:22px">💬 实施常用句</div>
    <div id="modPhraseList">
      ${m.phrases.map((ph) => `
        <div class="phrase">
          <div class="en">${ph.en} <button class="mini-btn" onclick="speak('${ph.en.replace(/'/g, "\\'")}')">🔊</button></div>
          <div class="zh">${ph.zh}</div>
        </div>`).join("")}
    </div>
  `;
  $$(".term-row .mini-btn[data-i]", el).forEach((b) =>
    b.addEventListener("click", () => {
      const key = b.dataset.mid + "::" + b.dataset.i;
      if (!store.data.modVisited[key]) {
        store.data.modVisited[key] = true;
        store.save();
        b.classList.add("done");
        b.textContent = "✓";
      }
    })
  );
  app.appendChild(el);
}

/* ---------- 词汇卡 ---------- */
function renderVocab(cat) {
  const cats = ["全部", ...Array.from(new Set(VOCAB.map((v) => v.cat)))];
  const list = cat && cat !== "全部" ? VOCAB.map((v, i) => ({ v, i })).filter((x) => x.v.cat === cat) : VOCAB.map((v, i) => ({ v, i }));
  const el = document.createElement("div");
  el.innerHTML = `
    <div class="section-title">🃏 职场术语翻卡（${VOCAB.length} 张）</div>
    <div class="muted" style="margin-bottom:12px">点卡片翻面看中文与例句，点 🔊 听发音。翻过的卡会自动计入进度。</div>
    <div class="filter-row">
      ${cats.map((c) => `<button class="filter-btn ${c === (cat || "全部") ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}
    </div>
    <div class="grid vocab-grid">
      ${list.map(({ v, i }) => `
        <div class="flip-card" data-i="${i}">
          <div class="flip-inner">
            <div class="flip-face flip-front">
              <div class="term">${v.term}</div>
              <div class="ipa">${v.ipa}</div>
              <div class="cat"><span class="tag">${v.cat}</span></div>
              <div class="flip-hint">点击翻面</div>
              <button class="mini-btn listen-vocab" data-term="${v.term}" style="position:absolute; top:12px; right:12px;">🔊</button>
            </div>
            <div class="flip-face flip-back">
              <div class="zh">${v.zh}</div>
              <div class="ex">${v.example}</div>
              <div class="flip-hint">点击翻回</div>
            </div>
          </div>
        </div>`).join("")}
    </div>
  `;
  $$(".filter-btn", el).forEach((b) =>
    b.addEventListener("click", () => renderVocab(b.dataset.cat))
  );
  $$(".flip-card", el).forEach((c) => {
    const i = +c.dataset.i;
    c.addEventListener("click", () => {
      c.classList.toggle("flipped");
      store.markVocab(i);
    });
  });
  $$(".listen-vocab", el).forEach((b) => {
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      speak(b.dataset.term);
    });
  });
  app.appendChild(el);
}

/* ---------- 听说训练 ---------- */
let drillIdx = store.data.drillIndex || 0;
function renderDrill() {
  if (drillIdx >= DRILLS.length) drillIdx = 0;
  const d = DRILLS[drillIdx];
  const support = !!recognizer;
  const el = document.createElement("div");
  el.innerHTML = `
    <div class="section-title">🎤 听说训练（跟读 + 语音识别）</div>
    <div class="muted">听一句 → 跟读一句 → 系统比对你的发音与原文重合度。由短到长，循序渐进。</div>
    <div class="counter">进度：${drillIdx + 1} / ${DRILLS.length} ${store.data.drillDone ? "· 累计完成 " + store.data.drillDone + " 次" : ""}</div>

    <div class="card drill-main">
      <div class="drill-en">${d.en}</div>
      <div class="drill-zh">${d.zh}</div>
      <div class="drill-controls">
        <button class="big-btn ghost" id="listenBtn">🔊 听示范</button>
        <button class="big-btn rec" id="recBtn" ${support ? "" : "disabled"}>
          ${support ? "🎙️ 开始跟读" : "浏览器不支持"}
        </button>
        <button class="big-btn" id="nextBtn">下一句 →</button>
      </div>
      <div class="result-box" id="result">${support ? "点「听示范」先熟悉，再点「开始跟读」对着麦克风说一遍。" : "⚠️ 当前浏览器不支持语音识别，请改用 Chrome / Edge，仍可点「听示范」练听力。"}</div>
    </div>
  `;
  app.appendChild(el);

  const result = $("#result", el);
  $("#listenBtn", el).addEventListener("click", () => speak(d.en));

  $("#nextBtn", el).addEventListener("click", () => {
    drillIdx = (drillIdx + 1) % DRILLS.length;
    store.data.drillIndex = drillIdx;
    store.save();
    renderDrill();
  });

  if (support) {
    const recBtn = $("#recBtn", el);
    recBtn.addEventListener("click", () => {
      result.innerHTML = "🎙️ 请说……（说完自动停止）";
      recBtn.disabled = true;
      try {
        recognizer.start();
      } catch (e) {}
      recognizer.onresult = (ev) => {
        const said = ev.results[0][0].transcript;
        const score = scoreSimilarity(said, d.en);
        const pct = score;
        let msg;
        if (pct >= 80) msg = `<span class="match">🎉 很棒，重合度 ${pct}%，几乎完美！</span>`;
        else if (pct >= 50) msg = `<span class="match">👍 不错，重合度 ${pct}%，再跟读一遍会更顺。</span>`;
        else msg = `<span class="match">💪 重合度 ${pct}%，别急，先听示范再跟读。</span>`;
        result.innerHTML = `你说：<span class="you">${said}</span><br>${msg}`;
        store.data.drillDone = (store.data.drillDone || 0) + 1;
        store.save();
        recBtn.disabled = false;
      };
      recognizer.onerror = (ev) => {
        result.innerHTML = "⚠️ 识别出错：" + ev.error + "（请检查麦克风权限，或用 Chrome/Edge）。";
        recBtn.disabled = false;
      };
      recognizer.onend = () => { recBtn.disabled = false; };
    });
  }
}

/* ---------- 进度 ---------- */
function renderProgress() {
  const pc = store.phraseCount();
  const totalPhrases = SCENARIOS.reduce((n, s) => n + s.phrases.length, 0);
  const vc = store.vocabCount();
  const sc = store.scenCount();
  const mc = store.modCount();
  const modTermTotal = ERP_MODULES.reduce((n, m) => n + m.terms.length, 0);
  const ld = store.data.listeningDone || 0;
  const sp = store.data.speakCount || 0;
  const wv = Object.keys(store.data.writingViewed || {}).length;
  const pPct = Math.round((pc / totalPhrases) * 100);
  const vPct = Math.round((vc / VOCAB.length) * 100);
  const mPct = Math.round((mc / modTermTotal) * 100);

  const el = document.createElement("div");
  el.innerHTML = `
    <div class="section-title">📈 我的进度</div>
    <div class="stat-row">
      <div class="stat"><b>${pc}</b><span>已掌握句型 / 共 ${totalPhrases}</span></div>
      <div class="stat"><b>${vc}</b><span>翻过词汇卡 / 共 ${VOCAB.length}</span></div>
      <div class="stat"><b>${mc}</b><span>已标记模块术语 / 共 ${modTermTotal}</span></div>
      <div class="stat"><b>${sc}</b><span>学习过的场景 / 共 ${SCENARIOS.length}</span></div>
      <div class="stat"><b>${store.data.drillDone || 0}</b><span>跟读练习次数</span></div>
    </div>

    <div class="stat-row" style="margin-top:12px">
      <div class="stat"><b>${ld}</b><span>L4 听力段落（共 ${LISTENING.length}）</span></div>
      <div class="stat"><b>${sp}</b><span>L5 自由开口次数</span></div>
      <div class="stat"><b>${wv}</b><span>L6 写作模板已看 / 共 ${WRITING_TEMPLATES.length}</span></div>
    </div>

    <div class="card" style="margin-top:18px">
      <div class="section-title" style="margin:0 0 6px">句型掌握度</div>
      <div class="bar"><i style="width:${pPct}%"></i></div>
      <div class="muted" style="margin-top:6px">${pPct}%</div>
      <div class="section-title" style="margin:18px 0 6px">词汇卡覆盖度</div>
      <div class="bar"><i style="width:${vPct}%"></i></div>
      <div class="muted" style="margin-top:6px">${vPct}%</div>
      <div class="section-title" style="margin:18px 0 6px">ERP 模块术语覆盖度</div>
      <div class="bar"><i style="width:${mPct}%"></i></div>
      <div class="muted" style="margin-top:6px">${mPct}%</div>
    </div>

    <div class="card" style="margin-top:18px">
      <div class="section-title" style="margin:0 0 8px">已学 ERP 模块</div>
      ${ERP_MODULES.filter((m) => store.data.modVisited[m.id]).length
        ? `<div class="progress-list">${ERP_MODULES.filter((m) => store.data.modVisited[m.id])
            .map((m) => `<div class="pl-item"><span class="dot"></span>${m.icon} ${m.abbr} · ${m.zh}</div>`).join("")}</div>`
        : `<div class="empty">还没有学习记录，去 ERP 模块词典逛逛吧～</div>`}
    </div>

    <div class="card" style="margin-top:18px">
      <div class="section-title" style="margin:0 0 8px">已学习场景</div>
      ${SCENARIOS.filter((s) => store.data.scenVisited[s.id]).length
        ? `<div class="progress-list">${SCENARIOS.filter((s) => store.data.scenVisited[s.id])
            .map((s) => `<div class="pl-item"><span class="dot"></span>${s.icon} ${s.title}</div>`).join("")}</div>`
        : `<div class="empty">还没有学习记录，去场景库逛逛吧～</div>`}
    </div>

    <div style="margin-top:18px; text-align:center">
      <button class="big-btn ghost" onclick="resetProgress()">清空进度</button>
    </div>
  `;
  app.appendChild(el);
}
function resetProgress() {
  if (confirm("确定清空所有学习进度吗？此操作不可恢复。")) {
    localStorage.removeItem(STORE_KEY);
    store.data = { phrases: {}, vocabSeen: {}, drillDone: 0, drillIndex: 0, scenVisited: {}, modVisited: {}, listeningDone: 0, listenIndex: 0, speakCount: 0, writingViewed: {} };
    go("progress");
  }
}

/* =========================================================================
 * L4 听力沉浸 — 真实语速 + 听写填空 + 听力理解
 * ========================================================================= */
let listenIdx = store.data.listenIndex || 0;
let listenRate = 1.0;
let listenVoice = "";
window.__voices = [];
(function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  const sync = () => { try { window.__voices = (window.speechSynthesis.getVoices() || []).filter((v) => /^en/i.test(v.lang)); } catch (e) {} };
  sync();
  window.speechSynthesis.onvoiceschanged = sync;
})();

function buildCloze(text, gaps) {
  const tokens = text.split(/(\s+)/);
  const used = {};
  return tokens.map((tok) => {
    const clean = tok.replace(/[^A-Za-z]/g, "").toLowerCase();
    if (clean && !used[clean]) {
      const g = gaps.find((x) => x.word.toLowerCase() === clean);
      if (g) { used[clean] = true; return `<input class="cloze-input" data-ans="${g.word.toLowerCase()}" size="7" placeholder="?">`; }
    }
    return tok;
  }).join("");
}

function renderListening() {
  if (listenIdx >= LISTENING.length) listenIdx = 0;
  const it = LISTENING[listenIdx];
  const voiceOpts = ['<option value="">默认语音</option>']
    .concat(window.__voices.map((v) => `<option value="${v.voiceURI}">${v.name} (${v.lang})</option>`))
    .join("");
  const el = document.createElement("div");
  el.innerHTML = `
    <div class="section-title">🎧 L4 听力沉浸（真实语速 + 听写填空 + 理解）</div>
    <div class="muted" style="margin-bottom:14px">听段落 → 做听写填空 → 答理解题。语速分 慢/正常/快 模拟真人开会；口音可切换（需浏览器装了对应语音）。每天 10 分钟，专练耳朵。<b>已完成 ${store.data.listeningDone || 0} 段。</b></div>
    <div class="counter">第 ${listenIdx + 1} / ${LISTENING.length} 段</div>

    <div class="card" style="margin-bottom:16px">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap">
        <div><b>${it.title}</b> <span class="tag">${it.level}</span> <span class="tag">${it.accent} 口音</span></div>
        <select class="mini-btn" id="voiceSel">${voiceOpts}</select>
      </div>
      <div class="muted" style="margin:6px 0 10px">${it.accentNote}</div>
      <div class="rate-row">
        <span class="muted">语速：</span>
        <button class="mini-btn rate-btn ${listenRate === 0.8 ? "active" : ""}" data-r="0.8">慢</button>
        <button class="mini-btn rate-btn ${listenRate === 1.0 ? "active" : ""}" data-r="1.0">正常</button>
        <button class="mini-btn rate-btn ${listenRate === 1.15 ? "active" : ""}" data-r="1.15">快</button>
        <button class="big-btn ghost" id="playBtn" style="margin-left:auto">🔊 听示范</button>
      </div>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="section-title">📝 听写填空（听完后填词，可点显示原文自查）</div>
      <div class="cloze">${buildCloze(it.text, it.gaps)}</div>
      <div class="word-row" style="margin-top:10px">${it.gaps.map((g) => `<span class="tag">${g.hint}</span>`).join("")}</div>
      <div class="drill-controls" style="margin-top:12px">
        <button class="big-btn" id="scoreCloze">✔ 评分</button>
        <button class="big-btn ghost" id="revealCloze">显示原文</button>
        <button class="big-btn ghost" id="hideCloze">隐藏</button>
      </div>
      <div class="result-box" id="clozeResult"></div>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="section-title">❓ 听力理解</div>
      ${it.questions.map((q, qi) => `
        <div class="qblock">
          <div class="q">${qi + 1}. ${q.q}</div>
          <div class="opts">${q.options.map((o, oi) => `<button class="opt-btn" data-q="${qi}" data-o="${oi}">${o}</button>`).join("")}</div>
        </div>`).join("")}
      <div class="result-box" id="quizResult"></div>
    </div>

    <div style="text-align:center"><button class="big-btn" id="nextListen">下一段 →</button></div>
  `;
  app.appendChild(el);

  const voiceSel = $("#voiceSel", el);
  if (listenVoice) voiceSel.value = listenVoice;
  voiceSel.addEventListener("change", () => { listenVoice = voiceSel.value; });
  $$(".rate-btn", el).forEach((b) => b.addEventListener("click", () => {
    listenRate = parseFloat(b.dataset.r);
    $$(".rate-btn", el).forEach((x) => x.classList.toggle("active", x === b));
  }));
  $("#playBtn", el).addEventListener("click", () => speak(it.text, listenRate, listenVoice));

  $("#scoreCloze", el).addEventListener("click", () => {
    const inputs = $$(".cloze-input", el);
    let correct = 0;
    inputs.forEach((inp) => {
      const ans = inp.dataset.ans;
      const val = normalize(inp.value);
      const ok = val && (val === ans || (val.length >= Math.ceil(ans.length * 0.7) && (val.includes(ans) || ans.includes(val))));
      inp.classList.toggle("correct", !!ok);
      inp.classList.toggle("wrong", !ok);
      if (ok) correct++;
    });
    const pct = inputs.length ? Math.round((correct / inputs.length) * 100) : 0;
    $("#clozeResult", el).innerHTML = `听写正确率 <b>${pct}%</b>（${correct}/${inputs.length}）。错的点「显示原文」对照，再听一遍。`;
  });
  $("#revealCloze", el).addEventListener("click", () => $$(".cloze-input", el).forEach((inp) => { inp.value = inp.dataset.ans; }));
  $("#hideCloze", el).addEventListener("click", () => $$(".cloze-input", el).forEach((inp) => { inp.value = ""; }));

  const answers = it.questions.map(() => -1);
  $$(".opt-btn", el).forEach((b) => b.addEventListener("click", () => {
    const qi = +b.dataset.q, oi = +b.dataset.o;
    answers[qi] = oi;
    $$(`.opt-btn[data-q="${qi}"]`, el).forEach((x) => x.classList.remove("chosen", "right", "wrong"));
    b.classList.add("chosen");
    const correctIdx = it.questions[qi].answer;
    if (oi === correctIdx) b.classList.add("right");
    else { b.classList.add("wrong"); $$(`.opt-btn[data-q="${qi}"][data-o="${correctIdx}"]`, el).forEach((x) => x.classList.add("right")); }
    if (answers.every((a) => a >= 0)) {
      const right = answers.filter((a, i) => a === it.questions[i].answer).length;
      $("#quizResult", el).innerHTML = `理解正确率 <b>${Math.round((right / it.questions.length) * 100)}%</b>（${right}/${it.questions.length}）。`;
      store.data.listeningDone = (store.data.listeningDone || 0) + 1; store.save();
    }
  }));

  $("#nextListen", el).addEventListener("click", () => {
    listenIdx = (listenIdx + 1) % LISTENING.length;
    store.data.listenIndex = listenIdx; store.save();
    renderListening();
  });
}

/* =========================================================================
 * L5 自由输出 — 即兴表达 + 角色扮演
 * ========================================================================= */
let speakTab = "imp";
let impTopic = null;
let rpTopic = null;
let rpTurn = 0;
let rpLog = [];
let rpShowSuggest = false;
let rpLastSaid = "";

function kwHits(transcript, kws) {
  const t = normalize(transcript).split(" ").filter(Boolean);
  return kws.filter((k) => t.includes(k));
}

function renderSpeaking() {
  const el = document.createElement("div");
  el.innerHTML = `
    <div class="section-title">🎭 L5 自由输出（脱稿张嘴）</div>
    <div class="muted" style="margin-bottom:12px">从「会读」跨到「能脱口」：即兴话题逼自己说，角色扮演和系统对练。<b>已累计开口 ${store.data.speakCount || 0} 次。</b></div>
    <div class="tabs">
      <button class="tab-btn ${speakTab === "imp" ? "active" : ""}" data-t="imp">🎤 即兴表达</button>
      <button class="tab-btn ${speakTab === "rp" ? "active" : ""}" data-t="rp">🎬 角色扮演</button>
    </div>
  `;
  el.appendChild(speakTab === "imp" ? renderImpromptu() : renderRoleplay());
  app.appendChild(el);
  $$(".tab-btn", el).forEach((b) => b.addEventListener("click", () => {
    speakTab = b.dataset.t; impTopic = null; rpTopic = null; rpTurn = 0; rpLog = []; rpShowSuggest = false; renderSpeaking();
  }));
}

function renderImpromptu() {
  const wrap = document.createElement("div");
  if (!impTopic) {
    wrap.innerHTML = `<div class="grid scen-grid" style="margin-top:14px">
      ${IMPROMPTU.map((t) => `<button class="card scen-card" data-id="${t.id}"><div class="scen-icon">🎯</div><h3>${t.topic}</h3><div class="muted" style="margin-top:8px;font-size:13px">点开开始即兴说 1 分钟</div></button>`).join("")}
    </div>`;
    $$(".scen-card", wrap).forEach((b) => b.addEventListener("click", () => { impTopic = b.dataset.id; renderSpeaking(); }));
    return wrap;
  }
  const t = IMPROMPTU.find((x) => x.id === impTopic);
  const support = !!recognizer;
  wrap.innerHTML = `
    <button class="back-btn" id="impTopBack">← 返回话题列表</button>
    <div class="card" style="margin-bottom:14px">
      <div class="section-title">🎯 ${t.topic}</div>
      <div class="muted">${t.prompt}</div>
      <div class="tipbox">💡 ${t.tip}</div>
      <div class="drill-controls" style="margin-top:12px">
        <button class="big-btn rec" id="impRec" ${support ? "" : "disabled"}>🎙️ 开始说（1 分钟）</button>
        <button class="big-btn ghost" id="impBack">换话题</button>
      </div>
      <div class="result-box" id="impRes">${support ? "点「开始说」后对着麦克风讲 1 分钟，系统会回收你的关键词并给反馈。" : "⚠️ 当前浏览器不支持语音识别，请改用 Chrome / Edge 练习。"}</div>
    </div>
  `;
  const back = () => { impTopic = null; renderSpeaking(); };
  $("#impTopBack", wrap).addEventListener("click", back);
  $("#impBack", wrap).addEventListener("click", back);
  if (support) {
    const recBtn = $("#impRec", wrap);
    recBtn.addEventListener("click", () => {
      $("#impRes", wrap).innerHTML = "🎙️ 请说……（说完自动停止）";
      recBtn.disabled = true;
      try { recognizer.start(); } catch (e) {}
      recognizer.onresult = (ev) => {
        const said = ev.results[0][0].transcript;
        const hits = kwHits(said, t.keywords);
        const words = normalize(said).split(" ").filter(Boolean).length;
        let fb = `你说（${words} 词）：<span class="you">${said}</span><br>命中关键词 <b>${hits.length}/${t.keywords.length}</b>：${hits.length ? hits.join(", ") : "暂无，试着用 risk / impact / plan 这类词"}`;
        fb += words < 40 ? "<br>💡 内容偏短，每个点多说一两句（why + example）。" : "<br>👍 长度不错，下次挑战不加提示也能说满 1 分钟。";
        $("#impRes", wrap).innerHTML = fb;
        store.data.speakCount = (store.data.speakCount || 0) + 1; store.save();
        recBtn.disabled = false;
      };
      recognizer.onerror = (e) => { $("#impRes", wrap).innerHTML = "⚠️ 识别出错：" + e.error; recBtn.disabled = false; };
      recognizer.onend = () => { recBtn.disabled = false; };
    });
  }
  return wrap;
}

function renderRoleplay() {
  const wrap = document.createElement("div");
  if (!rpTopic) {
    wrap.innerHTML = `<div class="grid scen-grid" style="margin-top:14px">
      ${ROLEPLAY.map((r) => `<button class="card scen-card" data-id="${r.id}"><div class="scen-icon">🎬</div><h3>${r.title}</h3><div class="muted" style="margin-top:6px;font-size:13px">你：${r.you} · 对方：${r.partner}</div><div class="muted" style="margin-top:4px;font-size:13px">${r.turns.length} 回合</div></button>`).join("")}
    </div>`;
    $$(".scen-card", wrap).forEach((b) => b.addEventListener("click", () => {
      const r = ROLEPLAY.find((x) => x.id === b.dataset.id);
      rpTopic = b.dataset.id; rpTurn = 0; rpLog = [{ who: "partner", txt: r.turns[0].partner }]; rpShowSuggest = false; renderSpeaking();
    }));
    return wrap;
  }
  const r = ROLEPLAY.find((x) => x.id === rpTopic);
  const support = !!recognizer;
  const turn = r.turns[rpTurn];
  const isLast = rpTurn >= r.turns.length - 1;
  const logHtml = rpLog.map((e) => `<div class="rlog ${e.who === "you" ? "me" : ""}"><span class="rl-who">${e.who === "you" ? "你" : r.partner}</span><div class="rl-txt">${e.txt}</div></div>`).join("");
  wrap.innerHTML = `
    <button class="back-btn" id="rpTopBack">← 返回场景列表</button>
    <div class="card" style="margin-bottom:12px">
      <div class="section-title">🎬 ${r.title}</div>
      <div class="muted">你：${r.you} ｜ 对方：${r.partner} ｜ 第 ${rpTurn + 1}/${r.turns.length} 回合</div>
    </div>
    <div class="chat-log">${logHtml}</div>
    <div class="card" style="margin-top:12px">
      <div class="partner-line"><span class="who">${r.partner}</span> ${turn.partner} <button class="mini-btn" id="playPartner">🔊</button></div>
      <div class="tipbox">💡 你要说：${turn.expect}</div>
      <div class="drill-controls" style="margin-top:10px"><button class="big-btn rec" id="rpRec" ${support ? "" : "disabled"}>🎙️ 我来说</button></div>
      <div class="result-box" id="rpRes">${support ? "点「我来说」后回应，系统会给出示范回答并进入下一回合。" : "⚠️ 当前浏览器不支持语音识别，可用 Chrome / Edge。"}</div>
    </div>
    <div style="text-align:center;margin-top:10px">
      ${isLast ? `<button class="big-btn" id="rpDone" ${rpShowSuggest ? "" : "disabled"}>完成 ✓ 重新开始</button>` : '<button class="big-btn" id="rpNext" disabled>下一回合 →</button>'}
    </div>
  `;
  $("#rpTopBack", wrap).addEventListener("click", () => { rpTopic = null; rpLog = []; renderSpeaking(); });
  $("#playPartner", wrap).addEventListener("click", () => speak(turn.partner));
  if (rpShowSuggest) {
    $("#rpRes", wrap).innerHTML = `你说：<span class="you">${rpLastSaid}</span><br>👉 示范回答：<b>${turn.suggest}</b> <button class="mini-btn" id="playSuggest">🔊</button>`;
    const ps = $("#playSuggest", wrap); if (ps) ps.addEventListener("click", () => speak(turn.suggest));
    const nx = $("#rpNext", wrap); if (nx) nx.disabled = false;
  }
  if (support) {
    const recBtn = $("#rpRec", wrap);
    recBtn.addEventListener("click", () => {
      $("#rpRes", wrap).innerHTML = "🎙️ 请说……（说完自动停止）";
      recBtn.disabled = true;
      try { recognizer.start(); } catch (e) {}
      recognizer.onresult = (ev) => {
        const said = ev.results[0][0].transcript;
        rpLastSaid = said;
        rpLog.push({ who: "you", txt: said });
        rpShowSuggest = true;
        store.data.speakCount = (store.data.speakCount || 0) + 1; store.save();
        renderRoleplay();
      };
      recognizer.onerror = (e) => { $("#rpRes", wrap).innerHTML = "⚠️ 识别出错：" + e.error; recBtn.disabled = false; };
      recognizer.onend = () => { recBtn.disabled = false; };
    });
  }
  const nx = $("#rpNext", wrap);
  if (nx) nx.addEventListener("click", () => {
    if (rpTurn < r.turns.length - 1) {
      rpTurn++; rpLog.push({ who: "partner", txt: r.turns[rpTurn].partner }); rpShowSuggest = false; renderRoleplay();
    }
  });
  const done = $("#rpDone", wrap);
  if (done) done.addEventListener("click", () => { rpTopic = null; rpLog = []; rpShowSuggest = false; renderSpeaking(); });
  return wrap;
}

/* =========================================================================
 * L6 专业纵深 + 长文写作
 * ========================================================================= */
let writeTab = "tech";
let writeTechId = null;
let writeTplId = null;

function renderWriting() {
  const el = document.createElement("div");
  el.innerHTML = `
    <div class="section-title">✍️ L6 专业纵深与长文写作</div>
    <div class="muted" style="margin-bottom:12px">技术深挖（和 Basis/ABAP 聊、讲接口与凭证流）+ 长文模板（周报/变更/纪要/RFP/上线）。让海外项目里你能独立写、独立讲。</div>
    <div class="tabs">
      <button class="tab-btn ${writeTab === "tech" ? "active" : ""}" data-t="tech">🔧 技术深挖句型</button>
      <button class="tab-btn ${writeTab === "tpl" ? "active" : ""}" data-t="tpl">📄 长文写作模板</button>
    </div>
  `;
  el.appendChild(writeTab === "tech" ? renderTech() : renderTemplates());
  app.appendChild(el);
  $$(".tab-btn", el).forEach((b) => b.addEventListener("click", () => { writeTab = b.dataset.t; writeTechId = null; writeTplId = null; renderWriting(); }));
}

function renderTech() {
  const wrap = document.createElement("div");
  if (!writeTechId) {
    wrap.innerHTML = `<div class="grid mod-grid" style="margin-top:14px">
      ${TECH_TALK.map((t) => `<button class="card mod-card" data-id="${t.id}"><div class="mod-icon">🔧</div><h3>${t.title}</h3><div class="zh-sub">${t.phrases.length} 句</div></button>`).join("")}
    </div>`;
    $$(".mod-card", wrap).forEach((b) => b.addEventListener("click", () => { writeTechId = b.dataset.id; renderWriting(); }));
    return wrap;
  }
  const t = TECH_TALK.find((x) => x.id === writeTechId);
  wrap.innerHTML = `
    <button class="back-btn" id="techBack">← 返回主题</button>
    <div class="card" style="margin-bottom:14px"><div class="section-title">🔧 ${t.title}</div><div class="muted">${t.intro}</div></div>
    <div id="techPhrases">
      ${t.phrases.map((p) => `<div class="phrase"><div class="en">${p.en} <button class="mini-btn" data-en="${p.en.replace(/'/g, "\\'")}">🔊</button></div><div class="zh">${p.zh}</div></div>`).join("")}
    </div>`;
  $("#techBack", wrap).addEventListener("click", () => { writeTechId = null; renderWriting(); });
  $$("#techPhrases .mini-btn", wrap).forEach((b) => b.addEventListener("click", () => speak(b.dataset.en)));
  return wrap;
}

function renderTemplates() {
  const wrap = document.createElement("div");
  if (!writeTplId) {
    wrap.innerHTML = `<div class="grid mod-grid" style="margin-top:14px">
      ${WRITING_TEMPLATES.map((t) => `<button class="card mod-card" data-id="${t.id}"><div class="mod-icon">📄</div><h3>${t.title}</h3><div class="zh-sub">${t.desc}</div></button>`).join("")}
    </div>`;
    $$(".mod-card", wrap).forEach((b) => b.addEventListener("click", () => { writeTplId = b.dataset.id; store.data.writingViewed[b.dataset.id] = true; store.save(); renderWriting(); }));
    return wrap;
  }
  const t = WRITING_TEMPLATES.find((x) => x.id === writeTplId);
  wrap.innerHTML = `
    <button class="back-btn" id="tplBack">← 返回模板</button>
    <div class="card" style="margin-bottom:12px"><div class="section-title">📄 ${t.title}</div><div class="muted">${t.desc}</div></div>
    <div class="section-title">结构清单</div>
    <div class="word-row">${t.sections.map((s) => `<span class="tag">${s.h}</span>`).join("")}</div>
    <div class="card" style="margin-top:12px">
      <div class="section-title" style="margin:0 0 6px">📝 模板（可直接复制 / 编辑）</div>
      <textarea class="tpl-area" id="tplArea">${t.sample}</textarea>
      <div class="drill-controls" style="margin-top:10px">
        <button class="big-btn" id="copyTpl">📋 复制模板</button>
        <button class="big-btn ghost" id="resetTpl">重置</button>
      </div>
    </div>
    <div class="card" style="margin-top:12px">
      <div class="section-title" style="margin:0 0 6px">🗂️ 高频句型库（往模板里填）</div>
      ${t.bank.map((b) => `<div class="phrase"><div class="en">${b} <button class="mini-btn" data-en="${b.replace(/'/g, "\\'")}">🔊</button></div></div>`).join("")}
    </div>`;
  $("#tplBack", wrap).addEventListener("click", () => { writeTplId = null; renderWriting(); });
  $("#copyTpl", wrap).addEventListener("click", () => {
    const a = $("#tplArea", wrap); a.select();
    try { document.execCommand("copy"); } catch (e) {}
    $("#copyTpl", wrap).textContent = "✅ 已复制";
  });
  $("#resetTpl", wrap).addEventListener("click", () => { $("#tplArea", wrap).value = t.sample; });
  $$(".mini-btn[data-en]", wrap).forEach((b) => b.addEventListener("click", () => speak(b.dataset.en)));
  return wrap;
}

/* 启动 */
go("home");
