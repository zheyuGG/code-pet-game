# Project Lessons

本文件记录这个项目已经踩过的坑和有效做法。后续遇到同类问题时先查这里。

## 已踩过的坑

### 127.0.0.1 访问失败

- 用户曾反馈无法访问。
- 处理方式：优先给 `http://localhost:5173/`，不要默认只给 `127.0.0.1`。

### 阶段 diff 是累计的

- 当前工作区包含多个阶段和其他任务的累计改动。
- 审查不能只看完整 `git diff`，否则会把旧阶段内容误判为新问题。
- 处理方式：先读 `UI_IMPROVEMENT_PLAN.md` 最新执行记录，再按该阶段允许文件和验收点过滤。

### 第一阶段曾混入越界改动

- 早期颜色阶段混入了结构、进化流程、图片展示、改名等跨阶段改动。
- 后续已经把 UI 规划拆成 v2 阶段 0 到 8，并逐阶段审查。
- 处理方式：每阶段只允许一个主题，Claude 每阶段必须返回改动范围和构建结果。

### `EvolutionCanvas` 不是纯视觉改动

- 进化从自动完成变成点击确认完成，是交互行为变化。
- 处理方式：必须明确用户选择。当前项目选择方向 B：点击确认才完成。
- 验证重点：确认按钮必须触发 `onComplete()`，最终调用 `finishEvolution()`，否则 `isEvolving` 会卡住。

### reduced-motion 不能直接 `animation: none`

- 飘字清理依赖 `animationend`。
- 如果直接禁用动画，可能导致飘字不清理。
- 当前做法：`prefers-reduced-motion` 下使用 `animation-duration: 0.01ms` 和 `animation-iteration-count: 1`，保留事件触发。

### 黄色文字在白底上可读性差

- `text-game-gold` 在白色卡片上对比不足。
- 当前做法：白底持续阅读文字用 `text-game-gold-text` 或 `text-gray-800`。
- 高饱和金色只保留在按钮、特效、深色背景标题等场景。

### PetStageCard 背景范围

- 用户明确要求“整张宠物卡片都要有背景颜色”，不是宠物图片背后一点点。
- 处理方式：背景色应覆盖宠物展示卡片整体，内层图片保持透明/contain。

### 图片生成不要混 UI

- `HANDOFF.md` 记录了宠物图片重做流程。
- 图片生成任务只处理 `public/assets/pets/...`，除非用户明确要求，不要顺手改 UI。

## 好用做法

- 阶段审查先跑文档检索：找最新“阶段 N 执行记录”。
- 审查按钮语义时同时检查 `onClick` 和 `disabled`，避免只看颜色。
- 审查响应式时同时检查 grid 列数和按钮内部 flex 方向。
- 审查进化流程时从 `evolvePet()` 追到 `EvolutionCanvas onComplete`，再追到 `finishEvolution()`。
- 视觉 token 统一后，优先复用 Tailwind token，不新增临时颜色。
- 构建验证用 `npm run build`，它同时跑 `tsc -b` 和 `vite build`。

## 后续记录格式

每次新增经验按这个格式写：

```text
### 问题标题

- 触发场景：
- 表现：
- 原因：
- 以后做法：
```
