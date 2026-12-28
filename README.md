# 从硅片到智能体 · 计算机底层全景图 (CS Full-Stack Atlas)

零依赖单文件交互式知识地图，覆盖 **L01 晶体管 → L10 AI 大模型与 Agent 工具链** 全 10 层原理、可动手微实验、前沿医学 AI / 科研视野铺垫，以及「一次点击穿越 10 层」的全栈追踪剧场。

## 使用方式

- **Windows / macOS**：直接双击打开 `index.html`（离线即开，无需安装或启动服务器）。
- **iPad / 手机**：直接将 `index.html` 上传至 Google Drive 或通过「文件」App 打开即可完整触屏交互。
- **快捷键**：
  - `Ctrl + K` / `Cmd + K`：打开快速跳转指令面板（支持搜概念、实验、前沿词如“量化 / PATH / 事务 / Attention”）。
  - `[` / `]`：在分层实验台内快速上下切换层级。

## 开发结构

- `src/styles.css`：双主题设计系统（Obsidian Lab 深色 / Architectural Studio 浅色）与响应式布局。
- `src/data.js`：10 层核心知识、上下层抽象边界、误区排雷、医学 AI 前沿铺垫与全栈穿越剧场剧本。
- `src/labs-low.js`：L01–L07 交互实验台（MOSFET/CMOS、8-bit 万物编码、4-bit 加法器、单步 CPU、Python→机器码显微镜、二分/哈希冲突、OS 调度/MMU/PATH）。
- `src/labs-high.js`：L08–L10 交互实验台（DNS/TCP/HTTP 抓包、B+树/ACID 断电回滚、LLM Softmax/Attention/Agent 闭环）。
- `src/app.js`：主控视图、本机实验现场保存与复位、费曼自测卡 Markdown 一键复制。
- `build.py`：运行 `python build.py` 将 `src/` 重新打包为单文件 `index.html`。
