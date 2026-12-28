/* ==========================================================================
   SILICON TO INTELLIGENCE — Main Workbench Controller
   Features:
   - 3 Spatial Views: Atlas Overview, Layer Studio, End-to-End 10-Layer Trace
   - LocalStorage Persistence for Lab States & Feynman Drafts + 1-Click Reset
   - Raycast/Linear Style Command Palette (Ctrl+K / Cmd+K)
   - Dual Theme (Obsidian Lab Dark / Architectural Studio Light)
   - One-Click Markdown Feynman Card Export for ChatGPT/Codex Verification
   ========================================================================== */

(function () {
  const STORAGE_KEY = "cs_full_stack_atlas_v1";
  const DATA = window.CS_ATLAS_DATA;
  const LABS = window.CS_LABS;

  const defaultStore = () => ({
    theme: "dark",
    view: "overview", // overview | studio | trace
    activeLayer: 9,   // Start focused on L09 Database (user's active frontier!)
    traceStep: 0,
    labStates: {},
    practiced: {},    // { layerId: true } — local sandbox practice only
    feynmanNotes: {}  // { layerId: "..." }
  });

  let store = loadStore();
  let traceTimer = null;
  let cmdSelected = 0;

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      return { ...defaultStore(), ...JSON.parse(raw) };
    } catch {
      return defaultStore();
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch { /* ignore quota */ }
  }

  function getLayer(id) {
    return DATA.layers.find(l => l.id === id) || DATA.layers[0];
  }

  function getLabState(layerId) {
    const lab = LABS[layerId];
    if (!store.labStates[layerId]) {
      store.labStates[layerId] = lab.defaultState();
    }
    return store.labStates[layerId];
  }

  function applyThemeAndAccent() {
    document.documentElement.setAttribute("data-theme", store.theme);
    const layer = store.view === "trace"
      ? getLayer(DATA.traceSteps[store.traceStep].layerId)
      : getLayer(store.activeLayer);
    document.documentElement.style.setProperty("--accent", layer.color);
    document.documentElement.style.setProperty("--accent-rgb", layer.rgb);
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.textContent = store.theme === "dark" ? "☀️" : "🌙";
  }

  function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ------------------------------------------------------------------------
     Navigation & View Switching
     ------------------------------------------------------------------------ */
  function setView(view, layerId) {
    if (traceTimer) { clearInterval(traceTimer); traceTimer = null; }
    store.view = view;
    if (layerId) store.activeLayer = layerId;
    saveStore();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLayer(id) {
    setView("studio", id);
  }

  /* ------------------------------------------------------------------------
     VIEW 1: Atlas Overview
     ------------------------------------------------------------------------ */
  function renderOverview() {
    const root = document.getElementById("view-overview");
    const practicedCount = Object.keys(store.practiced).length;
    const notesCount = Object.values(store.feynmanNotes).filter(v => (v || "").trim().length > 10).length;
    const reversedLayers = [...DATA.layers].reverse(); // Top L10 AI -> Bottom L01 Silicon

    root.innerHTML = `
      <section class="overview-hero">
        <div>
          <div class="hero-kicker"><span>●</span> 10 层全栈精密分层仪 · 专为医学 AI 科研铺路</div>
          <h1 class="hero-title">从一粒硅片到 AI 智能体：计算机底层全景图</h1>
          <p class="hero-desc">
            每一层都隐藏下一层的复杂性，并向上提供清晰接口。点击任意层级进入<strong>可动手微实验台</strong>，或开启「全栈穿越剧场」，亲眼见证一句 AI 提问如何瞬间穿透 10 层世界。
          </p>
        </div>
        <div class="hero-cta-group">
          <button class="btn btn-primary" id="hero-go-l9">✨ 从当前推进点开始（L09 数据库）</button>
          <button class="btn" id="hero-go-trace">⚡ 开启 10 层全栈穿越剧场</button>
        </div>
      </section>

      <div class="overview-grid">
        <div class="stack-card">
          <div class="stack-header">
            <div>
              <div style="font-weight:750;font-size:15px">十层计算抽象塔（点击任意层进入实验台）</div>
              <div style="font-size:12px;color:var(--text-muted)">顶层最接近人类意图与医学应用 · 底层回归物理电压与晶体管</div>
            </div>
            <div class="stack-direction-pills">
              <span>↑ 抽象度升高</span>
              <span>↓ 执行落地</span>
            </div>
          </div>

          <div class="stack-tower">
            ${reversedLayers.map(layer => {
              const hasPracticed = !!store.practiced[layer.id];
              const hasNote = (store.feynmanNotes[layer.id] || "").trim().length > 10;
              return `
                <div class="layer-row ${layer.isFrontier ? 'is-frontier' : ''}" data-open-layer="${layer.id}" style="--layer-color:${layer.color}">
                  <div class="layer-badge">
                    <span>${layer.code}</span>
                    <small>${layer.id === 10 ? 'TOP' : layer.id === 1 ? 'BASE' : 'LVL'}</small>
                  </div>
                  <div class="layer-row-body">
                    <div class="layer-row-top">
                      <span class="layer-row-name">${layer.name}</span>
                      <span class="layer-row-en">${layer.en}</span>
                      ${layer.isFrontier ? `<span class="pill pill-frontier">当前推进焦点</span>` : ''}
                    </div>
                    <div class="layer-row-summary">${layer.summary}</div>
                  </div>
                  <div class="layer-row-meta">
                    <span class="pill pill-accent" style="--layer-color:${layer.color}">${layer.latency}</span>
                    <span class="pill ${hasNote ? 'pill-frontier' : hasPracticed ? 'pill-done' : ''}">
                      ${hasNote ? '✓ 已写费曼草稿' : hasPracticed ? '● 实验已演练' : layer.historyNote}
                    </span>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <aside class="side-stack">
          <div class="panel-card">
            <div class="panel-title">
              <span>本机演练仪表盘</span>
              <button class="btn btn-sm btn-ghost" id="btn-reset-all">↺ 全部复位</button>
            </div>
            <div class="stat-grid">
              <div class="stat-box">
                <div class="stat-value" style="color:var(--accent)">10</div>
                <div class="stat-label">完整交互实验</div>
              </div>
              <div class="stat-box">
                <div class="stat-value" style="color:#38bdf8">${practicedCount}/10</div>
                <div class="stat-label">本机已演练</div>
              </div>
              <div class="stat-box">
                <div class="stat-value" style="color:#10b981">${notesCount}/10</div>
                <div class="stat-label">费曼复述草稿</div>
              </div>
            </div>
            <div class="notice-bar">
              <strong>账本边界说明</strong>：此处仅保存在你本机浏览器（localStorage），用于记住实验现场与费曼草稿，<strong>不替代</strong>正式进度账本。每层均可一键复制「费曼自测卡」粘贴到 ChatGPT / Codex 做真实核验。
            </div>
          </div>

          <div class="panel-card">
            <div class="panel-title">
              <span>跨越 1 亿倍的时间尺度感</span>
              <span class="mono" style="font-size:11px;color:var(--text-muted)">0.3 ns → 500 ms</span>
            </div>
            <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:12px">
              如果把底层一颗晶体管开关（0.3 纳秒）拉长成人类世界的 <strong>0.3 秒</strong>，顶层生成 1 个 AI Token 相当于等待 <strong>1 年以上</strong>：
            </p>
            <div class="scale-list">
              ${[1, 4, 7, 9, 8, 10].map(id => {
                const l = getLayer(id);
                return `
                  <div class="scale-item">
                    <div class="scale-item-head">
                      <span><strong>${l.code}</strong> ${l.short}</span>
                      <span class="mono" style="color:var(--text-muted)">${l.latency} · ≈ ${l.latencyHuman}</span>
                    </div>
                    <div class="scale-track">
                      <div class="scale-fill" style="width:${l.latencyPct}%;background:${l.color}"></div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <div class="panel-card">
            <div class="panel-title"><span>给未来医学 AI 科研的 3 条隐藏主线</span></div>
            <div style="display:flex;flex-direction:column;gap:9px;font-size:12.5px;color:var(--text-secondary);line-height:1.6">
              <div><strong style="color:#f97316">① 精度与压缩线</strong>：L02 补码/编码 → CT 12-bit 灰阶 & 大模型 INT4/BF16 量化。</div>
              <div><strong style="color:#ec4899">② 算力与瓶颈线</strong>：L03 加法器 → L04 存储墙 → GPU Tensor Core 与 FlashAttention。</div>
              <div><strong style="color:#10b981">③ 工程落地线</strong>：L07 Linux/Docker → L08 MCP/联邦学习 → L09 PostgreSQL+pgvector → L10 多智能体评测。</div>
            </div>
          </div>
        </aside>
      </div>
    `;

    root.querySelector('#hero-go-l9').onclick = () => openLayer(9);
    root.querySelector('#hero-go-trace').onclick = () => setView("trace");
    root.querySelectorAll('[data-open-layer]').forEach(row => {
      row.onclick = () => openLayer(Number(row.dataset.openLayer));
    });
    root.querySelector('#btn-reset-all').onclick = () => {
      const keepTheme = store.theme;
      store = defaultStore();
      store.theme = keepTheme;
      saveStore();
      renderAll();
      showToast("已重置全部本机实验现场与演练状态");
    };
  }

  /* ------------------------------------------------------------------------
     VIEW 2: Layer Studio Workbench
     ------------------------------------------------------------------------ */
  function renderStudio() {
    const root = document.getElementById("view-studio");
    const layer = getLayer(store.activeLayer);
    const reversedLayers = [...DATA.layers].reverse();
    const noteVal = store.feynmanNotes[layer.id] || "";

    root.innerHTML = `
      <div class="studio-layout">
        <aside class="layer-rail">
          <div class="rail-title">
            <span>分层电梯</span>
            <span class="kbd">[ / ]</span>
          </div>
          <div class="rail-list">
            ${reversedLayers.map(l => {
              const hasNote = (store.feynmanNotes[l.id] || "").trim().length > 10;
              const hasPr = !!store.practiced[l.id];
              return `
                <button class="rail-item ${l.id === layer.id ? 'active' : ''}" data-jump="${l.id}" style="--layer-color:${l.color}">
                  <span class="rail-dot">${l.id}</span>
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${l.short}</span>
                  <span class="rail-status ${hasNote ? 'feynman' : hasPr ? 'practiced' : ''}" title="${hasNote ? '已写费曼草稿' : hasPr ? '已演练' : '未演练'}"></span>
                </button>
              `;
            }).join("")}
          </div>
        </aside>

        <main class="studio-main">
          <!-- Hero Header -->
          <section class="studio-hero">
            <div class="studio-hero-top">
              <div class="studio-layer-tag">
                <span>${layer.code} · LAYER ${layer.id} / 10</span>
                <span class="pill">${layer.historyNote}</span>
              </div>
              <div class="mono" style="font-size:12px;color:var(--text-muted)">典型时间尺度：${layer.latency}</div>
            </div>
            <h2 class="studio-title">${layer.name} <span class="mono" style="font-size:15px;font-weight:500;color:var(--text-muted)">${layer.en}</span></h2>
            <div class="first-principle">
              <strong>一句话本质：</strong>${layer.firstPrinciple}
            </div>
            <div class="bridge-bar">
              <button class="bridge-btn" id="bridge-down" ${layer.below ? '' : 'disabled'}>
                <div>
                  <span class="bridge-label">↓ 向下依赖（靠谁支撑）</span>
                  <strong>${layer.below ? `L0${layer.below.id}：${layer.below.text}` : '物理世界最底层（硅原子与电磁场）'}</strong>
                </div>
                <span>${layer.below ? '→' : ''}</span>
              </button>
              <button class="bridge-btn" id="bridge-up" ${layer.above ? '' : 'disabled'}>
                <div>
                  <span class="bridge-label">↑ 向上赋能（为谁服务）</span>
                  <strong>${layer.above ? `L${String(layer.above.id).padStart(2,'0')}：${layer.above.text}` : '直面人类意图与医学科研应用'}</strong>
                </div>
                <span>${layer.above ? '→' : ''}</span>
              </button>
            </div>
          </section>

          <!-- Interactive Micro-Lab -->
          <section class="lab-shell">
            <div class="lab-header">
              <div class="lab-header-left">
                <span class="live-dot"></span>
                <div>
                  <div style="font-weight:750;font-size:14px">${layer.labTitle}</div>
                  <div style="font-size:11.5px;color:var(--text-muted)">交互实验现场会自动保存在本机 · 随时可一键复位</div>
                </div>
              </div>
              <button class="btn btn-sm btn-ghost" id="lab-reset-btn">↺ 复位本层实验</button>
            </div>
            <div class="lab-body" id="lab-mount"></div>
          </section>

          <!-- Intuition + Mechanism + Pitfalls -->
          <section class="knowledge-grid">
            <article class="k-card">
              <h4>💡 直觉类比</h4>
              <p>${layer.intuition}</p>
            </article>
            <article class="k-card">
              <h4>⚙️ 底层机制</h4>
              <p>${layer.mechanism}</p>
            </article>
            <article class="k-card">
              <h4>🚧 常见误区排雷</h4>
              <ul>${layer.pitfalls.map(p => `<li>${p}</li>`).join("")}</ul>
            </article>
          </section>

          <!-- Future Horizon & Med-AI Bridge -->
          <section class="panel-card" style="border-color:rgba(var(--accent-rgb),0.38);background:linear-gradient(135deg, rgba(var(--accent-rgb),0.09), var(--bg-elevated) 62%)">
            <div class="panel-title" style="margin-bottom:8px">
              <span>🔭 前沿视野 · 给未来医学 AI / 科研的铺垫</span>
              <span class="pill pill-accent" style="--layer-color:${layer.color}">${layer.horizon.tag}</span>
            </div>
            <div style="font-weight:750;font-size:15px;margin-bottom:6px">${layer.horizon.title}</div>
            <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.72">${layer.horizon.body}</p>
          </section>

          <!-- Feynman Self-Check & Export -->
          <section class="feynman-card">
            <div class="panel-title">
              <span>🧪 费曼复述自测台（讲给 10 岁小孩或同学听）</span>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn btn-sm btn-ghost" id="toggle-rubric">👁 查看参考要点</button>
                <button class="btn btn-sm btn-primary" id="copy-feynman">📋 复制自测卡到 Chat 核验</button>
              </div>
            </div>
            ${layer.feynmanQuestions.map((q, i) => `
              <div class="feynman-q"><strong class="mono" style="color:var(--accent)">Q${i + 1}.</strong> ${q}</div>
            `).join("")}
            <textarea class="feynman-textarea" id="feynman-input" placeholder="在这里用你自己的大白话尝试回答上面的问题（自动暂存本机，可一键复制给 ChatGPT / Codex 批改）…">${esc(noteVal)}</textarea>
            <div class="rubric-box" id="rubric-box">
              <strong>✅ 核对参考要点：</strong><br>${layer.feynmanRubric}
            </div>
          </section>
        </main>
      </div>
    `;

    // Wire rail & bridges
    root.querySelectorAll('[data-jump]').forEach(btn => {
      btn.onclick = () => openLayer(Number(btn.dataset.jump));
    });
    const bDown = root.querySelector('#bridge-down');
    if (bDown && layer.below) bDown.onclick = () => openLayer(layer.below.id);
    const bUp = root.querySelector('#bridge-up');
    if (bUp && layer.above) bUp.onclick = () => openLayer(layer.above.id);

    // Mount interactive lab
    const mount = root.querySelector('#lab-mount');
    const renderLab = () => {
      const st = getLabState(layer.id);
      LABS[layer.id].render(mount, st, (patch) => {
        store.labStates[layer.id] = { ...st, ...patch };
        store.practiced[layer.id] = true;
        saveStore();
        renderLab();
      });
    };
    renderLab();

    root.querySelector('#lab-reset-btn').onclick = () => {
      store.labStates[layer.id] = LABS[layer.id].defaultState();
      saveStore();
      renderLab();
      showToast(`已复位 ${layer.code} ${layer.short} 实验现场`);
    };

    // Wire Feynman drawer
    const input = root.querySelector('#feynman-input');
    input.oninput = () => {
      store.feynmanNotes[layer.id] = input.value;
      saveStore();
    };
    root.querySelector('#toggle-rubric').onclick = () => {
      root.querySelector('#rubric-box').classList.toggle('open');
    };
    root.querySelector('#copy-feynman').onclick = () => {
      const md = [
        `# 计算机分层原理 · 费曼复述核验请求 (${layer.code} ${layer.name})`,
        ``,
        `## 自测问题`,
        ...layer.feynmanQuestions.map((q, i) => `${i + 1}. ${q}`),
        ``,
        `## 我的复述草稿`,
        (store.feynmanNotes[layer.id] || "").trim() || "（尚未填写，请对我提问引导我口头复述）",
        ``,
        `> 请按「客观、直接、具体指出盲区」的风格帮我核验上述理解，并给出下一步补盲建议。`
      ].join("\n");
      navigator.clipboard?.writeText(md).then(
        () => showToast("已复制费曼复述卡！可直接粘贴给 ChatGPT / Codex 核验"),
        () => showToast("浏览器禁止剪贴板访问，请手动复制输入框内容")
      );
    };
  }

  /* ------------------------------------------------------------------------
     VIEW 3: End-to-End 10-Layer Trace Theater
     ------------------------------------------------------------------------ */
  function renderTrace() {
    const root = document.getElementById("view-trace");
    const cur = DATA.traceSteps[store.traceStep];
    const layer = getLayer(cur.layerId);

    root.innerHTML = `
      <div class="trace-header-card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
          <div>
            <div class="hero-kicker" style="margin-bottom:6px">⚡ 一次点击穿越 10 层世界</div>
            <h2 style="font-size:22px;font-weight:750;letter-spacing:-0.02em">当你在 AI 助手里输入「查一下患者 P042 的术前影像记录」并按下回车…</h2>
            <p style="font-size:13px;color:var(--text-secondary);margin-top:4px">追踪同一条指令如何从顶层自然语言一路降维到纳米级晶体管开关，再逐层回传结果点亮屏幕。</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-sm btn-ghost" id="tr-prev">← 上一跳</button>
            <button class="btn btn-sm btn-primary" id="tr-play">${traceTimer ? '⏸ 暂停演示' : '▶ 自动穿越 10 层'}</button>
            <button class="btn btn-sm btn-ghost" id="tr-next">下一跳 →</button>
          </div>
        </div>
      </div>

      <div class="trace-timeline">
        <div class="trace-steps-list">
          ${DATA.traceSteps.map((s, idx) => {
            const l = getLayer(s.layerId);
            return `
              <button class="trace-step-btn ${idx === store.traceStep ? 'active' : ''}" data-ts="${idx}" style="--step-color:${l.color}">
                <span class="rail-dot" style="--layer-color:${l.color}">${l.code}</span>
                <div style="min-width:0">
                  <div style="font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s.step}. ${s.title}</div>
                  <div style="font-size:11px;color:var(--text-muted)">${l.short} · ${s.actor}</div>
                </div>
              </button>
            `;
          }).join("")}
        </div>

        <div class="trace-stage">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px">
            <span class="pill pill-accent" style="--layer-color:${layer.color}">HOP ${cur.step} / 10 · ${layer.code} ${layer.name}</span>
            <button class="btn btn-sm btn-ghost" id="tr-jump-lab">🔬 进入 ${layer.code} 实验室亲手玩 →</button>
          </div>
          <h3 style="font-size:21px;font-weight:750;margin-bottom:8px">${cur.title}</h3>
          <p style="font-size:14px;color:var(--text-secondary);line-height:1.72;margin-bottom:16px">${cur.summary}</p>

          <div class="lab-box-title"><span>这一层眼中看到的数据形态（Live Payload）</span><span class="mono">${cur.actor}</span></div>
          <pre class="code-block" style="margin:0 0 16px;color:var(--text-primary);white-space:pre-wrap">${cur.payload}</pre>

          <div class="notice-bar" style="border-left-color:${layer.color}">
            <strong>关键洞察：</strong>${cur.highlight}
          </div>

          <div style="margin-top:16px">
            <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-muted);margin-bottom:5px" class="mono">
              <span>L10 自然语言意图</span>
              <span>穿越进度 ${cur.step * 10}%</span>
              <span>L01 硅片电压脉冲</span>
            </div>
            <div class="bar-meter"><div class="bar-meter-fill" style="width:${cur.step * 10}%;background:${layer.color}"></div></div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-ts]').forEach(btn => {
      btn.onclick = () => {
        store.traceStep = Number(btn.dataset.ts);
        saveStore();
        applyThemeAndAccent();
        renderTrace();
      };
    });
    root.querySelector('#tr-prev').onclick = () => {
      store.traceStep = (store.traceStep + 9) % 10;
      saveStore(); applyThemeAndAccent(); renderTrace();
    };
    root.querySelector('#tr-next').onclick = () => {
      store.traceStep = (store.traceStep + 1) % 10;
      saveStore(); applyThemeAndAccent(); renderTrace();
    };
    root.querySelector('#tr-play').onclick = () => {
      if (traceTimer) {
        clearInterval(traceTimer); traceTimer = null; renderTrace();
      } else {
        traceTimer = setInterval(() => {
          store.traceStep = (store.traceStep + 1) % 10;
          saveStore(); applyThemeAndAccent(); renderTrace();
        }, 2600);
        renderTrace();
      }
    };
    root.querySelector('#tr-jump-lab').onclick = () => openLayer(cur.layerId);
  }

  /* ------------------------------------------------------------------------
     Command Palette (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  function getCmdItems(query) {
    const q = (query || "").trim().toLowerCase();
    const items = [
      { label: "🗺️ 返回全景架构塔 (Atlas Overview)", tag: "VIEW", run: () => setView("overview") },
      { label: "⚡ 打开 10 层全栈穿越剧场 (End-to-End Trace)", tag: "TRACE", run: () => setView("trace") },
      { label: "🌓 切换深色 / 浅色工作台主题", tag: "THEME", run: toggleTheme },
      ...DATA.layers.map(l => ({
        label: `${l.code} ${l.name} — ${l.labTitle}`,
        tag: l.short,
        search: `${l.code} ${l.name} ${l.en} ${l.labTitle} ${l.summary} ${l.horizon.title}`.toLowerCase(),
        run: () => openLayer(l.id)
      }))
    ];
    if (!q) return items;
    return items.filter(it => (it.search || it.label.toLowerCase()).includes(q));
  }

  function openCmd() {
    const bd = document.getElementById("cmd-backdrop");
    const inp = document.getElementById("cmd-input");
    bd.classList.add("open");
    inp.value = "";
    cmdSelected = 0;
    renderCmdList("");
    setTimeout(() => inp.focus(), 20);
  }

  function closeCmd() {
    document.getElementById("cmd-backdrop").classList.remove("open");
  }

  function renderCmdList(query) {
    const list = document.getElementById("cmd-results");
    const items = getCmdItems(query);
    cmdSelected = Math.min(cmdSelected, Math.max(0, items.length - 1));
    list.innerHTML = items.length
      ? items.map((it, idx) => `
          <button class="cmd-item ${idx === cmdSelected ? 'selected' : ''}" data-ci="${idx}">
            <span>${it.label}</span>
            <span class="kbd">${it.tag}</span>
          </button>
        `).join("")
      : `<div style="padding:18px;text-align:center;color:var(--text-muted)">没有匹配项，试试搜「数据库」「PATH」「量化」「加法器」</div>`;

    list.querySelectorAll('[data-ci]').forEach(btn => {
      btn.onclick = () => {
        items[Number(btn.dataset.ci)].run();
        closeCmd();
      };
    });
  }

  function toggleTheme() {
    store.theme = store.theme === "dark" ? "light" : "dark";
    saveStore();
    applyThemeAndAccent();
  }

  /* ------------------------------------------------------------------------
     Master Render & Global Event Binding
     ------------------------------------------------------------------------ */
  function renderAll() {
    applyThemeAndAccent();
    document.querySelectorAll(".mode-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === store.view);
    });
    document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
    document.getElementById(`view-${store.view}`).classList.add("active");

    if (store.view === "overview") renderOverview();
    else if (store.view === "studio") renderStudio();
    else renderTrace();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("brand-home").onclick = () => setView("overview");
    document.querySelectorAll(".mode-btn").forEach(btn => {
      btn.onclick = () => setView(btn.dataset.view);
    });
    document.getElementById("theme-toggle").onclick = toggleTheme;
    document.getElementById("cmd-open").onclick = openCmd;
    document.getElementById("cmd-backdrop").onclick = (e) => {
      if (e.target.id === "cmd-backdrop") closeCmd();
    };
    const cmdInput = document.getElementById("cmd-input");
    cmdInput.oninput = () => { cmdSelected = 0; renderCmdList(cmdInput.value); };
    cmdInput.onkeydown = (e) => {
      const items = getCmdItems(cmdInput.value);
      if (e.key === "ArrowDown") { e.preventDefault(); cmdSelected = (cmdSelected + 1) % Math.max(1, items.length); renderCmdList(cmdInput.value); }
      else if (e.key === "ArrowUp") { e.preventDefault(); cmdSelected = (cmdSelected - 1 + items.length) % Math.max(1, items.length); renderCmdList(cmdInput.value); }
      else if (e.key === "Enter" && items[cmdSelected]) { e.preventDefault(); items[cmdSelected].run(); closeCmd(); }
      else if (e.key === "Escape") closeCmd();
    };

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmd();
      } else if (e.key === "Escape") {
        closeCmd();
      } else if (store.view === "studio" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        if (e.key === "[" && store.activeLayer > 1) openLayer(store.activeLayer - 1);
        if (e.key === "]" && store.activeLayer < 10) openLayer(store.activeLayer + 1);
      }
    });

    renderAll();
  });
})();
