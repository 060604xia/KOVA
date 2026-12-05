---
name: kova-branch-workflow
description: >-
  Use this skill whenever starting, executing, verifying, or logging work on an
  isolated feature or polish branch / git worktree or multi-agent collaboration
  in the KOVA project. Covers Step 0 baseline checks, module file boundaries and
  KOVA visual/code red lines, default multi-agent role division, Step 1-5
  zero-tolerance verification gates, and the mandatory append-only per-module
  work log format under 日志/<模块>日志.md.
---

# KOVA 分支协作、验收与日志规范

本 Skill 固化 **KOVA** 多 Agent / 多工位并行开发时的分支边界、角色分工、验证门禁与模块工作日志标准。凡在 KOVA 独立分支、`.worktrees/*` 工位或明确多 Agent 协作推进功能与 UI 迭代时，均须按以下流程准确执行。

## 一、Step 0 · 开始前（只读核查）

1. 检查当前分支、`HEAD`、`git log --oneline -n 5` 与 `git status`（若当前目录尚未初始化 Git 仓库，须明确说明并核查本地未提交改动）；确认工作区干净或仅含本模块预期改动。若发现非本工位的未提交改动，严禁触碰、严禁提交，立即停下报告。
2. 按冲突裁决优先级核对基线文档：
   **用户最新裁决 > `AGENTS.md` > `docs/product/KOVA 产品调研与提案.md` > `docs/architecture/Project Blueprint v1_ KOVA.md` > `docs/product/KOVA UI 视觉提案图册.html` > 其他旧文档**。
3. 明确本工位「允许修改范围」与「严禁触碰范围」；发现规范冲突或必须修改跨工位公共文件时，先停下请用户裁决，不得擅自修改。

## 二、文件边界与硬红线

- **严格模块隔离**：只改本分支/工位负责的页面、组件、样式、局部数据配置与测试，严禁顺手改其他并行模块（如试穿台、目录面板、Vault 抽屉、API 路由等非本工位文件）。
- **只读红线文件（严禁擅自触碰）**：`docs/architecture/Project Blueprint v1_ KOVA.md`、`docs/product/KOVA 产品调研与提案.md`、`docs/product/KOVA UI 视觉提案图册.html`、`src/app/layout.tsx`（字体与根布局）、`src/app/globals.css` 根设计变量区块（如需临时模块样式变量，仅允许在文件末尾追加独立模块注释区块，严禁修改上半区已有变量）。
- **KOVA 视觉与排版铁律**：
  - 100% 英文 UI 文案；严格黑白灰画廊极简色系（`#FFFFFF` 画布、`#0A0A0A` 主墨、`#525252`/`#8A8A8A` 次级灰、`#E5E5E5` `1px` 细线），严禁彩色状态灯、投影（drop shadow）与厚重胶囊按钮；
  - 字体严格使用 `Newsreader`（编辑衬线与斜体）与 `Inter`（300–700 无衬线）；正文字号 ≥ `12px`，极简画廊微标/导航索引维持现有 `10px` 大写宽字距规范，严禁出现 `< 10px` 不可读正文；
  - **顶栏与跨明暗动态反色沿用铁律**：顶栏菜单及后续所有新页面/新区块的悬浮导航与跨明暗叠层文字，必须持续沿用 `text-white mix-blend-difference` 动态反色机制（确保碰到白底变黑、碰到暗底/同色媒体自动反白清晰可读）；任何新页面或外层容器严禁私自添加 `isolation: isolate`、全屏遮挡实底或破坏混合上下文的包装，每次新建页面/区块均须在明暗两类背景上实测反色生效；
  - 布局位置、高度与设计间距须为整数 px（仅纯文本自然宽度豁免亚像素）；`html, body` 保持 `overflow-x: clip`（严禁改为 `overflow-x: hidden`，避免破坏 `position: sticky`）。
- **代码与数据铁律**：
  - 单文件（`.tsx` / `.ts`）≤ **300 行**；严禁 `any`；
  - 严禁位置补丁、无依据负边距、`transform` 强凑静态对齐、`calc` 魔数偏移、新增 `!important`、滥用伪元素凑几何；
  - 隐私与密钥红线：Clothsy API Key 仅存 `.env.local`（已忽略），严禁暴露到前端或提交进仓库；用户个人试穿照仅在浏览器本地预检或私密会话处理，严禁写入公开缓存；
  - 不私自新增 npm 依赖；不放宽 `tsconfig.json` 或 ESLint/测试规则；
  - 涉及视觉或交互参考时，优先向用户提供可点击体验的真实参考网站后再确认是否采纳。
- **Git 与多 Agent 角色协作纪律**：
  - 默认角色分工：**顾问 Agent（Antigravity）负责方案规划、拆批、输出给执行 Agent（如 GPT / Codex）的执行提示词与验收审核，除非用户明确指定，否则不直接修改业务代码**；代码实现、测试验收与按用户要求的 Git 操作默认交给执行 Agent（GPT / Codex）。
  - 严禁未经允许执行 `git push`；
  - 若当前工位沙盒无权写主仓 `.git`，只改代码、跑验证与写日志（提交号先写「待提交」），由用户或主窗口统一 `add / commit / merge`。

## 三、顺序验证门禁（Step 1–5，前一步不过不进下一步）

1. **Step 1 像素与几何对齐**：批准区外 0 意外差异；关键布局位置、列对齐、高度与间距为整数 px，桌面与移动端均无横向溢出（`scrollWidth <= innerWidth`）。
2. **Step 2 设计规范合规**：颜色、字体与细线严格遵守 KOVA 黑白画廊基线，无硬编码违规装饰色、无投影、无魔数偏移，单文件行数 ≤ 300 行、零 `any`。
3. **Step 3 状态与原生交互**：用真实原生交互验证滚轮/悬停/点击开合、模式联动、键盘 `Tab` / `Esc` / 外部点击关闭、事件监听卸载清理，以及 `prefers-reduced-motion` 无障碍回退。
4. **Step 4 数据与逻辑一致**：跨组件事件（如 `kova:model-mode`）、会话状态、API 路由契约与静态资产路径（如 `AVAILABLE_MODEL_ASSETS`）无结构冲突、无 404。
5. **Step 5 回归与构建门禁**：
   - 开发服务器 `npm run dev` 运行于 `3000` 端口期间，**严禁并发执行 `npm run build`**（会覆盖 `.next/` 破坏实时热更新），实时类型检查统一执行 `npx tsc --noEmit`（0 错误）；需执行 `npm run lint` / `npm run build` 全量验收时先停掉 `next dev` 再构建；
   - 浏览器多宽度验收（按需覆盖 `390 / 768 / 1024 / 1280 / 1440 / 1920`，DPR 1），确认 `Newsreader` 与 `Inter` 正常加载、无控制台报错与 Hydration 警告；
   - 视觉提案图册或临时调试预览须使用独立端口（如 `3001`），**不要占用主站 `3000`**，临时进程用完即清理；临时截图/脚本放 `output/`（勿提交）。

## 四、模块专属工作日志规范（强制沿用）

每个独立模块在 `日志/` 下维护**一份专属日志文件**（例如 `日志/顶栏导航日志.md`、`日志/模特配置日志.md`、`日志/试衣工作台日志.md`）：

- **单模块隔离**：只记录本模块改动，严禁写入其他模块日志。
- **每轮必记**：每一轮修改（包括用户后续提出的每一处微调）都必须按时间顺次在文件**末尾追加**一条完整记录，不可省略或覆盖旧记录。

### 文件头模板（首次新建该模块日志时使用）

```markdown
# <模块名>工作日志

- **负责范围**：<涉及页面、组件、数据配置与样式清单>
- **工作分支 / 工位**：`<branch>`（`<worktree path or workspace>`）
- **基线依据**：`AGENTS.md`、`docs/product/KOVA 产品调研与提案.md`、`docs/architecture/Project Blueprint v1_ KOVA.md`
- **记录规则**：
  1. 本文件**仅记录<模块名>相关改动**，严禁写入其他模块内容；严禁擅自修改只读基线文档与根样式变量。
  2. **每一轮修改（包括用户后续提出的每一处微调）** 都必须按时间顺次在本文件末尾追加一条完整记录，方便用户独立归档与多 Agent 回看。
```

### 每轮追加模板（复制一段追加到文件末尾）

```markdown
### [YYYY-MM-DD HH:MM] 第 N 轮 · <本轮主题>
1. **基本信息**
   - 分支与提交：`<branch>` / `已提交（<short-hash>）` 或 `待提交（未初始化 Git / 基线 <short-hash>）`
   - 涉及文件：`<file paths>`
2. **检查发现**
   - 规范偏差 / 小数像素位置 / 交互缺陷或冗余代码清单
3. **具体修改**
   - `<path>`：改了什么、为什么改
4. **验收结果**
   - `npx tsc --noEmit`：
   - `npm run lint` / `npm run build`（如适用）：
   - 多宽度整数像素与浏览器实机验收：
5. **待用户确认 / 后续建议**
   - 列出未擅自改动、需用户或协作 Agent 确认的点
```

## 五、停止与继续 & 汇报原则

- **立即停止并报告**：出现未批准的几何/颜色/行为变更、必须改动跨工位公共文件、或同一轮累计超过 3 处未解异常。
- **每轮收尾汇报**：简明列出 ① 需用户裁决项（无则写「无」）、② 分支与 `git status`、③ 验证门禁结果、④ 临时端口/进程清理状态、⑤ 本轮用户验收点与日志追加情况。
