from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"

css = (SRC / "styles.css").read_text(encoding="utf-8")
js_files = ["data.js", "labs-low.js", "labs-high.js", "app.js"]
js_bundle = "\n\n".join(
    f"// === {name} ===\n" + (SRC / name).read_text(encoding="utf-8")
    for name in js_files
)

html = f"""<!DOCTYPE html>
<html lang="zh-CN" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="计算机底层全景" />
  <title>从硅片到智能体 · 计算机底层全景图 (CS Full-Stack Atlas)</title>
  <style>
{css}
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand" id="brand-home" title="返回全景架构塔">
      <div class="brand-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="color:var(--accent)">
          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
          <polyline points="2 12 12 17 22 12"></polyline>
          <polyline points="2 17 12 22 22 17"></polyline>
        </svg>
      </div>
      <div class="brand-title">
        <span>计算机底层全景图</span>
        <span class="brand-sub">Silicon to Intelligence · L01–L10</span>
      </div>
    </div>

    <nav class="mode-switcher" aria-label="视图切换">
      <button class="mode-btn active" data-view="overview">🗺️ 全景塔</button>
      <button class="mode-btn" data-view="studio">🔬 分层实验台</button>
      <button class="mode-btn" data-view="trace">⚡ 10层穿越剧场</button>
    </nav>

    <div class="topbar-actions">
      <button class="cmd-trigger" id="cmd-open" title="快速跳转任意层级或概念">
        <span>🔍</span>
        <span class="cmd-text">快速跳转</span>
        <span class="kbd">Ctrl K</span>
      </button>
      <button class="icon-btn" id="theme-toggle" title="切换深色 / 浅色主题">☀️</button>
    </div>
  </header>

  <main class="app-shell">
    <section id="view-overview" class="view-panel active"></section>
    <section id="view-studio" class="view-panel"></section>
    <section id="view-trace" class="view-panel"></section>
  </main>

  <!-- Command Palette -->
  <div class="cmd-backdrop" id="cmd-backdrop" role="dialog" aria-modal="true" aria-label="快速跳转指令面板">
    <div class="cmd-dialog">
      <div class="cmd-input-wrap">
        <span>⌘</span>
        <input type="text" class="cmd-input" id="cmd-input" placeholder="输入层级、关键词（如：数据库、加法器、PATH、量化、Attention）…" autocomplete="off" />
        <span class="kbd">ESC</span>
      </div>
      <div class="cmd-results" id="cmd-results"></div>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script>
{js_bundle}
  </script>
</body>
</html>
"""

out_path = ROOT / "index.html"
out_path.write_text(html, encoding="utf-8")
print(f"Built {out_path} ({out_path.stat().st_size:,} bytes)")
