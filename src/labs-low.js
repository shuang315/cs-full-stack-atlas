/* ==========================================================================
   Interactive Micro-Labs: Layers 1 to 7 (Silicon -> Operating System)
   All labs persist state via callbacks and support instant 1-click Reset.
   ========================================================================== */

const escHtml = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));

window.CS_LABS = window.CS_LABS || {};

/* --------------------------------------------------------------------------
   L01: MOSFET Gate Threshold & CMOS NOT/NAND Live Circuit Lab
   -------------------------------------------------------------------------- */
window.CS_LABS[1] = {
  defaultState: () => ({ vGate: 4.2, noise: 0.3, cmosA: 1, cmosB: 1, mode: "mosfet" }),
  render(el, state, update) {
    const noisyV = Math.max(0, Math.min(5, +(state.vGate + (Math.sin(state.vGate * 13) * state.noise)).toFixed(2)));
    const isHigh = noisyV >= 3.0;
    const isLow = noisyV <= 1.5;
    const logicState = isHigh ? "1 (HIGH)" : isLow ? "0 (LOW)" : "⚠ 不确定禁区";
    const channelOpacity = Math.max(0.06, Math.min(1, (noisyV - 1.2) / 2.2));
    const currentFlow = isHigh ? 1 : 0;

    // CMOS NAND truth
    const nandOut = (state.cmosA && state.cmosB) ? 0 : 1;
    const notOut = state.cmosA ? 0 : 1;

    el.innerHTML = `
      <div class="control-row">
        <div class="seg-group">
          <button class="seg-btn ${state.mode === 'mosfet' ? 'active' : ''}" data-act="mode" data-val="mosfet">1. MOSFET 物理开关 & 抗噪阈值</button>
          <button class="seg-btn ${state.mode === 'cmos' ? 'active' : ''}" data-act="mode" data-val="cmos">2. CMOS 晶体管拼出逻辑门</button>
        </div>
      </div>

      ${state.mode === 'mosfet' ? `
      <div class="lab-grid-2">
        <div class="lab-box">
          <div class="lab-box-title"><span>N-MOS 晶体管剖面（实时导电沟道）</span><span class="mono" style="color:${isHigh ? '#10b981' : isLow ? '#94a3b8' : '#f59e0b'}">${logicState}</span></div>
          <svg viewBox="0 0 380 210" style="width:100%;height:auto;display:block;border-radius:10px;background:var(--bg-code);border:1px solid var(--border-subtle)">
            <!-- Silicon P-Substrate -->
            <rect x="24" y="102" width="332" height="86" rx="8" fill="rgba(148,163,184,0.12)" stroke="rgba(148,163,184,0.3)"/>
            <text x="190" y="174" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)">P-Type Silicon Substrate (硅基底)</text>
            <!-- Source & Drain N+ Wells -->
            <rect x="44" y="102" width="76" height="44" rx="5" fill="rgba(59,130,246,0.28)" stroke="#3b82f6"/>
            <text x="82" y="128" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">Source (N+)</text>
            <rect x="260" y="102" width="76" height="44" rx="5" fill="rgba(59,130,246,0.28)" stroke="#3b82f6"/>
            <text x="298" y="128" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">Drain (N+)</text>
            <!-- Oxide Insulator -->
            <rect x="120" y="88" width="140" height="14" fill="rgba(245,158,11,0.25)" stroke="rgba(245,158,11,0.6)"/>
            <text x="190" y="99" text-anchor="middle" fill="#f59e0b" font-size="9.5" font-family="var(--font-mono)">SiO₂ 绝缘层</text>
            <!-- Metal Gate -->
            <rect x="132" y="62" width="116" height="26" rx="5" fill="${isHigh ? 'rgba(245,158,11,0.35)' : 'rgba(148,163,184,0.2)'}" stroke="${isHigh ? '#f59e0b' : '#64748b'}" stroke-width="1.5"/>
            <text x="190" y="79" text-anchor="middle" fill="var(--text-primary)" font-size="11.5" font-weight="700" font-family="var(--font-mono)">Gate: ${noisyV.toFixed(2)}V</text>
            <line x1="190" y1="22" x2="190" y2="62" stroke="${isHigh ? '#f59e0b' : '#64748b'}" stroke-width="2.5"/>
            <circle cx="190" cy="22" r="5" fill="${isHigh ? '#f59e0b' : '#64748b'}"/>
            <!-- Electron Channel -->
            <rect x="120" y="103" width="140" height="20" fill="rgba(16,185,129,${channelOpacity.toFixed(2)})"/>
            ${currentFlow ? `
              <line x1="116" y1="113" x2="264" y2="113" stroke="#34d399" stroke-width="3" stroke-dasharray="8 6">
                <animate attributeName="stroke-dashoffset" from="28" to="0" dur="0.55s" repeatCount="indefinite"/>
              </line>
              <text x="190" y="142" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">⚡ 电子沟道导通 → 电流畅通 (ON)</text>
            ` : `
              <text x="190" y="142" text-anchor="middle" fill="var(--text-muted)" font-size="11">${isLow ? '⛔ 沟道截止 → 无电流 (OFF)' : '⚠ 阈值边界：不稳定半导通区'}</text>
            `}
          </svg>
        </div>

        <div class="lab-box">
          <div class="lab-box-title"><span>输入电压 & 模拟噪声实验</span><span class="mono">V_actual = ${noisyV.toFixed(2)}V</span></div>
          <div style="display:flex;flex-direction:column;gap:14px">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px">
                <span>栅极控制电压 (Gate Voltage)</span>
                <strong class="mono">${state.vGate.toFixed(2)} V</strong>
              </div>
              <input type="range" min="0" max="5" step="0.1" value="${state.vGate}" data-range="vGate" style="width:100%">
              <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:3px" class="mono">
                <span>0V (逻辑0)</span><span>1.5V 阈值</span><span>3.0V 阈值</span><span>5.0V (逻辑1)</span>
              </div>
            </div>

            <div>
              <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:5px">
                <span>叠加环境电磁干扰噪声 (±V)</span>
                <strong class="mono">±${state.noise.toFixed(2)} V</strong>
              </div>
              <input type="range" min="0" max="1.2" step="0.1" value="${state.noise}" data-range="noise" style="width:100%">
            </div>

            <!-- Voltage Band Meter -->
            <div style="padding:11px;border-radius:10px;background:var(--bg-code);border:1px solid var(--border-subtle)">
              <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:7px">抗噪电压分区（把滑块停在 4.2V 并拉大噪声，观察为何仍稳定输出 1）</div>
              <div style="position:relative;height:22px;border-radius:7px;overflow:hidden;display:flex;font-size:10px;font-weight:700" class="mono">
                <div style="width:30%;background:rgba(148,163,184,0.28);display:grid;place-items:center">0 区 (≤1.5V)</div>
                <div style="width:30%;background:rgba(245,158,11,0.22);color:#f59e0b;display:grid;place-items:center">禁区</div>
                <div style="width:40%;background:rgba(16,185,129,0.25);color:#10b981;display:grid;place-items:center">1 区 (≥3.0V)</div>
                <div style="position:absolute;top:0;bottom:0;left:${(noisyV / 5) * 100}%;width:3px;background:#fff;box-shadow:0 0 8px #fff;transform:translateX(-50%);transition:left 0.12s"></div>
              </div>
            </div>

            <div class="control-row" style="margin:0">
              <button class="btn btn-sm btn-ghost" data-preset="0.4">测试低电平 (0.4V)</button>
              <button class="btn btn-sm btn-ghost" data-preset="2.2">故意踩进禁区 (2.2V)</button>
              <button class="btn btn-sm btn-ghost" data-preset="4.5">测试高电平 (4.5V)</button>
            </div>
          </div>
        </div>
      </div>
      ` : `
      <div class="lab-grid-2">
        <div class="lab-box">
          <div class="lab-box-title"><span>CMOS 互补开关输入控制</span><span class="mono">仅需 4 颗晶体管 = 万能 NAND 门</span></div>
          <div class="control-row">
            <button class="bit-btn ${state.cmosA ? 'on' : ''}" data-toggle="cmosA" style="width:92px;font-size:15px">A = ${state.cmosA}</button>
            <button class="bit-btn ${state.cmosB ? 'on' : ''}" data-toggle="cmosB" style="width:92px;font-size:15px">B = ${state.cmosB}</button>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
            <div style="padding:12px;border-radius:10px;background:var(--bg-code);border:1px solid var(--border-subtle)">
              <div style="font-size:11px;color:var(--text-muted)">CMOS NOT (2 颗晶体管)</div>
              <div class="mono" style="font-size:20px;font-weight:700;margin-top:4px;color:${notOut ? '#10b981' : '#94a3b8'}">NOT(A) = ${notOut}</div>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:4px">P-MOS ${state.cmosA ? '断开' : '导通接 VDD'} · N-MOS ${state.cmosA ? '导通接地' : '断开'}</div>
            </div>
            <div style="padding:12px;border-radius:10px;background:var(--bg-code);border:1px solid var(--border-subtle)">
              <div style="font-size:11px;color:var(--text-muted)">CMOS NAND (4 颗晶体管)</div>
              <div class="mono" style="font-size:20px;font-weight:700;margin-top:4px;color:${nandOut ? '#10b981' : '#ef4444'}">NAND(A,B) = ${nandOut}</div>
              <div style="font-size:11.5px;color:var(--text-secondary);margin-top:4px">${state.cmosA && state.cmosB ? '下方两颗 N-MOS 同时导通 → 拉低接地 (0)' : '至少一颗 P-MOS 导通 → 上拉至 VDD (1)'}</div>
            </div>
          </div>
        </div>
        <div class="lab-box">
          <div class="lab-box-title"><span>为什么 NAND 被称为「数字宇宙的乐高积木」？</span></div>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.7">
            只需要 <strong>4 颗 CMOS 晶体管</strong>就能做出一个 <strong>NAND（与非门）</strong>。数学上可以证明：<strong>所有</strong>逻辑门（NOT / AND / OR / XOR）、加法器、触发器、乃至整颗百亿晶体管 CPU，全都可以只用 NAND 门组合搭建出来！
          </p>
          <div class="code-block" style="margin-top:10px">
            <div>NOT(A)   = NAND(A, A) = <strong style="color:var(--accent)">${notOut}</strong></div>
            <div>AND(A,B) = NOT(NAND(A, B)) = <strong style="color:var(--accent)">${state.cmosA & state.cmosB}</strong></div>
            <div>OR(A,B)  = NAND(NOT(A), NOT(B)) = <strong style="color:var(--accent)">${state.cmosA | state.cmosB}</strong></div>
          </div>
        </div>
      </div>
      `}
    `;

    el.querySelectorAll('[data-act="mode"]').forEach(b => b.onclick = () => update({ mode: b.dataset.val }));
    el.querySelectorAll('[data-range]').forEach(inp => inp.oninput = () => update({ [inp.dataset.range]: parseFloat(inp.value) }));
    el.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => update({ vGate: parseFloat(b.dataset.preset) }));
    el.querySelectorAll('[data-toggle]').forEach(b => b.onclick = () => update({ [b.dataset.toggle]: state[b.dataset.toggle] ? 0 : 1 }));
  }
};

/* --------------------------------------------------------------------------
   L02: 8-bit Universal Binary Decoder (Same Bits, 4 Interpretations!)
   -------------------------------------------------------------------------- */
window.CS_LABS[2] = {
  defaultState: () => ({ value: 13 }), // Preloaded with 13 = 00001101 (user's Feynman checkpoint!)
  render(el, state, update) {
    const val = state.value & 0xff;
    const bits = val.toString(2).padStart(8, "0").split("").map(Number);
    const signed = val >= 128 ? val - 256 : val;
    const asciiChar = (val >= 32 && val <= 126) ? `'${String.fromCharCode(val)}'` : (val === 13 ? "CR (回车控制符)" : "不可见控制符");
    const hex = "0x" + val.toString(16).toUpperCase().padStart(2, "0");

    // Interpret 8-bit as 3-3-2 RGB color AND 8-bit Grayscale (like medical X-ray pixel!)
    const r = Math.round(((val >> 5) & 7) * 255 / 7);
    const g = Math.round(((val >> 2) & 7) * 255 / 7);
    const b = Math.round((val & 3) * 255 / 3);
    const gray = val;

    const terms = [];
    bits.forEach((bit, idx) => {
      if (bit) terms.push(`2^${7 - idx}(${1 << (7 - idx)})`);
    });

    el.innerHTML = `
      <div class="lab-box" style="margin-bottom:14px">
        <div class="lab-box-title">
          <span>点击任意比特位翻转 0 ↔ 1（实时观察同一串比特的 4 种含义）</span>
          <span class="mono" style="color:var(--accent)">BIN ${bits.join("")} · HEX ${hex}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
          <div class="bit-row">
            ${bits.map((bit, i) => `
              <div class="bit-cell">
                <button class="bit-btn ${bit ? 'on' : ''}" data-bit="${7 - i}">${bit}</button>
                <span class="bit-weight">${1 << (7 - i)}</span>
              </div>
            `).join("")}
          </div>
          <div class="control-row" style="margin:0">
            <button class="btn btn-sm btn-ghost" data-set="13">13 (你的费曼例题)</button>
            <button class="btn btn-sm btn-ghost" data-set="65">65 (字母 'A')</button>
            <button class="btn btn-sm btn-ghost" data-set="200">200 (补码=-56)</button>
            <button class="btn btn-sm btn-ghost" data-set="255">255 (全 1)</button>
          </div>
        </div>
        <div class="mono" style="margin-top:10px;font-size:12px;color:var(--text-secondary)">
          位权展开：${val} = ${terms.length ? terms.join(" + ") : "0"}
        </div>
      </div>

      <div class="lab-grid-2">
        <div class="lab-box">
          <div class="lab-box-title"><span>解释规则 ① 无符号整数 & 有符号补码</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div style="padding:10px;border-radius:10px;background:var(--bg-code)">
              <div style="font-size:11px;color:var(--text-muted)">Unsigned uint8 (0..255)</div>
              <div class="mono" style="font-size:24px;font-weight:750;color:var(--accent)">${val}</div>
            </div>
            <div style="padding:10px;border-radius:10px;background:var(--bg-code)">
              <div style="font-size:11px;color:var(--text-muted)">Signed int8 (-128..127)</div>
              <div class="mono" style="font-size:24px;font-weight:750;color:${signed < 0 ? '#f43f5e' : '#38bdf8'}">${signed}</div>
            </div>
          </div>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:8px">
            最高位（128 位）在补码里代表符号权重 -128：只要翻转最左边那一位，200 立刻变成 -56！
          </div>
        </div>

        <div class="lab-box">
          <div class="lab-box-title"><span>解释规则 ② ASCII 字符表</span></div>
          <div style="display:flex;align-items:center;gap:14px">
            <div class="mono" style="min-width:66px;height:54px;border-radius:12px;background:var(--bg-code);border:1px solid var(--border-medium);display:grid;place-items:center;font-size:24px;font-weight:750;color:var(--accent)">
              ${val >= 32 && val <= 126 ? String.fromCharCode(val) : "∅"}
            </div>
            <div style="font-size:12.5px;color:var(--text-secondary)">
              <div>ASCII 解码结果：<strong class="mono" style="color:var(--text-primary)">${asciiChar}</strong></div>
              <div style="margin-top:4px">试试点 65 ('A')、97 ('a') 或把第 5 位（权重 32）翻转，观察大小写字母只差 1 个比特！</div>
            </div>
          </div>
        </div>

        <div class="lab-box">
          <div class="lab-box-title"><span>解释规则 ③ 医学灰度像素 & 8-bit 彩色像素</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:10px;background:var(--bg-code)">
              <div style="width:40px;height:40px;border-radius:8px;background:rgb(${gray},${gray},${gray});border:1px solid var(--border-medium);flex-shrink:0"></div>
              <div style="font-size:11.5px"><div style="font-weight:700">X 光灰度像素</div><div class="mono" style="color:var(--text-muted)">Luma ${gray}/255</div></div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:10px;background:var(--bg-code)">
              <div style="width:40px;height:40px;border-radius:8px;background:rgb(${r},${g},${b});border:1px solid var(--border-medium);flex-shrink:0"></div>
              <div style="font-size:11.5px"><div style="font-weight:700">RGB332 像素</div><div class="mono" style="color:var(--text-muted)">(${r},${g},${b})</div></div>
            </div>
          </div>
        </div>

        <div class="lab-box">
          <div class="lab-box-title"><span>解释规则 ④ 音频 PCM 振幅采样点</span></div>
          <div style="display:flex;align-items:center;gap:12px">
            <svg viewBox="0 0 180 56" style="width:180px;height:56px;background:var(--bg-code);border-radius:9px;border:1px solid var(--border-subtle);flex-shrink:0">
              <line x1="0" y1="28" x2="180" y2="28" stroke="var(--border-medium)" stroke-dasharray="3 3"/>
              <path d="M0 28 Q 22 ${28 - (val-128)/6}, 45 28 T 90 28 T 135 28 T 180 28" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
              <circle cx="22" cy="${28 - (val-128)/6}" r="4.5" fill="var(--accent)"/>
            </svg>
            <div style="font-size:12px;color:var(--text-secondary)">
              在音频文件里，这个字节表示某 1/44100 秒时刻扬声器振膜的位置：<strong class="mono">${Math.round((val - 128) / 1.28)}%</strong> 振幅偏移。
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-bit]').forEach(btn => {
      btn.onclick = () => update({ value: val ^ (1 << Number(btn.dataset.bit)) });
    });
    el.querySelectorAll('[data-set]').forEach(btn => {
      btn.onclick = () => update({ value: Number(btn.dataset.set) });
    });
  }
};

/* --------------------------------------------------------------------------
   L03: Interactive Half/Full Adder & 4-bit Ripple-Carry Adder Circuit
   -------------------------------------------------------------------------- */
window.CS_LABS[3] = {
  defaultState: () => ({ a: 7, b: 6, cin: 0 }),
  render(el, state, update) {
    const a = state.a & 15;
    const b = state.b & 15;
    let carry = state.cin ? 1 : 0;
    const stages = [];
    for (let i = 0; i < 4; i++) {
      const ai = (a >> i) & 1;
      const bi = (b >> i) & 1;
      const xor1 = ai ^ bi;
      const sum = xor1 ^ carry;
      const cout = (ai & bi) | (xor1 & carry);
      stages.push({ bit: i, ai, bi, cin: carry, xor1, sum, cout });
      carry = cout;
    }
    const result4 = stages.reduce((acc, s) => acc + (s.sum << s.bit), 0);
    const total = a + b + (state.cin ? 1 : 0);
    const overflow = carry === 1;

    el.innerHTML = `
      <div class="lab-grid-2" style="margin-bottom:14px">
        <div class="lab-box">
          <div class="lab-box-title"><span>输入 A（4-bit 无符号整数）</span><span class="mono" style="color:var(--accent)">${a} = ${a.toString(2).padStart(4,'0')}₂</span></div>
          <div class="bit-row">
            ${[3,2,1,0].map(i => `
              <div class="bit-cell">
                <button class="bit-btn ${(a>>i)&1 ? 'on' : ''}" data-flip="a" data-bit="${i}">${(a>>i)&1}</button>
                <span class="bit-weight">A${i}(${1<<i})</span>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="lab-box">
          <div class="lab-box-title"><span>输入 B（4-bit 无符号整数）</span><span class="mono" style="color:var(--accent)">${b} = ${b.toString(2).padStart(4,'0')}₂</span></div>
          <div class="bit-row">
            ${[3,2,1,0].map(i => `
              <div class="bit-cell">
                <button class="bit-btn ${(b>>i)&1 ? 'on' : ''}" data-flip="b" data-bit="${i}">${(b>>i)&1}</button>
                <span class="bit-weight">B${i}(${1<<i})</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="lab-box">
        <div class="lab-box-title">
          <span>4-bit 行波进位加法器（从右往左看进位 C 像波浪一样传导！）</span>
          <span class="mono" style="color:${overflow ? '#ef4444' : '#10b981'}">
            ${a} + ${b}${state.cin ? ' + 1(Cin)' : ''} = ${total} ${overflow ? '⚠ 溢出! 4-bit 截断为 ' + result4 : '✓ 无溢出'}
          </span>
        </div>

        <div style="display:grid;grid-template-columns:repeat(4, minmax(0,1fr));gap:10px;margin-top:8px">
          ${[3,2,1,0].map(i => {
            const s = stages[i];
            return `
              <div style="padding:12px;border-radius:12px;background:var(--bg-code);border:1.5px solid ${s.cout ? 'var(--accent)' : 'var(--border-subtle)'};position:relative">
                <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted)" class="mono">
                  <span>FA #${i} (2^${i})</span>
                  <span style="color:${s.cin ? '#f59e0b' : 'var(--text-muted)'}">Cin=${s.cin}</span>
                </div>
                <div class="mono" style="margin:8px 0;font-size:12.5px;line-height:1.7">
                  <div>A${i}=${s.ai}, B${i}=${s.bi}</div>
                  <div>XOR: ${s.ai}⊕${s.bi} = <strong>${s.xor1}</strong></div>
                  <div>和 S${i} = ${s.xor1}⊕${s.cin} = <strong style="color:${s.sum ? '#10b981' : 'var(--text-secondary)'};font-size:15px">${s.sum}</strong></div>
                </div>
                <div class="mono" style="padding:4px 8px;border-radius:7px;font-size:11px;background:${s.cout ? 'rgba(239,68,68,0.18)' : 'var(--bg-surface)'};color:${s.cout ? '#f87171' : 'var(--text-muted)'}">
                  ← 进位 Cout = ${s.cout}
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="control-row" style="margin-top:14px;margin-bottom:0;justify-content:space-between">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-sm btn-ghost" data-pair="7,6">7 + 6 = 13</button>
            <button class="btn btn-sm btn-ghost" data-pair="15,1">15 + 1 (多米诺骨牌溢出!)</button>
            <button class="btn btn-sm btn-ghost" data-pair="5,10">5 + 10 = 15 (零进位)</button>
          </div>
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;cursor:pointer">
            <input type="checkbox" id="l3-cin" ${state.cin ? 'checked' : ''}> 初始进位 Cin = 1
          </label>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-flip]').forEach(btn => {
      btn.onclick = () => {
        const key = btn.dataset.flip;
        update({ [key]: state[key] ^ (1 << Number(btn.dataset.bit)) });
      };
    });
    el.querySelectorAll('[data-pair]').forEach(btn => {
      btn.onclick = () => {
        const [na, nb] = btn.dataset.pair.split(',').map(Number);
        update({ a: na, b: nb, cin: 0 });
      };
    });
    const cinBox = el.querySelector('#l3-cin');
    if (cinBox) cinBox.onchange = () => update({ cin: cinBox.checked ? 1 : 0 });
  }
};

/* --------------------------------------------------------------------------
   L04: Step-by-Step Mini CPU (Fetch-Decode-Execute) + Memory Speed Telescope
   -------------------------------------------------------------------------- */
const CPU_PROGRAMS = {
  add: {
    name: "计算 7 + 6 并存入 RAM[15]",
    code: [
      { op: "LOAD", arg: 12, text: "LOAD [12] → ACC" },
      { op: "ADD",  arg: 13, text: "ADD  [13] → ACC" },
      { op: "STORE",arg: 15, text: "STORE ACC → [15]" },
      { op: "HALT", arg: 0,  text: "HALT (停机)" }
    ],
    ram: { 12: 7, 13: 6, 15: 0 }
  },
  loop: {
    name: "循环累加 1 + 2 + 3 + 4",
    code: [
      { op: "LOAD", arg: 12, text: "LOAD [12](sum) → ACC" },
      { op: "ADD",  arg: 13, text: "ADD  [13](i)   → ACC" },
      { op: "STORE",arg: 12, text: "STORE ACC → [12](sum)" },
      { op: "DEC",  arg: 13, text: "DEC  [13](i--)" },
      { op: "JNZ",  arg: 0,  text: "JNZ  [13]>0 跳回 PC=0" },
      { op: "HALT", arg: 0,  text: "HALT (结果在 RAM[12])" }
    ],
    ram: { 12: 0, 13: 4 }
  }
};

window.CS_LABS[4] = {
  defaultState: () => ({
    prog: "add", pc: 0, acc: 0, ir: "待取指", phase: "FETCH",
    halted: false, cycles: 0, lastMem: -1,
    ram: Array.from({ length: 16 }, (_, i) => (CPU_PROGRAMS.add.ram[i] ?? 0)),
    log: "点击「单步推进」观察 CPU 的 Fetch → Decode → Execute 三拍循环。"
  }),
  render(el, state, update) {
    const program = CPU_PROGRAMS[state.prog];

    const stepOnce = () => {
      if (state.halted) return;
      const ram = [...state.ram];
      if (state.phase === "FETCH") {
        const inst = program.code[state.pc] || { op: "HALT", arg: 0, text: "HALT" };
        update({
          ir: inst.text,
          phase: "DECODE",
          lastMem: state.pc,
          log: `[FETCH] 从指令区 PC=${state.pc} 取出指令「${inst.text}」装入指令寄存器 IR。`
        });
      } else if (state.phase === "DECODE") {
        const inst = program.code[state.pc] || { op: "HALT", arg: 0, text: "HALT" };
        update({
          phase: "EXECUTE",
          log: `[DECODE] 控制单元译码：操作码=${inst.op}，目标地址/参数=${inst.arg}，准备唤醒 ALU/总线。`
        });
      } else {
        const inst = program.code[state.pc] || { op: "HALT", arg: 0, text: "HALT" };
        let { pc, acc, halted, lastMem } = state;
        let log = "";
        if (inst.op === "LOAD") {
          acc = ram[inst.arg]; lastMem = inst.arg; pc++;
          log = `[EXECUTE] 从 RAM[${inst.arg}] 读取数值 ${acc} 装入累加器 ACC，PC→${pc}。`;
        } else if (inst.op === "ADD") {
          const v = ram[inst.arg]; acc = acc + v; lastMem = inst.arg; pc++;
          log = `[EXECUTE] ALU 计算 ACC + RAM[${inst.arg}](${v}) = ${acc}，写回 ACC，PC→${pc}。`;
        } else if (inst.op === "STORE") {
          ram[inst.arg] = acc; lastMem = inst.arg; pc++;
          log = `[EXECUTE] 将 ACC(${acc}) 写回内存 RAM[${inst.arg}]，PC→${pc}。`;
        } else if (inst.op === "DEC") {
          ram[inst.arg] = Math.max(0, ram[inst.arg] - 1); lastMem = inst.arg; pc++;
          log = `[EXECUTE] ALU 将 RAM[${inst.arg}] 减 1，现为 ${ram[inst.arg]}，PC→${pc}。`;
        } else if (inst.op === "JNZ") {
          lastMem = 13;
          if (ram[13] > 0) { pc = inst.arg; log = `[EXECUTE] 检查 RAM[13]=${ram[13]} ≠ 0，条件跳转生效：PC 重置回 ${pc}！`; }
          else { pc++; log = `[EXECUTE] 检查 RAM[13]=0，退出循环，PC→${pc}。`; }
        } else {
          halted = true;
          log = `[EXECUTE] 收到 HALT 停机指令！程序执行完成，共耗 ${state.cycles + 1} 个指令周期。`;
        }
        update({ pc, acc, ram, halted, lastMem, phase: "FETCH", cycles: state.cycles + 1, log });
      }
    };

    const loadProg = (key) => {
      const p = CPU_PROGRAMS[key];
      update({
        prog: key, pc: 0, acc: 0, ir: "待取指", phase: "FETCH",
        halted: false, cycles: 0, lastMem: -1,
        ram: Array.from({ length: 16 }, (_, i) => (p.ram[i] ?? 0)),
        log: `已加载程序「${p.name}」，点击单步推进开始运行。`
      });
    };

    el.innerHTML = `
      <div class="control-row" style="justify-content:space-between">
        <div class="seg-group">
          <button class="seg-btn ${state.prog === 'add' ? 'active' : ''}" data-prog="add">程序 A：7 + 6</button>
          <button class="seg-btn ${state.prog === 'loop' ? 'active' : ''}" data-prog="loop">程序 B：循环累加 1..4</button>
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-sm btn-primary" id="cpu-step" ${state.halted ? 'disabled' : ''}>▶ 单步推进 (${state.phase})</button>
          <button class="btn btn-sm btn-ghost" id="cpu-reset">重置 CPU</button>
        </div>
      </div>

      <div class="lab-grid-2">
        <div class="lab-box">
          <div class="lab-box-title"><span>CPU 核心寄存器与执行节拍</span><span class="mono">周期: ${state.cycles}</span></div>
          <div class="reg-grid" style="margin-bottom:12px">
            <div class="reg-card ${state.phase === 'FETCH' ? 'active' : ''}">
              <div class="reg-name">PC (程序计数器)</div>
              <div class="reg-val">${state.pc}</div>
            </div>
            <div class="reg-card ${state.phase === 'DECODE' ? 'active' : ''}">
              <div class="reg-name">当前节拍</div>
              <div class="reg-val" style="color:var(--accent);font-size:14px">${state.halted ? 'HALTED' : state.phase}</div>
            </div>
            <div class="reg-card ${state.phase === 'EXECUTE' ? 'active' : ''}">
              <div class="reg-name">ACC (累加寄存器)</div>
              <div class="reg-val" style="color:#38bdf8">${state.acc}</div>
            </div>
          </div>
          <div style="padding:10px 12px;border-radius:10px;background:var(--bg-code);border:1px solid var(--border-subtle);margin-bottom:10px">
            <div class="mono" style="font-size:11px;color:var(--text-muted)">IR (指令寄存器)</div>
            <div class="mono" style="font-size:13.5px;font-weight:700;color:var(--text-primary);margin-top:2px">${state.ir}</div>
          </div>
          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.55;min-height:42px">${state.log}</div>
        </div>

        <div class="lab-box">
          <div class="lab-box-title"><span>指令区 & 16 字节模拟 RAM</span><span class="mono">数据在 [12..15]</span></div>
          <div class="code-block" style="margin-bottom:10px;padding:8px 10px">
            ${program.code.map((c, idx) => `
              <div class="code-line ${idx === state.pc && !state.halted ? 'hl' : ''}">
                <span class="code-ln">${idx}</span>
                <span>${c.text}</span>
              </div>
            `).join("")}
          </div>
          <div class="ram-grid">
            ${state.ram.map((v, i) => `
              <div class="ram-cell ${i === state.lastMem ? 'mem-hl' : ''}">
                <div style="font-size:9.5px;color:var(--text-muted)">[${i}]</div>
                <div style="font-weight:700">${v}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="lab-box" style="margin-top:14px">
        <div class="lab-box-title"><span>存储层级速度望远镜（如果把 L1 缓存 1 ns 放大成人类 1 秒）</span></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px">
          <div style="padding:10px;border-radius:10px;background:var(--bg-code)"><div class="mono" style="font-weight:700;color:#ec4899">寄存器 / L1 Cache</div><div class="mono" style="font-size:12px">~1 ns → <strong>1 秒</strong>（手心拿取）</div></div>
          <div style="padding:10px;border-radius:10px;background:var(--bg-code)"><div class="mono" style="font-weight:700;color:#a855f7">内存 RAM</div><div class="mono" style="font-size:12px">~100 ns → <strong>1.7 分钟</strong>（起身找桌）</div></div>
          <div style="padding:10px;border-radius:10px;background:var(--bg-code)"><div class="mono" style="font-weight:700;color:#3b82f6">NVMe SSD 硬盘</div><div class="mono" style="font-size:12px">~50 µs → <strong>14 小时</strong>（去仓库）</div></div>
          <div style="padding:10px;border-radius:10px;background:var(--bg-code)"><div class="mono" style="font-weight:700;color:#10b981">跨城网络 API</div><div class="mono" style="font-size:12px">~30 ms → <strong>1 年</strong>（跨海邮寄）</div></div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-prog]').forEach(b => b.onclick = () => loadProg(b.dataset.prog));
    const stepBtn = el.querySelector('#cpu-step');
    if (stepBtn) stepBtn.onclick = stepOnce;
    const rstBtn = el.querySelector('#cpu-reset');
    if (rstBtn) rstBtn.onclick = () => loadProg(state.prog);
  }
};

/* --------------------------------------------------------------------------
   L05: Python -> Bytecode -> Machine Code Microscope
   -------------------------------------------------------------------------- */
const CODE_LAYERS = [
  {
    py: "dose_mg = 50",
    bc: "LOAD_CONST 50\nSTORE_NAME 'dose_mg'",
    asm: "MOV QWORD [rbp-8], 50   ; 直接写入栈内存",
    explain: "Python 先创建整数对象 50 并绑定变量名；底层 CPython 解释器实际跑的是编译好的 C 机器指令。"
  },
  {
    py: "total = dose_mg + 25",
    bc: "LOAD_NAME  'dose_mg'\nLOAD_CONST 25\nBINARY_OP  + (ADD)\nSTORE_NAME 'total'",
    asm: "MOV RAX, [rbp-8]\nADD RAX, 25             ; CPU ALU 执行真实加法\nMOV [rbp-16], RAX",
    explain: "CPU 永远看不懂 'dose_mg + 25' 这串字符！只有翻译成 ADD 机器码和二进制数，ALU 才会干活。"
  },
  {
    py: "if total > 60:",
    bc: "LOAD_NAME  'total'\nLOAD_CONST 60\nCOMPARE_OP >\nPOP_JUMP_IF_FALSE -> L5",
    asm: "CMP QWORD [rbp-16], 60  ; 比较并置标志位\nJLE .skip_alert         ; 若 <=60 修改 PC 跳转",
    explain: "高级语言的 if 分支，落到 CPU 底层就是「减法比较标志位 + 条件修改程序计数器 PC」。"
  },
  {
    py: "    alert = 'HIGH_DOSE'",
    bc: "LOAD_CONST 'HIGH_DOSE'\nSTORE_NAME 'alert'",
    asm: "LEA RAX, [rel str_ptr]\nMOV [rbp-24], RAX",
    explain: "字符串常量存在只读数据段，变量里只保存指向它的内存地址指针。"
  }
];

window.CS_LABS[5] = {
  defaultState: () => ({ line: 1, mode: "python" }),
  render(el, state, update) {
    const cur = CODE_LAYERS[state.line];
    el.innerHTML = `
      <div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:12px">
        点击任意一行 Python 代码，透视它如何层层降维成 <strong>CPython 字节码</strong> 与 <strong>x86-64 机器指令</strong>：
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px">
        <div class="lab-box">
          <div class="lab-box-title"><span>① 人类可读：Python 源码</span></div>
          <div class="code-block">
            ${CODE_LAYERS.map((item, idx) => `
              <div class="code-line ${idx === state.line ? 'hl' : ''}" data-line="${idx}">
                <span class="code-ln">${idx + 1}</span>
                <span>${item.py}</span>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="lab-box">
          <div class="lab-box-title"><span>② 虚拟机中间层：CPython 字节码</span></div>
          <pre class="code-block" style="margin:0;color:#c084fc;white-space:pre-wrap">${cur.bc}</pre>
        </div>
        <div class="lab-box">
          <div class="lab-box-title"><span>③ 硬件等价：原生汇编 / 机器指令</span></div>
          <pre class="code-block" style="margin:0;color:#38bdf8;white-space:pre-wrap">${cur.asm}</pre>
        </div>
      </div>

      <div class="lab-box" style="margin-top:12px">
        <div class="lab-box-title"><span>当前行翻译解说 & 编译 vs 解释对比</span></div>
        <p style="font-size:13px;color:var(--text-primary);margin-bottom:10px">${cur.explain}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:12px">
          <div style="padding:10px;border-radius:10px;background:var(--bg-code)">
            <strong style="color:#38bdf8">C / Rust / CUDA（编译型）</strong>
            <div style="color:var(--text-secondary);margin-top:3px">提前一次性编成机器码 → 启动略需编译，运行时 CPU 直接狂飙（适合 PyTorch 底层算子）。</div>
          </div>
          <div style="padding:10px;border-radius:10px;background:var(--bg-code)">
            <strong style="color:#c084fc">Python（解释型 + C 扩展）</strong>
            <div style="color:var(--text-secondary);margin-top:3px">写完即跑、调参极快；循环慢，但调用 NumPy/PyTorch 时直接切入底层编译好的 C++/CUDA 核函数！</div>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-line]').forEach(row => {
      row.onclick = () => update({ line: Number(row.dataset.line) });
    });
  }
};

/* --------------------------------------------------------------------------
   L06: Binary Search Race & Hash Table Collision Lab
   -------------------------------------------------------------------------- */
const SORTED_ARR = [3, 7, 11, 14, 19, 23, 28, 31, 36, 42, 47, 53, 58, 64, 71, 79];

window.CS_LABS[6] = {
  defaultState: () => ({
    tab: "search", target: 58, sorted: true,
    hashMode: "chaining",
    keys: ["case_01", "ct_scan", "mri_09", "patient_a"],
    newKey: "xray_12"
  }),
  render(el, state, update) {
    const arr = state.sorted ? SORTED_ARR : [42, 7, 79, 14, 58, 3, 71, 28, 11, 64, 19, 53, 36, 23, 47, 31];
    // Compute Linear vs Binary search trace
    const linSteps = [];
    for (let i = 0; i < arr.length; i++) {
      linSteps.push(i);
      if (arr[i] === state.target) break;
    }
    const binSteps = [];
    let lo = 0, hi = arr.length - 1, binFound = false;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      binSteps.push(mid);
      if (arr[mid] === state.target) { binFound = true; break; }
      if (arr[mid] < state.target) lo = mid + 1;
      else hi = mid - 1;
    }

    // Simple deterministic hash
    const hashFn = (s) => {
      let h = 0;
      for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 8;
      return h;
    };

    const buckets = Array.from({ length: 8 }, () => []);
    const openSlots = Array(8).fill(null);
    const probeLogs = [];
    state.keys.forEach(k => {
      const h = hashFn(k);
      buckets[h].push(k);
      let idx = h, steps = 0;
      while (openSlots[idx] !== null && steps < 8) { idx = (idx + 1) % 8; steps++; }
      if (steps < 8) openSlots[idx] = { key: k, home: h, probes: steps };
      probeLogs.push({ key: k, home: h, finalIdx: idx, collided: steps > 0 });
    });

    el.innerHTML = `
      <div class="control-row">
        <div class="seg-group">
          <button class="seg-btn ${state.tab === 'search' ? 'active' : ''}" data-tab="search">1. 二分查找 O(log n) vs 线性 O(n)</button>
          <button class="seg-btn ${state.tab === 'hash' ? 'active' : ''}" data-tab="hash">2. 哈希冲突：链地址法 vs 开放寻址法</button>
        </div>
      </div>

      ${state.tab === 'search' ? `
      <div class="lab-box">
        <div class="lab-box-title">
          <span>点击数组中任意数字作为查找目标</span>
          <span class="mono">线性需 <strong style="color:#f59e0b">${linSteps.length} 步</strong> · 二分仅需 <strong style="color:${binFound ? '#10b981' : '#ef4444'}">${binSteps.length} 步 ${binFound ? '✓' : '✗ 无序失效!'}</strong></span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:7px;margin:10px 0">
          ${arr.map((v, idx) => {
            const isTarget = v === state.target;
            const inBin = binSteps.includes(idx);
            return `
              <button data-target="${v}" style="padding:10px 4px;border-radius:10px;border:1.5px solid ${isTarget ? '#10b981' : inBin ? 'var(--accent)' : 'var(--border-subtle)'};background:${isTarget ? 'rgba(16,185,129,0.2)' : inBin ? 'rgba(var(--accent-rgb),0.16)' : 'var(--bg-code)'};color:var(--text-primary);font-family:var(--font-mono);font-weight:700;cursor:pointer">
                <div style="font-size:10px;color:var(--text-muted)">[${idx}]</div>
                <div style="font-size:15px">${v}</div>
              </button>
            `;
          }).join("")}
        </div>
        <div class="control-row" style="margin:10px 0 0;justify-content:space-between">
          <div style="font-size:12.5px;color:var(--text-secondary)">
            二分探测路径下标：<span class="mono" style="color:var(--accent)">${binSteps.map(i => `[${i}]=${arr[i]}`).join(" → ")}</span>
          </div>
          <button class="btn btn-sm ${state.sorted ? 'btn-ghost' : 'btn-primary'}" id="l6-sort-toggle">
            ${state.sorted ? '🔀 打乱顺序（验证为何必须有序）' : '✓ 恢复有序数组'}
          </button>
        </div>
      </div>
      ` : `
      <div class="lab-box">
        <div class="control-row" style="justify-content:space-between">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <input type="text" class="text-input" id="l6-key-in" value="${escHtml(state.newKey)}" placeholder="输入键名" style="width:150px">
            <button class="btn btn-sm btn-primary" id="l6-add-key">+ 插入键</button>
            <button class="btn btn-sm btn-ghost" id="l6-clear-keys">清空重来</button>
          </div>
          <div class="seg-group">
            <button class="seg-btn ${state.hashMode === 'chaining' ? 'active' : ''}" data-hm="chaining">链地址法 (Chaining)</button>
            <button class="seg-btn ${state.hashMode === 'open' ? 'active' : ''}" data-hm="open">开放寻址 (线性探测)</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:8px">
          ${state.hashMode === 'chaining'
            ? buckets.map((list, i) => `
              <div style="padding:10px;border-radius:10px;background:var(--bg-code);border:1px solid ${list.length > 1 ? '#f59e0b' : 'var(--border-subtle)'}">
                <div class="mono" style="font-size:11px;color:var(--text-muted)">Bucket [${i}] ${list.length > 1 ? '⚡碰撞→链表' : ''}</div>
                <div class="mono" style="font-size:12px;margin-top:6px;min-height:22px;color:var(--text-primary)">
                  ${list.length ? list.map(escHtml).join(" → ") : '<span style="opacity:0.35">空</span>'}
                </div>
              </div>
            `).join("")
            : openSlots.map((slot, i) => `
              <div style="padding:10px;border-radius:10px;background:var(--bg-code);border:1px solid ${slot && slot.probes > 0 ? '#f59e0b' : 'var(--border-subtle)'}">
                <div class="mono" style="font-size:11px;color:var(--text-muted)">Slot [${i}] ${slot && slot.probes > 0 ? `顺延+${slot.probes}` : ''}</div>
                <div class="mono" style="font-size:12px;margin-top:6px;min-height:22px;color:var(--text-primary)">
                  ${slot ? `${escHtml(slot.key)} <span style="font-size:10px;color:var(--text-muted)">(h=${slot.home})</span>` : '<span style="opacity:0.35">空</span>'}
                </div>
              </div>
            `).join("")
          }
        </div>
      </div>
      `}
    `;

    el.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => update({ tab: b.dataset.tab }));
    el.querySelectorAll('[data-target]').forEach(b => b.onclick = () => update({ target: Number(b.dataset.target) }));
    const sortBtn = el.querySelector('#l6-sort-toggle');
    if (sortBtn) sortBtn.onclick = () => update({ sorted: !state.sorted });
    el.querySelectorAll('[data-hm]').forEach(b => b.onclick = () => update({ hashMode: b.dataset.hm }));
    const addBtn = el.querySelector('#l6-add-key');
    if (addBtn) addBtn.onclick = () => {
      const val = (el.querySelector('#l6-key-in').value || "").trim();
      if (!val || state.keys.length >= 8) return;
      update({ keys: [...state.keys, val], newKey: "item_" + (state.keys.length + 1) });
    };
    const clrBtn = el.querySelector('#l6-clear-keys');
    if (clrBtn) clrBtn.onclick = () => update({ keys: ["case_01"], newKey: "case_02" });
  }
};

/* --------------------------------------------------------------------------
   L07: OS Single-Core Scheduler + Virtual Memory MMU + PATH Diagnostic Shell
   -------------------------------------------------------------------------- */
window.CS_LABS[7] = {
  defaultState: () => ({
    tab: "sched", tick: 0, quantum: 2,
    mmuAttack: false,
    pathBad: true, cmdInput: "python"
  }),
  render(el, state, update) {
    const procs = [
      { id: "P1", name: "Chrome 浏览器", color: "#3b82f6" },
      { id: "P2", name: "Python 训练",   color: "#a855f7" },
      { id: "P3", name: "音乐播放器",    color: "#10b981" }
    ];
    const slots = Array.from({ length: 12 }, (_, t) => procs[Math.floor(t / state.quantum) % 3]);
    const activeProc = slots[state.tick % 12];

    const pathEntries = state.pathBad
      ? ["C:\\Windows\\System32", "C:\\Python312\\python.exe"]
      : ["C:\\Windows\\System32", "C:\\Python312"];

    const pathSteps = pathEntries.map(entry => {
      const candidate = entry.replace(/\\$/, "") + "\\" + state.cmdInput + ".exe";
      const ok = !state.pathBad && entry === "C:\\Python312" && state.cmdInput.toLowerCase() === "python";
      return { entry, candidate, ok };
    });
    const pathFound = pathSteps.some(s => s.ok);

    el.innerHTML = `
      <div class="control-row">
        <div class="seg-group">
          <button class="seg-btn ${state.tab === 'sched' ? 'active' : ''}" data-tab="sched">1. 单核并发时间片调度</button>
          <button class="seg-btn ${state.tab === 'mmu' ? 'active' : ''}" data-tab="mmu">2. 虚拟内存隔离 (MMU)</button>
          <button class="seg-btn ${state.tab === 'path' ? 'active' : ''}" data-tab="path">3. PATH 排错终端</button>
        </div>
      </div>

      ${state.tab === 'sched' ? `
      <div class="lab-box">
        <div class="lab-box-title">
          <span>单核 CPU 正在执行：<strong style="color:${activeProc.color}">${activeProc.id} ${activeProc.name}</strong></span>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="mono" style="font-size:11.5px">时间片=${state.quantum}ms</span>
            <input type="range" min="1" max="4" value="${state.quantum}" id="l7-q" style="width:80px">
            <button class="btn btn-sm btn-primary" id="l7-tick">⏭ 下一个时钟滴答</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:5px;margin:12px 0">
          ${slots.map((p, idx) => `
            <div style="padding:12px 2px;border-radius:8px;text-align:center;font-family:var(--font-mono);font-size:11px;font-weight:700;background:${p.color}28;border:2px solid ${idx === (state.tick % 12) ? '#fff' : p.color + '66'};color:${p.color};transform:${idx === (state.tick % 12) ? 'scale(1.06)' : 'none'};transition:all 0.2s">
              ${p.id}<div style="font-size:9px;opacity:0.7">t${idx}</div>
            </div>
          `).join("")}
        </div>
        <div style="font-size:12.5px;color:var(--text-secondary)">
          微观上同一时刻只有一个进程占用单核 CPU；宏观上 OS 每隔几毫秒就保存寄存器现场并切换进程，人眼看到的就像三个程序完全同时在跑。
        </div>
      </div>
      ` : state.tab === 'mmu' ? `
      <div class="lab-box">
        <div class="lab-box-title"><span>两个进程都写入「虚拟地址 0x1000」，为什么互不覆盖？</span></div>
        <div class="lab-grid-2">
          <div style="padding:12px;border-radius:10px;background:var(--bg-code);border:1px solid rgba(59,130,246,0.4)">
            <div class="mono" style="color:#3b82f6;font-weight:700">进程 A (微信)</div>
            <div class="mono" style="font-size:12px;margin-top:6px">虚拟地址 <span style="color:#fff">0x1000</span> → 页表映射 → 物理 RAM <strong>Frame #4</strong></div>
          </div>
          <div style="padding:12px;border-radius:10px;background:var(--bg-code);border:1px solid rgba(16,185,129,0.4)">
            <div class="mono" style="color:#10b981;font-weight:700">进程 B (Python)</div>
            <div class="mono" style="font-size:12px;margin-top:6px">虚拟地址 <span style="color:#fff">0x1000</span> → 页表映射 → 物理 RAM <strong>Frame #9</strong></div>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <button class="btn btn-sm ${state.mmuAttack ? 'btn-ghost' : 'btn-primary'}" id="l7-atk">
            ${state.mmuAttack ? '↺ 恢复正常内存访问' : '💥 尝试让进程 A 越界偷读进程 B 的 Frame #9'}
          </button>
          <span class="mono" style="font-size:12.5px;color:${state.mmuAttack ? '#ef4444' : '#10b981'}">
            ${state.mmuAttack ? '🛑 MMU 硬件拦截 → SIGSEGV (Segmentation Fault) 进程 A 被 OS 强制终止！' : '✓ 各自隔离在独立虚拟地址空间，安全运行'}
          </span>
        </div>
      </div>
      ` : `
      <div class="lab-box">
        <div class="control-row" style="justify-content:space-between">
          <div style="display:flex;gap:8px;align-items:center">
            <span class="mono" style="color:var(--accent)">PS C:\\&gt;</span>
            <input class="text-input" id="l7-cmd" value="${escHtml(state.cmdInput)}" style="width:130px">
          </div>
          <div class="seg-group">
            <button class="seg-btn ${state.pathBad ? 'active' : ''}" data-pb="1">❌ 错误 PATH（填了 python.exe）</button>
            <button class="seg-btn ${!state.pathBad ? 'active' : ''}" data-pb="0">✓ 正确 PATH（填了目录 C:\\Python312）</button>
          </div>
        </div>
        <div class="code-block">
          <div style="color:var(--text-muted);margin-bottom:6px"># Shell 依次把 PATH 中的每一项当作「目录」拼接 ${escHtml(state.cmdInput)}.exe：</div>
          ${pathSteps.map((s, i) => `
            <div style="margin-bottom:4px;color:${s.ok ? '#10b981' : '#f87171'}">
              [${i + 1}] 尝试查找：${escHtml(s.candidate)} → ${s.ok ? '✓ 命中可执行文件！启动 Python 解释器' : '✗ 不存在（路径无效）'}
            </div>
          `).join("")}
          <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);font-weight:700;color:${pathFound ? '#10b981' : '#ef4444'}">
            ${pathFound ? '>>> Python 3.12.x ready!' : `❌ '${escHtml(state.cmdInput)}' 不是内部或外部命令！（把目录路径放进 PATH，不要放 .exe 文件本身）`}
          </div>
        </div>
      </div>
      `}
    `;

    el.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => update({ tab: b.dataset.tab }));
    const q = el.querySelector('#l7-q');
    if (q) q.oninput = () => update({ quantum: Number(q.value) });
    const tick = el.querySelector('#l7-tick');
    if (tick) tick.onclick = () => update({ tick: state.tick + 1 });
    const atk = el.querySelector('#l7-atk');
    if (atk) atk.onclick = () => update({ mmuAttack: !state.mmuAttack });
    el.querySelectorAll('[data-pb]').forEach(b => b.onclick = () => update({ pathBad: b.dataset.pb === "1" }));
    const cmd = el.querySelector('#l7-cmd');
    if (cmd) cmd.oninput = () => update({ cmdInput: cmd.value });
  }
};
