/* ==========================================================================
   Interactive Micro-Labs: Layers 8, 9, 10 (Network -> Database -> AI & Agents)
   ========================================================================== */

window.CS_LABS = window.CS_LABS || {};

/* --------------------------------------------------------------------------
   L08: URL Anatomy + TCP Packet Loss Retransmission + HTTP Semantics
   -------------------------------------------------------------------------- */
const NET_PRESETS = {
  local: {
    url: "http://localhost:3000/api/cases?id=42",
    proto: "HTTP (明文应用层协议)",
    host: "localhost → 127.0.0.1 (本机回环，不出网卡)",
    port: "3000 (定位本机上跑的后端服务进程)",
    path: "/api/cases?id=42 (请求哪一份具体资源)",
    status: "200 OK",
    resBody: `{ "case_id": "P042", "fracture": "Distal Radius", "stage": "pre_op" }`
  },
  cloud: {
    url: "https://api.med-ai.org:443/v1/diagnose",
    proto: "HTTPS (HTTP + TLS 1.3 端到端加密)",
    host: "api.med-ai.org → DNS 递归查表 → 104.21.48.92",
    port: "443 (HTTPS 默认端口)",
    path: "/v1/diagnose (POST 提交结构化问诊数据)",
    status: "200 OK",
    resBody: `{ "risk_level": "moderate", "next_check": "术前凝血常规" }`
  },
  notfound: {
    url: "https://api.med-ai.org/v1/unknown",
    proto: "HTTPS (连接成功，但业务路由不存在)",
    host: "api.med-ai.org → 104.21.48.92",
    port: "443 (TCP 握手已成功送达字节流)",
    path: "/v1/unknown (服务器找不到对应路径)",
    status: "404 Not Found",
    resBody: `{ "error": "route_not_found", "hint": "TCP 送到了，是 HTTP 语义告诉你查无此页" }`
  }
};

window.CS_LABS[8] = {
  defaultState: () => ({ preset: "local", dropPkt: false, phase: 4 }),
  render(el, state, update) {
    const p = NET_PRESETS[state.preset];
    const phases = [
      { id: 1, title: "① DNS 寻址", desc: p.host },
      { id: 2, title: "② 端口 & TCP 三次握手", desc: `SYN → SYN-ACK → ACK，锁定目标端口 ${p.port}` },
      { id: 3, title: "③ TCP 可靠传输字节流", desc: state.dropPkt ? "⚠ 模拟分包 #2 在路由器丢失！发送端超时未收到 ACK#2 → 自动重传分包 #2 → 按序拼装成功！" : "3 个数据包（Seq 1, 2, 3）全部收到 ACK 签收，字节流零丢失、零乱序送达。" },
      { id: 4, title: "④ HTTP 请求/响应语义", desc: `服务器按 HTTP 协议解析路径 ${p.path}，返回状态码 ${p.status} 与 JSON 正文。` }
    ];

    el.innerHTML = `
      <div class="control-row" style="justify-content:space-between">
        <div class="seg-group">
          <button class="seg-btn ${state.preset === 'local' ? 'active' : ''}" data-pre="local">localhost:3000</button>
          <button class="seg-btn ${state.preset === 'cloud' ? 'active' : ''}" data-pre="cloud">HTTPS 云端 API</button>
          <button class="seg-btn ${state.preset === 'notfound' ? 'active' : ''}" data-pre="notfound">404（对比 TCP 与 HTTP）</button>
        </div>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;cursor:pointer">
          <input type="checkbox" id="l8-drop" ${state.dropPkt ? 'checked' : ''}> ⚡ 模拟网络丢包（看 TCP 自动重传）
        </label>
      </div>

      <div class="lab-box" style="margin-bottom:14px">
        <div class="lab-box-title"><span>URL 结构解剖</span><span class="mono" style="color:var(--accent)">${p.url}</span></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;font-size:12px">
          <div style="padding:9px;border-radius:9px;background:var(--bg-code)"><div class="mono" style="color:#06b6d4;font-weight:700">协议</div><div style="color:var(--text-secondary);margin-top:2px">${p.proto}</div></div>
          <div style="padding:9px;border-radius:9px;background:var(--bg-code)"><div class="mono" style="color:#3b82f6;font-weight:700">主机 / IP</div><div style="color:var(--text-secondary);margin-top:2px">${p.host}</div></div>
          <div style="padding:9px;border-radius:9px;background:var(--bg-code)"><div class="mono" style="color:#a855f7;font-weight:700">端口号</div><div style="color:var(--text-secondary);margin-top:2px">${p.port}</div></div>
          <div style="padding:9px;border-radius:9px;background:var(--bg-code)"><div class="mono" style="color:#10b981;font-weight:700">资源路径</div><div style="color:var(--text-secondary);margin-top:2px">${p.path}</div></div>
        </div>
      </div>

      <div class="lab-grid-2">
        <div class="lab-box">
          <div class="lab-box-title"><span>分阶段通信流水线（点击任意一步聚焦）</span></div>
          <div style="display:flex;flex-direction:column;gap:7px">
            ${phases.map(ph => `
              <button data-ph="${ph.id}" style="text-align:left;padding:10px 12px;border-radius:10px;border:1.5px solid ${state.phase === ph.id ? 'var(--accent)' : 'var(--border-subtle)'};background:${state.phase === ph.id ? 'rgba(var(--accent-rgb),0.14)' : 'var(--bg-code)'};color:var(--text-primary);cursor:pointer;font-family:inherit">
                <div style="font-size:12.5px;font-weight:700">${ph.title}</div>
                <div style="font-size:12px;color:var(--text-secondary);margin-top:3px">${ph.desc}</div>
              </button>
            `).join("")}
          </div>
        </div>
        <div class="lab-box">
          <div class="lab-box-title"><span>HTTP 真实报文透视</span><span class="mono" style="color:${p.status.startsWith('2') ? '#10b981' : '#f59e0b'}">${p.status}</span></div>
          <pre class="code-block" style="margin:0 0 10px;white-space:pre-wrap"><span style="color:#06b6d4">&gt; GET ${p.path.split(' ')[0]} HTTP/1.1</span>
Host: ${state.preset === 'local' ? 'localhost:3000' : 'api.med-ai.org'}
Accept: application/json

<span style="color:${p.status.startsWith('2') ? '#10b981' : '#f59e0b'}">&lt; HTTP/1.1 ${p.status}</span>
Content-Type: application/json

${p.resBody}</pre>
          <div style="font-size:12px;color:var(--text-secondary)">
            💡 注意看 404 场景：<strong>TCP 完全成功</strong>（数据包一字不差送到服务器了），但 <strong>HTTP 语义层</strong>回复 404 告诉你“没有这个接口”。这就是传输层与应用层的清晰边界！
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => update({ preset: b.dataset.pre }));
    el.querySelectorAll('[data-ph]').forEach(b => b.onclick = () => update({ phase: Number(b.dataset.ph) }));
    const drop = el.querySelector('#l8-drop');
    if (drop) drop.onchange = () => update({ dropPkt: drop.checked, phase: 3 });
  }
};

/* --------------------------------------------------------------------------
   L09: Database Frontier Lab — B+ Tree Index Race & ACID Crash Rollback Sandbox
   -------------------------------------------------------------------------- */
window.CS_LABS[9] = {
  defaultState: () => ({
    tab: "acid",
    rowsPower: 6, // 10^6 = 1,000,000 rows
    searchId: 684210,
    useAcid: true,
    srcBal: 1000,
    dstBal: 500,
    txStep: 0, // 0 idle, 1 step1 done (debited), 2 crashed!, 3 committed, 4 rolled back
    walLog: ["[READY] 数据库处于一致状态：总资产 = 1500"]
  }),
  render(el, state, update) {
    const totalRows = Math.pow(10, state.rowsPower);
    const fullScanIO = Math.round(totalRows / 200); // ~200 rows per 8KB disk page
    const btreeDepth = state.rowsPower <= 4 ? 2 : state.rowsPower <= 6 ? 3 : 4;
    const speedup = Math.round(fullScanIO / btreeDepth);

    const startTx = () => {
      const log = [
        state.useAcid ? "[WAL] BEGIN TRANSACTION tx_901" : "[NO-TX] 直接写入磁盘文件（无事务保护）",
        state.useAcid ? "[WAL] WRITE undo_log: src 1000→700" : "[DISK] 立刻改写源账户：1000 → 700",
        "⏳ 步骤 1 完成（源账户已扣 300），准备执行步骤 2（给目标账户 +300）…"
      ];
      update({ srcBal: 700, dstBal: 500, txStep: 1, walLog: log });
    };

    const crashMidway = () => {
      if (state.txStep !== 1) return;
      if (state.useAcid) {
        update({
          txStep: 2,
          walLog: [
            ...state.walLog,
            "⚡ BOOM! 机房突然断电！步骤 2 未执行，也没有 COMMIT 记录！",
            "👉 点击「重启数据库恢复」观察 WAL 日志如何拯救数据。"
          ]
        });
      } else {
        update({
          txStep: 2,
          walLog: [
            ...state.walLog,
            "⚡ BOOM! 突然断电！源账户已扣款变成 700，目标账户仍是 500！",
            "❌ 300 元凭空蒸发（总资产 1500 → 1200），且无日志可自动回滚！"
          ]
        });
      }
    };

    const finishOrRecover = () => {
      if (state.txStep === 1) {
        update({
          dstBal: 800,
          txStep: 3,
          walLog: [
            ...state.walLog,
            state.useAcid ? "[WAL] WRITE dst 500→800 & COMMIT tx_901 ✓" : "[DISK] 改写目标账户：500 → 800",
            "✅ 转账成功！总资产仍严格守恒 = 1500。"
          ]
        });
      } else if (state.txStep === 2 && state.useAcid) {
        update({
          srcBal: 1000,
          dstBal: 500,
          txStep: 4,
          walLog: [
            ...state.walLog,
            "🔄 重启扫描 WAL：发现 tx_901 缺少 COMMIT 标记 → 触发原子回滚 (ROLLBACK)！",
            "✅ 源账户恢复为 1000，目标账户保持 500，总资产守恒 = 1500！"
          ]
        });
      }
    };

    const resetTx = () => update({
      srcBal: 1000, dstBal: 500, txStep: 0,
      walLog: ["[READY] 数据库处于一致状态：总资产 = 1500"]
    });

    const totalSum = state.srcBal + state.dstBal;
    const corrupted = totalSum !== 1500 && state.txStep === 2 && !state.useAcid;

    el.innerHTML = `
      <div class="control-row">
        <div class="seg-group">
          <button class="seg-btn ${state.tab === 'acid' ? 'active' : ''}" data-tab="acid">1. ACID 事务 & 断电回滚沙盒（必玩！）</button>
          <button class="seg-btn ${state.tab === 'btree' ? 'active' : ''}" data-tab="btree">2. B+ 树索引 vs 全表扫描竞速</button>
        </div>
      </div>

      ${state.tab === 'acid' ? `
      <div class="lab-grid-2">
        <div class="lab-box">
          <div class="lab-box-title">
            <span>模拟转账 / 临床双表联动更新</span>
            <span class="mono" style="color:${corrupted ? '#ef4444' : '#10b981'}">总守恒校验: ${totalSum} ${corrupted ? '❌ 账平不了!' : '✓'}</span>
          </div>
          <div class="control-row">
            <div class="seg-group">
              <button class="seg-btn ${state.useAcid ? 'active' : ''}" data-acid="1">🛡️ 开启 ACID 事务 (WAL)</button>
              <button class="seg-btn ${!state.useAcid ? 'active' : ''}" data-acid="0">⚠️ 无事务裸写文件</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0">
            <div style="padding:12px;border-radius:11px;background:var(--bg-code);border:1.5px solid ${state.srcBal !== 1000 ? '#f59e0b' : 'var(--border-subtle)'}">
              <div style="font-size:11px;color:var(--text-muted)">账户 A / 主病例表</div>
              <div class="mono" style="font-size:24px;font-weight:750;margin-top:2px">${state.srcBal}</div>
            </div>
            <div style="padding:12px;border-radius:11px;background:var(--bg-code);border:1.5px solid ${state.dstBal !== 500 ? '#10b981' : 'var(--border-subtle)'}">
              <div style="font-size:11px;color:var(--text-muted)">账户 B / 关联明细表</div>
              <div class="mono" style="font-size:24px;font-weight:750;margin-top:2px">${state.dstBal}</div>
            </div>
          </div>

          <div class="control-row" style="margin:0">
            ${state.txStep === 0 ? `<button class="btn btn-sm btn-primary" id="db-start">▶ 第 1 步：开始事务（A 扣 300）</button>` : ''}
            ${state.txStep === 1 ? `
              <button class="btn btn-sm btn-primary" id="db-finish">✓ 第 2 步：B 加 300 并提交</button>
              <button class="btn btn-sm" id="db-crash" style="border-color:#ef4444;color:#f87171">⚡ 趁现在拔电源！（模拟崩溃）</button>
            ` : ''}
            ${state.txStep === 2 && state.useAcid ? `<button class="btn btn-sm btn-primary" id="db-finish">🔄 重启数据库（WAL 自动回滚）</button>` : ''}
            ${state.txStep !== 0 ? `<button class="btn btn-sm btn-ghost" id="db-reset">复位账户</button>` : ''}
          </div>
        </div>

        <div class="lab-box">
          <div class="lab-box-title"><span>数据库引擎内部日志（WAL / Disk Trace）</span></div>
          <div class="code-block" style="min-height:142px;display:flex;flex-direction:column;gap:5px">
            ${state.walLog.map(line => `<div style="color:${line.includes('❌') || line.includes('BOOM') ? '#f87171' : line.includes('✅') ? '#10b981' : 'var(--text-secondary)'}">${line}</div>`).join("")}
          </div>
        </div>
      </div>
      ` : `
      <div class="lab-box">
        <div class="lab-box-title">
          <span>病例表规模：<strong class="mono" style="color:var(--accent)">${totalRows.toLocaleString()} 行</strong></span>
          <span class="mono" style="color:#10b981">B+ 树加速比：快约 ${speedup.toLocaleString()} 倍</span>
        </div>
        <div class="control-row">
          <span style="font-size:12.5px">拖动调整数据表行数：</span>
          <input type="range" min="3" max="8" step="1" value="${state.rowsPower}" id="db-rows" style="width:200px">
          <span class="mono" style="font-size:12px;color:var(--text-muted)">10^${state.rowsPower} 行</span>
        </div>
        <div class="lab-grid-2">
          <div style="padding:13px;border-radius:11px;background:var(--bg-code);border:1px solid rgba(239,68,68,0.35)">
            <div style="font-size:12px;color:#f87171;font-weight:700">无索引：全表扫描 (Full Table Scan)</div>
            <div class="mono" style="font-size:22px;font-weight:750;margin:6px 0">${fullScanIO.toLocaleString()} 次磁盘页 I/O</div>
            <div class="bar-meter"><div class="bar-meter-fill" style="width:100%;background:#ef4444"></div></div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:6px">像把百万行 Excel/CSV 从头翻到尾，耗时随数据量线性暴涨 O(N)。</div>
          </div>
          <div style="padding:13px;border-radius:11px;background:var(--bg-code);border:1px solid rgba(16,185,129,0.45)">
            <div style="font-size:12px;color:#10b981;font-weight:700">有主键索引：B+ 树查找 (Index Scan)</div>
            <div class="mono" style="font-size:22px;font-weight:750;margin:6px 0">${btreeDepth} 次磁盘页 I/O</div>
            <div class="bar-meter"><div class="bar-meter-fill" style="width:${Math.max(3, Math.round(btreeDepth / Math.max(10, fullScanIO) * 100))}%;background:#10b981"></div></div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:6px">根节点 → 分支节点 → 叶子节点，哪怕 1 亿行也只要 4 次跳跃！</div>
          </div>
        </div>
      </div>
      `}
    `;

    el.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => update({ tab: b.dataset.tab }));
    el.querySelectorAll('[data-acid]').forEach(b => b.onclick = () => update({
      useAcid: b.dataset.acid === "1", srcBal: 1000, dstBal: 500, txStep: 0,
      walLog: [b.dataset.acid === "1" ? "[READY] 已开启 ACID + WAL 保护" : "[READY] 已切换为无事务裸写模式"]
    }));
    const sBtn = el.querySelector('#db-start'); if (sBtn) sBtn.onclick = startTx;
    const cBtn = el.querySelector('#db-crash'); if (cBtn) cBtn.onclick = crashMidway;
    const fBtn = el.querySelector('#db-finish'); if (fBtn) fBtn.onclick = finishOrRecover;
    const rBtn = el.querySelector('#db-reset'); if (rBtn) rBtn.onclick = resetTx;
    const rows = el.querySelector('#db-rows'); if (rows) rows.oninput = () => update({ rowsPower: Number(rows.value) });
  }
};

/* --------------------------------------------------------------------------
   L10: LLM Tokenizer + Self-Attention + Temperature Softmax + Agent Loop
   -------------------------------------------------------------------------- */
const ATTN_TOKENS = ["患者", "术后", "第3天", "出现", "发热", "，", "建议", "查", "血常规"];
const ATTN_MATRIX = {
  0: [0.22, 0.25, 0.06, 0.08, 0.22, 0.01, 0.04, 0.03, 0.09],
  1: [0.18, 0.26, 0.19, 0.05, 0.20, 0.01, 0.02, 0.02, 0.07],
  2: [0.06, 0.38, 0.24, 0.08, 0.16, 0.01, 0.02, 0.01, 0.04],
  3: [0.12, 0.14, 0.10, 0.20, 0.34, 0.01, 0.03, 0.02, 0.04],
  4: [0.14, 0.31, 0.12, 0.06, 0.15, 0.01, 0.04, 0.04, 0.13],
  5: [0.10, 0.10, 0.10, 0.10, 0.25, 0.15, 0.10, 0.05, 0.05],
  6: [0.08, 0.12, 0.04, 0.04, 0.24, 0.02, 0.14, 0.12, 0.20],
  7: [0.05, 0.08, 0.03, 0.03, 0.22, 0.01, 0.12, 0.16, 0.30],
  8: [0.11, 0.24, 0.08, 0.04, 0.33, 0.01, 0.04, 0.06, 0.09]
};

const NEXT_CANDIDATES = [
  { tok: "血常规", logit: 4.8 },
  { tok: "CRP/降钙素原", logit: 4.1 },
  { tok: "伤口渗液", logit: 3.3 },
  { tok: "体温曲线", logit: 2.5 },
  { tok: "喝杯奶茶", logit: 0.4 }
];

const AGENT_STAGES = [
  { role: "1. 用户输入", badge: "USER", text: "「查一下我病例库里 P042 术后第3天的风险指标」" },
  { role: "2. LLM 决策输出工单", badge: "TOOL_CALL", text: `模型并不直接碰数据库，而是输出 JSON：\n{ "tool": "sql_query", "args": { "patient_id": "P042", "day": 3 } }` },
  { role: "3. 宿主程序执行真实代码", badge: "L1–L9 EXEC", text: "宿主程序走 OS → 网络 → PostgreSQL B+树索引查出真实行：\n{ \"temp_c\": 38.6, \"wbc\": 13.4, \"wound\": \"轻度红肿\" }" },
  { role: "4. 结果回填 LLM 生成回答", badge: "FINAL ANSWER", text: "模型看到真实化验数据（锚定事实、告别幻觉），输出结构化临床提示并提醒由主管医生复核。" }
];

window.CS_LABS[10] = {
  defaultState: () => ({ tab: "softmax", temp: 0.4, sampled: "", attnIdx: 4, agentStep: 0 }),
  render(el, state, update) {
    // Compute real Softmax(logit / T)
    const T = Math.max(0.05, state.temp);
    const maxL = Math.max(...NEXT_CANDIDATES.map(c => c.logit / T));
    const exps = NEXT_CANDIDATES.map(c => Math.exp(c.logit / T - maxL));
    const sumExp = exps.reduce((a, b) => a + b, 0);
    const probs = NEXT_CANDIDATES.map((c, i) => ({ ...c, p: exps[i] / sumExp }));

    const doSample = () => {
      let r = Math.random(), acc = 0, pick = probs[0].tok;
      for (const item of probs) {
        acc += item.p;
        if (r <= acc) { pick = item.tok; break; }
      }
      update({ sampled: pick });
    };

    const weights = ATTN_MATRIX[state.attnIdx];

    el.innerHTML = `
      <div class="control-row">
        <div class="seg-group">
          <button class="seg-btn ${state.tab === 'softmax' ? 'active' : ''}" data-tab="softmax">1. Next-Token & Temperature 采样</button>
          <button class="seg-btn ${state.tab === 'attn' ? 'active' : ''}" data-tab="attn">2. Self-Attention 注意力热力</button>
          <button class="seg-btn ${state.tab === 'agent' ? 'active' : ''}" data-tab="agent">3. Agent 工具调用闭环</button>
        </div>
      </div>

      ${state.tab === 'softmax' ? `
      <div class="lab-box">
        <div class="lab-box-title">
          <span>上下文：「骨科患者术后第3天突发高热，优先检查 ___」</span>
          <span class="mono" style="color:var(--accent)">Temperature T = ${state.temp.toFixed(2)}</span>
        </div>
        <div class="control-row" style="justify-content:space-between">
          <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:220px">
            <span style="font-size:12px">严谨 (0.1)</span>
            <input type="range" min="0.1" max="1.8" step="0.05" value="${state.temp}" id="l10-t" style="flex:1">
            <span style="font-size:12px">发散/胡言 (1.8)</span>
          </div>
          <button class="btn btn-sm btn-primary" id="l10-sample">🎲 按当前概率采样一个词</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
          ${probs.map(item => `
            <div style="display:grid;grid-template-columns:125px 1fr 56px;align-items:center;gap:10px">
              <span class="mono" style="font-size:12.5px;font-weight:${item.tok === state.sampled ? '750' : '500'};color:${item.tok === state.sampled ? 'var(--accent)' : 'var(--text-primary)'}">${item.tok}</span>
              <div class="bar-meter"><div class="bar-meter-fill" style="width:${(item.p * 100).toFixed(1)}%"></div></div>
              <span class="mono" style="font-size:12px;text-align:right">${(item.p * 100).toFixed(1)}%</span>
            </div>
          `).join("")}
        </div>
        <div style="margin-top:11px;font-size:12.5px;color:var(--text-secondary)">
          ${state.sampled ? `🎯 刚刚采样命中：<strong style="color:var(--accent)">「${state.sampled}」</strong> —— 试试把 T 拉到 1.8，看「喝杯奶茶」这种离谱词的概率如何飙升！` : '拖动 Temperature 滑块观察 Softmax(logit / T) 如何实时重塑概率分布。'}
        </div>
      </div>
      ` : state.tab === 'attn' ? `
      <div class="lab-box">
        <div class="lab-box-title"><span>点击任意 Token，查看它最「关注」句子里的哪些词</span><span class="mono">当前 Query:「${ATTN_TOKENS[state.attnIdx]}」</span></div>
        <div style="margin:8px 0 14px">
          ${ATTN_TOKENS.map((t, i) => `
            <button class="attn-word ${i === state.attnIdx ? 'selected' : ''}" data-ai="${i}" style="box-shadow:inset 0 -3px 0 rgba(20,184,166,${Math.min(1, weights[i] * 3).toFixed(2)})">
              ${t} <span class="mono" style="font-size:10.5px;opacity:0.75">${Math.round(weights[i] * 100)}%</span>
            </button>
          `).join("")}
        </div>
        <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.65">
          例如选中<strong>「血常规」</strong>或<strong>「发热」</strong>时，模型自动把最高注意力权重投向<strong>「术后」</strong>与<strong>「发热」</strong>——这就是 Transformer 能跨越词距理解临床因果上下文的数学核心（全部由 GPU 矩阵乘法在底层的 L1–L4 上完成）。
        </div>
      </div>
      ` : `
      <div class="lab-box">
        <div class="lab-box-title">
          <span>揭秘 AI Agent（为什么 AI 助手能真干活？）</span>
          <button class="btn btn-sm btn-primary" id="l10-next">▶ 推进下一步 (${state.agentStep + 1}/4)</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:8px">
          ${AGENT_STAGES.map((st, idx) => `
            <div data-as="${idx}" style="padding:12px;border-radius:11px;cursor:pointer;background:${idx === state.agentStep ? 'rgba(var(--accent-rgb),0.14)' : 'var(--bg-code)'};border:1.5px solid ${idx === state.agentStep ? 'var(--accent)' : 'var(--border-subtle)'};opacity:${idx <= state.agentStep ? '1' : '0.45'};transition:all 0.2s">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <strong style="font-size:12.5px">${st.role}</strong>
                <span class="mono" style="font-size:10px;color:var(--accent)">${st.badge}</span>
              </div>
              <pre style="margin:0;white-space:pre-wrap;font-family:var(--font-sans);font-size:12px;color:var(--text-secondary);line-height:1.55">${st.text}</pre>
            </div>
          `).join("")}
        </div>
      </div>
      `}
    `;

    el.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => update({ tab: b.dataset.tab }));
    const tSlider = el.querySelector('#l10-t'); if (tSlider) tSlider.oninput = () => update({ temp: parseFloat(tSlider.value) });
    const sampBtn = el.querySelector('#l10-sample'); if (sampBtn) sampBtn.onclick = doSample;
    el.querySelectorAll('[data-ai]').forEach(b => b.onclick = () => update({ attnIdx: Number(b.dataset.ai) }));
    const nextBtn = el.querySelector('#l10-next'); if (nextBtn) nextBtn.onclick = () => update({ agentStep: (state.agentStep + 1) % 4 });
    el.querySelectorAll('[data-as]').forEach(card => card.onclick = () => update({ agentStep: Number(card.dataset.as) }));
  }
};
