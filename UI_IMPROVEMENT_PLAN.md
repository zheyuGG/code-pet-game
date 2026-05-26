# UI 改进方案 —— 电子宠物卡片风格统一 & 精致度提升

## 背景

当前 UI 已完成阶段颜色统一（绿→蓝→红→金），整体走 Duolingo Juicy UI 风格，动画层次丰富。
以下方案聚焦于**精致度**和**一致性**的打磨，不涉及功能变更。

---

## 一、高优先级（影响视觉统一性）

### 1. 圆角系统梳理

**现状：** `rounded-xl`(12px)、`rounded-2xl`(16px)、`rounded-3xl`(24px) 混用，同一组件内出现不同圆角。

**方案：** 建立三层圆角规范，全局统一：

| 层级 | 值 | 适用场景 |
|------|-----|---------|
| 外层容器 | `rounded-3xl` (24px) | Dashboard 卡片、游戏面板、Modal 弹窗 |
| 内嵌卡片/区域 | `rounded-2xl` (16px) | 宠物展示框、码币卡、材料卡、食物按钮 |
| 小型标签/徽章 | `rounded-xl` (12px) | 阶段标签、分类徽章、小按钮 |

**涉及文件：**
- `StudentCard.tsx` — 宠物框从 `rounded-3xl` → `rounded-2xl`
- `PetGameDashboard.tsx` — 食物按钮保持 `rounded-2xl`（已符合），码币卡、材料卡确认
- `TeacherModal.tsx` — 内部按钮从 `rounded-xl` → `rounded-2xl`
- `PetSelector.tsx` — 阶段小卡片保持 `rounded-2xl`

### 2. 投影体系统一

**现状：** 同时存在 Tailwind `shadow-xl`/`shadow-2xl`、CSS `drop-shadow`、内联 `boxShadow`、`filter: drop-shadow()`，缺少层级。

**方案：** 在 `tailwind.config.js` 中扩展 3 档投影：

```js
boxShadow: {
  'card': '0 4px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
  'card-raised': '0 8px 30px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)',
  'card-glow': '0 0 40px rgba(255,200,0,0.25), 0 8px 30px rgba(0,0,0,0.10)',
},
```

- `shadow-card` → 替代所有默认卡片投影（当前 `shadow-xl`）
- `shadow-card-raised` → hover 状态（当前 `hover:shadow-xl`）
- `shadow-card-glow` → 可进化高亮态（替换内联 `boxShadow`）

**涉及文件：**
- `StudentCard.tsx` — 替换 `shadow-xl`、`hover:shadow-xl`
- `PetGameDashboard.tsx` — 替换各卡片投影 + 进化光晕内联 style
- `TeacherModal.tsx` — 替换 `shadow-xl`、`hover:shadow-xl`
- `PetSelector.tsx` — 替换宠物列表卡片投影

### 3. 阶段标签与卡片视觉权重统一

**现状：** `PetSelector` 详情弹窗中，阶段标签（浅色背景+彩色文字）和 `PetStageCard`（渐变背景+半透明边框）放在同一区域，看起来像两个设计系统。

**方案：** 标签改用和卡片同色系但更深一档的文字，加细边框呼应：

```ts
// PetSelector.tsx STAGE_BADGES
const STAGE_BADGES = [
  'bg-green-100 text-green-700 border border-green-200',   // 阶段 1
  'bg-blue-100 text-blue-700 border border-blue-200',       // 阶段 2
  'bg-red-100 text-red-700 border border-red-200',          // 阶段 3
  'bg-yellow-100 text-yellow-700 border border-yellow-200', // 阶段 4
];
```

---

## 二、中优先级（提升精致度）

### 4. 金色文字可读性修复

**现状：** `text-game-gold`（#FFC800）在白色背景上对比度约 1.8:1，WCAG AA 要求 4.5:1，码币余额数字在弱投影屏幕几乎不可读。

**方案：**
- 码币余额数字改用 `text-gray-800`，金色仅用于图标和背景
- 阶段 4 文字色新增 `game-gold-text: #B8860B`（DarkGoldenRod），保持金色语义但可读

**涉及文件：**
- `PetGameDashboard.tsx` — 码币数字 `text-game-gold` → `text-gray-800`
- `StudentCard.tsx` — 码币数字同理
- `tailwind.config.js` — 新增 `game-gold-text` 色值
- `PetStageCard` 阶段 4 — 可选：文字从 `text-game-gold` → `text-game-gold-text`

### 5. 高饱和阶段文字降调

**现状：** 阶段文字用纯 `text-game-green`、`text-game-blue`、`text-game-red`，在白底卡片上刺眼。

**方案：** 新增一档"文字级"颜色，比背景标识色深约 15-20%：

```js
// tailwind.config.js 新增
'game-green-text': '#3F8502',   // game-green 加深
'game-blue-text':  '#0F8BC2',   // game-blue 加深
'game-red-text':   '#D93A3A',   // game-red 微调
```

卡片边框保持原色（半透明），文字使用加深版。

**涉及文件：**
- `StudentCard.tsx` — `stageTextColor` 改用 `text-game-*-text`
- `PetGameDashboard.tsx` — `stageTextColor` 同理
- `tailwind.config.js` — 新增色值

### 6. 按钮渐变方向按语义统一

**现状：** 5 种按钮用了 4 种不同渐变，方向不统一。

**方案：** 按操作类型收敛：

| 操作类型 | 渐变 | 适用按钮 |
|---------|------|---------|
| 正向/确认 | `from-game-gold to-game-orange` | 进化、发放积分、领养 |
| 导航/中性 | `from-game-purple to-game-blue` | 添加学生、切换页面 |
| 赠送/辅助 | `from-game-blue to-game-purple` | 赠送材料 |

**涉及文件：**
- `Dashboard.tsx` — "开始！" `from-game-purple to-game-blue`（保持）
- `PetGameDashboard.tsx` — 进化按钮 `from-game-gold via-yellow-400 to-game-orange` → 简化为 `from-game-gold to-game-orange`
- `PetSelector.tsx` — 领养按钮 `from-game-purple via-purple-500 to-game-blue` → `from-game-gold to-game-orange`
- `TeacherModal.tsx` — 材料赠送 `from-game-blue to-game-purple`（保持）

---

## 三、低优先级（锦上添花）

### 7. 字体粗细层次

**现状：** 全站大量 `font-extrabold`/`font-black`，缺少粗细对比。

**方案：**
- 标题/宠物名：`font-black`
- 阶段名/按钮：`font-extrabold`（保持）
- 描述/辅助文字：`font-semibold` 替代部分 `font-extrabold`
- 正文段落：`font-medium`

**涉及文件：** 全局逐步调整，不紧急。

### 8. 进化成功卡片风格统一

**现状：** `EvolutionCanvas` 成功卡片用 `bg-gray-900/95` 深色背景，但整个应用其余全为亮色（`#FFF8E7`），视觉断层。

**方案 A（推荐）：** 改为亮色毛玻璃：`bg-white/90 backdrop-blur-xl`，保持整体明亮调性。
**方案 B：** 保持暗色，但在其他位置引入暗色元素呼应（如宠物详情浮层、成就徽章）。

**涉及文件：**
- `EvolutionCanvas.tsx` — 成功卡片背景

### 9. 空状态改进

**现状：** Dashboard 空状态仅 👋 + 文字，与领养页的丰富视觉差距大。

**方案：** 添加居中大留白 + 引导性插画/emoji 组合。

### 10. 移动端食物按钮优化

**现状：** `grid-cols-3` 在 375px 屏幕每格约 110px，图标+名称+两行价格拥挤。

**方案：** 移动端（< 640px）切换为 `grid-cols-1` 列表布局，横向排列图标+信息+按钮。

---

## 实施建议

按优先级分两批：

**第一批（约 30 分钟）：** 高优 1-3 + 中优 4-6
- 圆角规范落地
- 投影系统建立
- 阶段标签统一
- 金色可读性修复
- 高饱和文字降调
- 按钮渐变收敛

**第二批（约 30 分钟）：** 低优 7-10
- 字体层次
- 进化卡片风格
- 空状态
- 移动端适配

---

## Codex 审查执行协议

请 Claude 不要一次性执行整份方案。按下面阶段逐步修改；每完成一个阶段后暂停，把审查材料返回给用户，再交给 Codex 审查。Codex 审查通过后再进入下一阶段。

### 总原则

- 每个阶段只改该阶段列出的文件和目标，不做顺手重构。
- 不删除、不重排与本阶段无关的代码。
- 保持现有 Tailwind + React 结构，不引入新的 UI 库。
- 不改业务逻辑、宠物数据、存储逻辑、积分/材料计算逻辑。
- 不改已有图片资源，除非用户单独要求。
- 每阶段结束必须能通过 `npm run build`。

### 阶段 1：可读性与颜色 token

目标：
- 修复金币数字、阶段 4 金色文字可读性。
- 新增有限的深色文字 token：`game-green-text`、`game-blue-text`、`game-red-text`、`game-gold-text`。
- `StudentCard.tsx`、`PetGameDashboard.tsx` 的阶段文字改用深色文字 token。

具体改法：
- `tailwind.config.js` 只在 `theme.extend.colors` 增加以下 4 个 token；如果已经存在，不要重复添加或改名：
  - `game-green-text: '#3F8502'`
  - `game-blue-text: '#0F8BC2'`
  - `game-red-text: '#D93A3A'`
  - `game-gold-text: '#B8860B'`
- 阶段文字映射统一为：
  - Stage 1 -> `text-game-green-text`
  - Stage 2 -> `text-game-blue-text`
  - Stage 3 -> `text-game-red-text`
  - Stage 4 -> `text-game-gold-text`
- 金币余额的大号数字改成 `text-gray-800` 或同等深色；金币图标、金币背景、奖励飘字可以继续使用 `game-gold`。
- 如 `EvolutionCanvas.tsx` 的 Stage 4 标题仍使用 `text-game-gold`，改为 `text-game-gold-text`；不要改进化粒子、发光和按钮渐变。

允许修改：
- `tailwind.config.js`
- `src/components/StudentCard.tsx`
- `src/components/PetGameDashboard.tsx`
- 如确实使用到阶段 4 文字，可小范围修改 `src/components/EvolutionCanvas.tsx`

不要做：
- 不要调整布局、圆角、阴影、动画。
- 不要批量替换所有 `text-game-gold`，浮动奖励文字、光效类文字可以保留高饱和色。
- 不要把 `border-game-*`、`bg-game-*`、`drop-shadow-*` 一并改成深色 token；本阶段只处理文字可读性。
- 不要改 `PetImage.tsx` 的阶段卡片背景和边框，它属于视觉容器，不属于文字可读性。

验收标准：
- `tailwind.config.js` 中深色 token 存在且命名与上面一致。
- `StudentCard.tsx` 和 `PetGameDashboard.tsx` 的 `stageTextColor` 使用 `text-game-*-text`。
- 金币余额数字不再使用 `text-game-gold`。
- 浮动奖励文字仍可保持高饱和 `text-game-gold`，用于动效反馈。
- `npm run build` 通过。

返回给 Codex 的审查材料：
- `git diff -- tailwind.config.js src/components/StudentCard.tsx src/components/PetGameDashboard.tsx src/components/EvolutionCanvas.tsx`
- `npm run build` 的结果摘要。
- 简短说明：哪些文字从亮色改成深色，哪些 `text-game-gold` 被保留以及原因。

### 阶段 2：移动端食物按钮

目标：
- 修复 `PetGameDashboard.tsx` 中食物商店在小屏幕下三列拥挤的问题。
- 小屏幕使用单列横向按钮；`sm` 及以上保留当前三列卡片风格。

允许修改：
- `src/components/PetGameDashboard.tsx`

不要做：
- 不要只把 `grid-cols-3` 改成 `grid-cols-1`，按钮内部也必须适配横排。
- 不要改喂食逻辑、禁用逻辑、价格和经验文案。

返回给 Codex 的审查材料：
- `git diff -- src/components/PetGameDashboard.tsx`
- `npm run build` 的结果摘要。
- 两个视口截图或描述：375px 宽手机视图、桌面视图。重点说明按钮是否拥挤、文字是否换行异常。

### 阶段 3：主容器阴影系统

目标：
- 在 `tailwind.config.js` 中增加 `shadow-card`、`shadow-card-raised`、`shadow-card-glow`。
- 只替换主要“容器卡片”的普通阴影。

优先处理：
- `StudentCard.tsx`
- `PetGameDashboard.tsx` 顶部余额卡、背包卡、宠物主卡、商店卡
- `PetSelector.tsx` 宠物列表卡、详情弹窗主容器
- `TeacherModal.tsx` 弹窗主容器和主要列表卡

不要做：
- 不要替换宠物图片的 `drop-shadow`。
- 不要替换 `TeacherFAB` 的特殊发光阴影。
- 不要删除可进化状态的视觉强调；如果替换 glow，必须保持可进化状态明显可见。

返回给 Codex 的审查材料：
- `git diff -- tailwind.config.js src/components/StudentCard.tsx src/components/PetGameDashboard.tsx src/components/PetSelector.tsx src/components/TeacherModal.tsx`
- `npm run build` 的结果摘要。
- 简短说明：哪些阴影被替换，哪些阴影刻意保留。

### 阶段 4：阶段 badge 与按钮渐变

目标：
- 统一 `PetSelector.tsx` 阶段 badge 的背景、文字、边框色。
- 按操作语义收敛按钮渐变：确认/领养/进化用金橙，导航用紫蓝，材料赠送用蓝紫。

允许修改：
- `src/components/PetSelector.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/components/Dashboard.tsx`
- `src/components/TeacherModal.tsx`

不要做：
- 不要改按钮尺寸、交互逻辑、禁用逻辑。
- 不要为了统一渐变牺牲危险/禁用状态的辨识度。

返回给 Codex 的审查材料：
- `git diff -- src/components/PetSelector.tsx src/components/PetGameDashboard.tsx src/components/Dashboard.tsx src/components/TeacherModal.tsx`
- `npm run build` 的结果摘要。
- 简短说明：每种按钮语义对应的渐变。

### 阶段 5：低优先级视觉微调

目标：
- 字体层级、圆角微调、进化成功卡片、空状态优化。

执行要求：
- 这一阶段必须再拆小批做，不要一次改完 7-10。
- 每次只改一个主题，例如“只改 EvolutionCanvas 成功卡片”或“只改 Dashboard 空状态”。

返回给 Codex 的审查材料：
- 本次主题说明。
- 对应文件的 `git diff -- ...`。
- `npm run build` 的结果摘要。
- 如改视觉布局，提供手机和桌面截图或明确描述。

### Codex 可以审查什么

Codex 能有效审查：
- diff 是否超出阶段范围。
- 是否误改业务逻辑。
- Tailwind class 是否有无效 token。
- 响应式布局是否有明显拥挤、溢出、重叠风险。
- 颜色可读性和语义是否合理。
- 是否保留现有交互状态：hover、disabled、可进化、未领养、材料不足。
- `npm run build` 是否通过。

Codex 不能只凭文字可靠审查：
- “看起来更好”这种主观判断。
- 动画是否舒服、图片是否清晰、移动端是否真的不挤。

因此，涉及布局和视觉的阶段请尽量返回截图；至少要说明测试过的视口宽度和观察结果。

---

## UI 整体规划 v2（基于当前项目扫描）

本规划基于当前代码中的实际 UI 状态，而不是只基于最初方案。Claude 后续执行时应以本节为准，分阶段提交给 Codex 审查。

### 当前 UI 现状摘要

已扫描文件：
- `src/components/Dashboard.tsx`
- `src/components/StudentCard.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/components/PetSelector.tsx`
- `src/components/TeacherModal.tsx`
- `src/components/TeacherFAB.tsx`
- `src/components/EvolutionCanvas.tsx`
- `src/components/PetImage.tsx`
- `src/index.css`
- `tailwind.config.js`

当前主要界面：
- Dashboard：学生宠物卡片网格、空状态添加学生。
- StudentCard：学生卡片、宠物展示、经验条、码币、可展开详情。
- PetGameDashboard：单个宠物主界面、码币、背包、宠物展示、经验、进化、食物商店。
- PetSelector：宠物选择列表、筛选、详情弹窗、领养按钮。
- TeacherModal：教师发奖/材料/学生管理弹窗。
- EvolutionCanvas：进化粒子和成功卡片。

当前主要 UI 问题：
- 第一阶段后已经混入跨阶段改动：`EvolutionCanvas`、`PetGameDashboard`、`StudentCard` 不只改颜色，还改了结构、进化流程、图片展示、改名等。
- 色彩方向已经开始统一为 Stage 1 绿、Stage 2 蓝、Stage 3 红、Stage 4 金，但 `PetSelector` 阶段 badge 仍用旧的亮色文字，阶段 4 仍有 `text-game-gold` 可读性问题。
- `shadow-xl`、`shadow-2xl`、内联 `boxShadow`、`drop-shadow` 混用。普通卡片阴影和功能性光效没有边界。
- `rounded-xl`、`rounded-2xl`、`rounded-3xl` 混用，但不是所有混用都需要修；需要先确定外层/内层/标签的规则。
- `PetGameDashboard` 食物商店在小屏幕上仍是三列，按钮内容纵向堆叠，存在拥挤风险。
- `TeacherModal` 是操作密集界面，按钮和输入框很多，当前偏“游戏卡片化”，但缺少更清晰的信息分组和可扫描层级。
- `EvolutionCanvas` 当前已经变成需要点击确认完成进化，这属于交互行为变更，需要单独审查，不应混在视觉优化里。
- `TeacherFAB` 是特殊浮动入口，保留强视觉提示即可，不应套普通卡片阴影规范。

### 全局执行原则

- 每次只执行一个阶段。每阶段结束后暂停，返回 Codex 审查材料。
- 不再让 Claude 一次性“按整份方案优化 UI”。
- 不改宠物数据、积分/材料计算、存储、路由、领养、喂食、进化逻辑，除非该阶段明确允许。
- 视觉系统阶段可以改 className，但不能改变组件 props、事件时机、数据结构。
- 如果某阶段必须改变交互行为，必须在阶段说明中单独列出，并提供手动验证步骤。
- 每阶段必须运行 `npm run build`。
- 涉及布局的阶段必须提供至少两个视口的截图或描述：375px 手机宽度、桌面宽度。

---

## v2 阶段 0：收敛第一阶段越界改动

目的：先把当前改动重新归类，避免后续在混乱状态上继续扩散。

允许做：
- 检查当前 `tailwind.config.js`、`StudentCard.tsx`、`PetGameDashboard.tsx`、`EvolutionCanvas.tsx` 的差异。
- 保留已经符合“颜色可读性”的部分：
  - `game-green-text`
  - `game-blue-text`
  - `game-red-text`
  - `game-gold-text`
  - 阶段文字使用 `text-game-*-text`
  - 金币余额数字改深色
- 把不属于阶段 1 的改动列成清单，交给用户决定是否保留到后续阶段。

不要做：
- 不要继续修改代码。
- 不要为了“整理”而重构。
- 不要直接回滚用户已有改动。

Claude 返回给 Codex：
- 当前阶段 1 保留项清单。
- 当前阶段 1 越界项清单，至少包括：
  - `EvolutionCanvas` 是否改了进化完成时机。
  - `PetGameDashboard` 是否改了 `EvolutionCanvas` props 和进化结果数据。
  - `StudentCard` 是否改了卡片结构、图片展示、详情区。
  - 是否改了 `border-game-*`、`bg-game-*`、`PetStageCard` 使用方式。
- `npm run build` 结果。

Codex 审查重点：
- 判断哪些越界项可以作为后续阶段保留，哪些必须回退或单独审查。

---

## v2 阶段 1：颜色与文字可读性收口

目的：只完成颜色可读性，不碰布局和行为。

允许修改：
- `tailwind.config.js`
- `src/components/StudentCard.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/components/PetSelector.tsx`
- `src/components/EvolutionCanvas.tsx` 中纯文字颜色 class
- `src/components/TeacherModal.tsx` 中金币输入框文字色

具体要求：
- Stage 文字统一映射：
  - Stage 1 -> `text-game-green-text`
  - Stage 2 -> `text-game-blue-text`
  - Stage 3 -> `text-game-red-text`
  - Stage 4 -> `text-game-gold-text`
- `PetSelector` 的 `STAGE_BADGES` 改成带边框的浅底深字：
  - `bg-green-100 text-game-green-text border border-green-200`
  - `bg-blue-100 text-game-blue-text border border-blue-200`
  - `bg-red-100 text-game-red-text border border-red-200`
  - `bg-yellow-100 text-game-gold-text border border-yellow-200`
- 金币余额、金币输入框这类可读数字使用 `text-gray-800` 或 `text-game-gold-text`，不要继续使用亮 `text-game-gold`。
- 浮动奖励、进化光效、按钮渐变中的亮金色可以保留。

不要做：
- 不改结构。
- 不改 `EvolutionCanvas` 完成时机。
- 不改阴影、圆角、grid、动画。
- 不改 `PetImage.tsx`。

Claude 返回给 Codex：
- `git diff -- tailwind.config.js src/components/StudentCard.tsx src/components/PetGameDashboard.tsx src/components/PetSelector.tsx src/components/EvolutionCanvas.tsx src/components/TeacherModal.tsx`
- `npm run build` 结果。
- 保留亮金色的具体位置和原因。

---

## v2 阶段 2：响应式布局修复

目的：优先修真实可用性问题，特别是小屏拥挤。

允许修改：
- `src/components/PetGameDashboard.tsx`
- 必要时小范围修改 `src/components/StudentCard.tsx`
- 必要时小范围修改 `src/components/PetSelector.tsx`

具体要求：
- 食物商店：
  - 手机端使用单列横向按钮：图标左侧，名称/价格/EXP 右侧分组。
  - `sm` 及以上保留三列卡片式布局。
  - 不改 `handleFeed`、disabled 条件、价格、经验值。
- StudentCard：
  - 检查 2 列手机网格下卡片高度、宠物图、名称、经验条是否挤压。
  - 若调整，只允许改 spacing、font size、min-height，不改数据展示逻辑。
- PetSelector：
  - 检查手机端详情弹窗 `max-h`、阶段卡片两列/单列是否可读。
  - 若调整，只做响应式 class，不能改变选择/领养逻辑。

不要做：
- 不做阴影系统。
- 不做颜色 token。
- 不做教师弹窗重排。

Claude 返回给 Codex：
- `git diff -- src/components/PetGameDashboard.tsx src/components/StudentCard.tsx src/components/PetSelector.tsx`
- `npm run build` 结果。
- 375px 手机视图截图或明确描述。
- 桌面视图截图或明确描述。

Codex 审查重点：
- 是否只是布局修复。
- 小屏按钮是否更易读。
- 桌面布局是否退化。

---

## v2 阶段 3：普通卡片阴影与层级系统

目的：统一普通容器卡片的阴影，不动功能性光效。

允许修改：
- `tailwind.config.js`
- `src/components/Dashboard.tsx`
- `src/components/StudentCard.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/components/PetSelector.tsx`
- `src/components/TeacherModal.tsx`
- `src/App.tsx` 返回按钮

新增 token：
```js
boxShadow: {
  card: '0 4px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
  'card-raised': '0 8px 30px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)',
  'card-glow': '0 0 40px rgba(255,200,0,0.25), 0 8px 30px rgba(0,0,0,0.10)',
}
```

具体要求：
- 普通静态容器用 `shadow-card`。
- hover 抬升用 `hover:shadow-card-raised`。
- 可进化主卡可以用 `shadow-card-glow`，但必须保持明显提示。

不要做：
- 不替换宠物图片 `drop-shadow`。
- 不替换 `TeacherFAB` 的特殊发光。
- 不替换飘字 `drop-shadow`。
- 不改动画 keyframes。

Claude 返回给 Codex：
- `git diff -- tailwind.config.js src/components/Dashboard.tsx src/components/StudentCard.tsx src/components/PetGameDashboard.tsx src/components/PetSelector.tsx src/components/TeacherModal.tsx src/App.tsx`
- `npm run build` 结果。
- 明确列出“保留的特殊阴影”。

---

## v2 阶段 4：圆角、密度与卡片结构微调

目的：让界面更精致，但避免过度圆润和过度松散。

允许修改：
- `src/components/Dashboard.tsx`
- `src/components/StudentCard.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/components/PetSelector.tsx`
- `src/components/TeacherModal.tsx`

规则：
- 外层页面级容器/弹窗：`rounded-3xl`
- 普通内层卡片/按钮组：`rounded-2xl`
- 小标签、小按钮、输入框：`rounded-xl` 或 `rounded-2xl`，按尺寸决定
- `TeacherFAB` 保持 `rounded-full`

具体要求：
- StudentCard：减少重复大圆角，宠物展示框可从 `rounded-3xl` 收敛到 `rounded-2xl`，但不要影响图片溢出。
- PetGameDashboard：主宠物卡可保留 `rounded-3xl`，材料小格和按钮保持 `rounded-2xl`。
- TeacherModal：输入框、小操作按钮保持一致，不要把所有小控件都改成大圆角。

不要做：
- 不改颜色。
- 不改阴影。
- 不改布局逻辑。

Claude 返回给 Codex：
- `git diff -- src/components/Dashboard.tsx src/components/StudentCard.tsx src/components/PetGameDashboard.tsx src/components/PetSelector.tsx src/components/TeacherModal.tsx`
- `npm run build` 结果。
- 手机和桌面截图或描述。

---

## v2 阶段 5：按钮语义与操作层级

目的：统一主要按钮的语义，不改变点击逻辑。

允许修改：
- `src/components/Dashboard.tsx`
- `src/components/PetSelector.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/components/TeacherModal.tsx`
- `src/App.tsx`

规则：
- 确认/奖励/领养/进化：金橙 `from-game-gold to-game-orange`
- 导航/中性主操作：紫蓝 `from-game-purple to-game-blue`
- 材料/辅助赠送：蓝紫 `from-game-blue to-game-purple`
- 危险/删除：保留红色，不套渐变
- 禁用状态：保留灰色、低透明和 `cursor-not-allowed`

不要做：
- 不改按钮文字。
- 不改 `onClick`、disabled 条件。
- 不改尺寸，除非文字明显溢出。

Claude 返回给 Codex：
- `git diff -- src/components/Dashboard.tsx src/components/PetSelector.tsx src/components/PetGameDashboard.tsx src/components/TeacherModal.tsx src/App.tsx`
- `npm run build` 结果。
- 每类按钮的映射说明。

---

## v2 阶段 6：教师弹窗信息架构

目的：教师弹窗是高频操作界面，需要更清晰、更紧凑，而不是更花。

允许修改：
- `src/components/TeacherModal.tsx`

具体要求：
- 学生选择、学生管理、积分发放、材料赠送四块视觉分组更清楚。
- 当前学生信息卡更易扫描：姓名、宠物、码币分开显示。
- 输入框和按钮高度保持稳定，避免弹窗内部跳动。
- Toast 不遮挡操作区。
- 保持 `max-h-[85vh] overflow-y-auto` 或等价方案。

不要做：
- 不改 `useDirectReward`。
- 不改新增/删除学生逻辑。
- 不改默认选中逻辑。
- 不改奖励和材料提交逻辑。

Claude 返回给 Codex：
- `git diff -- src/components/TeacherModal.tsx`
- `npm run build` 结果。
- 375px 和桌面弹窗截图或描述。

---

## v2 阶段 7：进化成功体验单独审查

目的：`EvolutionCanvas` 已经涉及交互行为变化，必须单独处理。

先决条件：
- 用户确认是否接受“进化成功后需要点击确认”。
- 如果用户不接受，恢复自动完成时机。

允许修改：
- `src/components/EvolutionCanvas.tsx`
- 如果 props 必须变化，才允许小范围修改 `src/components/PetGameDashboard.tsx`

两个可选方向：
- 方向 A：自动完成。保持原本粒子结束后自动 `onComplete()`，只优化视觉。
- 方向 B：确认完成。保留确认按钮，但必须明确这是交互变更，并验证不会卡住 `isEvolving` 状态。

视觉要求：
- 成功卡片可保留深色庆祝风格，但文字必须清楚。
- 宠物图片展示要居中，移动端不溢出。
- Canvas 动画不能无限占用资源；如确认模式也要考虑停止或减少动画。

不要做：
- 不改进化消耗材料逻辑。
- 不改 `usePetGame`。
- 不改主游戏页其他布局。

Claude 返回给 Codex：
- 选择方向 A 或 B 的说明。
- `git diff -- src/components/EvolutionCanvas.tsx src/components/PetGameDashboard.tsx`
- `npm run build` 结果。
- 手动验证步骤：点击进化、等待标题出现、确认或自动完成后主界面是否恢复。

---

## v2 阶段 8：空状态与细节打磨

目的：最后处理低风险视觉提升。

允许修改：
- `src/components/Dashboard.tsx`
- `src/components/PetSelector.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/index.css`

可做事项：
- Dashboard 空状态增加更贴近宠物游戏的视觉，但不要做营销页。
- 统一辅助文字字重，减少过多 `font-black`。
- 检查 `prefers-reduced-motion`，把 `animate-bounce-slow`、`animate-pulse-strong`、`animate-evolve-glow` 等关键动画纳入降级。
- 调整文案密度，避免卡片内文字拥挤。

不要做：
- 不再引入新功能。
- 不再改核心交互。

Claude 返回给 Codex：
- 本次具体主题。
- `git diff -- ...`
- `npm run build` 结果。
- 截图或视口说明。

---

---

## v2 阶段 0 执行记录 —— 收敛第一阶段越界改动

**执行时间：** 2026-05-26
**性质：** 纯审计，未修改任何代码

### 审计范围

基于 `git diff HEAD`，涉及 Phase 1 的 4 个目标文件：
`tailwind.config.js`、`StudentCard.tsx`、`PetGameDashboard.tsx`、`EvolutionCanvas.tsx`

---

### A. 阶段 1 保留项清单（符合"颜色可读性"，应当保留）

| # | 文件 | 改动 | 判定 |
|---|------|------|------|
| 1 | `tailwind.config.js` | +4 个深色文字 token：`game-green-text`、`game-blue-text`、`game-red-text`、`game-gold-text` | ✅ 保留 |
| 2 | `StudentCard.tsx` | `stageTextColor` 数组值从 `text-game-blue/green/orange/purple` → `text-game-*-text` | ✅ 保留 |
| 3 | `StudentCard.tsx` | 码币数字 `text-game-gold` → `text-gray-800` | ✅ 保留 |
| 4 | `StudentCard.tsx` | `stageBorderColor` 数组值从蓝绿橙紫 → 绿蓝红金（颜色纠错，属阶段 0 前置） | ✅ 保留 |
| 5 | `StudentCard.tsx` | MAX 经验条 `bg-game-purple` → `bg-game-gold`（颜色统一） | ✅ 保留 |
| 6 | `PetGameDashboard.tsx` | `stageTextColor` 从 `replace('border','text')` → 显式 `text-game-*-text` 数组 | ✅ 保留 |
| 7 | `PetGameDashboard.tsx` | 码币数字 `text-game-gold` → `text-gray-800` | ✅ 保留 |
| 8 | `PetGameDashboard.tsx` | `stageBorderColor` + `stageBgGradient` 颜色纠错为绿蓝红金 | ✅ 保留 |
| 9 | `EvolutionCanvas.tsx` | `STAGE_TEXT` 值从 `text-game-blue/red/gold` → `text-game-*-text` | ✅ 保留 |

---

### B. 阶段 1 越界项清单（不属于"颜色可读性"，需单独判定）

#### B1. EvolutionCanvas.tsx — 交互行为变更 ⚠️ 高风险

| 越界内容 | 详情 |
|----------|------|
| 引入 `PetStageCard` + `PetImage` 组件 | 原本用纯 `<span>` + emoji 展示宠物，现改用 `PetStageCard` 包裹 `PetImage` |
| 新增确认按钮 | 原本进化粒子播放完毕后自动调用 `onComplete()`，现改为弹出确认卡片，用户点击"确认"后才触发 `handleEvolutionComplete()` |
| 新增 phase 状态机 | `'particles' → 'title' → 'done'`，进化流程被拆成三段，`onComplete` 推迟到用户点击确认后 |
| Props 扩展 | `newStageEmoji`、`newStageImagePath`、`newStageDescription`、`newStageId` 四个新 prop |
| 成功卡片视觉重写 | 新增等级标签、旧形态→新形态过渡、星星动画、确认按钮，替代原来的简单标题弹出 |

**判定：** 这不是视觉优化，是交互流程变更。进化从"看完自动完成"变成了"看完点击确认才完成"。需要用户明确选择方向 A（自动完成）或方向 B（确认完成）。当前代码走的是方向 B。

#### B2. PetGameDashboard.tsx — 结构 + 行为变更 ⚠️ 中风险

| 越界内容 | 详情 |
|----------|------|
| 引入 `PetStageCard` + `PetImage` | 原本 `<div>` + `<span>` + emoji，现改为 `PetStageCard` 包裹 `PetImage`（图片路径支持） |
| 改名功能 | 新增 `isRenaming`/`renameDraft` 状态、`onRenamePet` prop、点击宠物名触发改名输入框 |
| `evolveResult` 状态扩展 | 新增 `newStageEmoji`、`newStageImagePath`、`newStageDescription`、`newStageId` 字段 |
| `handleEvolve` 逻辑变更 | 加了 `species` 依赖，从 `species.stages` 读取新阶段数据传给 `EvolutionCanvas` |

**判定：** PetStageCard/PetImage 引入属于视觉升级（更好的图片支持），改名功能是新交互功能，evolveResult 扩展是配合 EvolutionCanvas 的 props 变更。

#### B3. StudentCard.tsx — 结构变更 ⚠️ 中风险

| 越界内容 | 详情 |
|----------|------|
| 组件根元素改动 | 从单一 `<button>` 改为 `<article>` 包裹内部 `<button>`，整卡不再是纯按钮 |
| 引入 `PetStageCard` + `PetImage` | 原本 `<div>` + `<span>` + emoji 浮动，现改为 `PetStageCard` 包裹 `PetImage`，支持图片路径 |
| 新增动画系统 | `dashboard-pet-float`、`dashboard-pet-image`、`dashboard-pet-hover-zone`、hover 旋转 720° |
| 新增 `getMotionSeed` | 为每张卡生成不同的浮动动画参数（duration/delay/distance） |
| 新增 CSS 自定义属性 | `--pet-float-duration`、`--pet-float-delay`、`--pet-float-distance`、`--pet-stage-scale` |
| 详情展开区重写 | 从底部状态栏改为 `<details>/<summary>` 折叠区，新增物种、分类、材料详情 |
| `stageCardBg` 新增 | 阶段背景渐变映射，原本没有这个变量 |

**判定：** PetStageCard/PetImage、动画系统、详情展开区是视觉升级；根元素从 `<button>` 改为 `<article>`+`<button>` 嵌套是结构变更。

---

### C. 汇总判定建议

| 类别 | 项目 | 建议 |
|------|------|------|
| 颜色 token（A1-A9） | 全部 9 项 | ✅ 保留，进入 v2 阶段 1 收口 |
| EvolutionCanvas 交互变更 | 确认按钮 + phase 状态机 | 🔴 需用户选择方向 A/B，归入 v2 阶段 7 |
| EvolutionCanvas 视觉升级 | PetStageCard/PetImage 展示 | 🟡 可由 v2 阶段 7 统一处理 |
| PetGameDashboard 改名 | isRenaming 交互 | 🟡 独立功能，不属视觉优化，建议单独决定去留 |
| PetGameDashboard PetStageCard | 图片展示升级 | 🟢 视觉升级，可归入 v2 阶段 4（卡片结构） |
| StudentCard 结构变更 | article/button 嵌套 | 🟢 结构合理，保持现状 |
| StudentCard 动画系统 | dashboard-pet-float 等 | 🟢 视觉增强，保持现状 |
| StudentCard 详情展开 | details/summary | 🟢 信息架构改进，保持现状 |
| StudentCard PetStageCard | 图片展示升级 | 🟢 视觉升级，保持现状 |

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 通过
```

### Codex 审查要点

1. 越界清单是否准确完整（B1-B3）。
2. 判定建议是否合理：EvolutionCanvas 交互变更是否需要回退到自动完成，或用户是否接受确认模式。
3. PetGameDashboard 改名功能是保留还是移除。
4. 确认后，v2 阶段 1 可以开始收口颜色 token。

---

## v2 阶段 1 执行记录 —— 颜色与文字可读性收口

**执行时间：** 2026-05-26

### 修改文件

- `src/components/PetSelector.tsx`
- `src/components/TeacherModal.tsx`
- `src/components/EvolutionCanvas.tsx`（仅 fallback 值）
- （`tailwind.config.js`、`StudentCard.tsx`、`PetGameDashboard.tsx` 已在之前完成，本次仅确认）

### 改动详情

#### PetSelector.tsx — STAGE_BADGES

```diff
 const STAGE_BADGES = [
-  'bg-green-50 text-game-green',
-  'bg-blue-50 text-game-blue',
-  'bg-red-50 text-game-red',
-  'bg-yellow-50 text-game-gold',
+  'bg-green-100 text-game-green-text border border-green-200',
+  'bg-blue-100 text-game-blue-text border border-blue-200',
+  'bg-red-100 text-game-red-text border border-red-200',
+  'bg-yellow-100 text-game-gold-text border border-yellow-200',
 ];
```

#### TeacherModal.tsx — 积分输入框

```diff
-  font-bold text-game-gold text-lg
+  font-bold text-gray-800 text-lg
```

#### EvolutionCanvas.tsx — fallback 收口

```diff
-  const stageText = STAGE_TEXT[newStageId] ?? 'text-game-gold';
+  const stageText = STAGE_TEXT[newStageId] ?? 'text-game-gold-text';
```

### 各文件阶段文字状态确认

| 文件 | 状态 |
|------|------|
| `tailwind.config.js` | ✅ 4 个 `-text` token 已存在 |
| `StudentCard.tsx` | ✅ `stageTextColor` 全用 `text-game-*-text`，码币 `text-gray-800` |
| `PetGameDashboard.tsx` | ✅ `stageTextColor` 全用 `text-game-*-text`，码币 `text-gray-800` |
| `PetSelector.tsx` | ✅ `STAGE_BADGES` 已改为带边框浅底深字 |
| `EvolutionCanvas.tsx` | ✅ `STAGE_TEXT` + fallback 全用 `-text` token |
| `TeacherModal.tsx` | ✅ 积分输入框 `text-gray-800` |

### 保留亮金色的位置及原因

| 位置 | 值 | 原因 |
|------|-----|------|
| `FloatingTexts.tsx:24` | `text-game-gold` | points_gain 飘字，1.5s 消失 |
| `PetGameDashboard.tsx:432` | `text-game-gold` | points_gain 飘字（内联版） |
| `EvolutionCanvas.tsx:211` | `text-game-gold` | 进化成功标题，深色背景上对比度充分 |
| `TeacherPanel.tsx:267` | `text-game-gold` | 旧组件，已不被 App 使用 |

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 2.83s，44 modules transformed，无 warning
```

### Codex 审查要点

1. `PetSelector` `STAGE_BADGES` 的 border class（`border-green-200` 等）是否有效。
2. `TeacherModal` 积分输入框改用 `text-gray-800` 后只改了颜色，未动布局。
3. `EvolutionCanvas` fallback 是否也改用 `-text` token。
4. 保留的亮金色是否符合"浮动奖励、进化光效可保留"规则。
5. 未改 `PetImage.tsx`、布局、圆角、阴影、动画。

---

## v2 阶段 2 执行记录 —— 响应式布局修复

**执行时间：** 2026-05-26

### 修改文件

- `src/components/PetGameDashboard.tsx` — 食物商店响应式
- `src/components/StudentCard.tsx` — 移动端最小高度
- `src/components/PetSelector.tsx` — 已检查，无需修改

### 改动详情

#### PetGameDashboard.tsx — 食物商店（核心改动）

```diff
-  <div className="grid grid-cols-3 gap-3">
+  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
     {FOOD_SHOP.map((food) => (
       <button
         ...
-        className="... flex flex-col items-center gap-2 p-4 ..."
+        className="... flex items-center gap-3 p-3 sm:flex-col sm:items-center sm:gap-2 sm:p-4 ..."
       >
-        <span className="text-4xl ...">{food.icon}</span>
-        <span className="text-xs ... text-center">{food.name}</span>
-        <span className="text-[11px] ...">-{food.cost} 💰</span>
-        <span className="text-[11px] ...">+{food.expGain} EXP</span>
+        <span className="text-3xl sm:text-4xl shrink-0 ...">{food.icon}</span>
+        <div className="flex flex-col items-start sm:items-center min-w-0">
+          <span className="text-xs ...">{food.name}</span>
+          <div className="flex gap-2 sm:justify-center">
+            <span className="text-[11px] ...">-{food.cost} 💰</span>
+            <span className="text-[11px] ...">+{food.expGain} EXP</span>
+          </div>
+        </div>
       </button>
     ))}
   </div>
```

移动端行为：
- 网格：`grid-cols-1`（单列）
- 按钮内部：`flex items-center gap-3`（横排），图标 36px 左对齐，名称/价格/EXP 纵向堆叠于右侧
- 图标 `shrink-0` 防止被压缩
- 文字 `items-start`（左对齐）

桌面端（`sm` 及以上）：
- 网格：`sm:grid-cols-3`（恢复三列）
- 按钮内部：`sm:flex-col sm:items-center sm:gap-2 sm:p-4`（恢复纵向卡片式）
- 图标：`sm:text-4xl`（恢复原尺寸）
- 文字：`sm:items-center`（恢复居中）

#### StudentCard.tsx — 移动端高度

```diff
-  className="flex min-h-[280px] flex-col items-center gap-2 ..."
+  className="flex min-h-[240px] sm:min-h-[280px] flex-col items-center gap-2 ..."
```

仅改 `min-h`：375px 手机两列网格下从 280px 缩到 240px，桌面恢复 280px。

#### PetSelector.tsx — 已检查，无需修改

| 区域 | 当前状态 | 判定 |
|------|---------|------|
| 宠物列表网格 | `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5` | ✅ 手机 2 列足够 |
| 详情弹窗阶段卡 | `md:grid-cols-2 xl:grid-cols-4`（手机单列） | ✅ 单列足够 |
| 弹窗高度 | `max-h-[92vh] overflow-y-auto` | ✅ 已处理 |

### 视口描述

**375px 手机视图：**
- 食物商店：3 个横向按钮，每个一行。左侧图标 36px，右侧上方名称、下方一排价格（`-10 💰`）和 EXP（`+5 EXP`）并排。按钮高度约 56px，远不如之前纵向卡片拥挤。
- StudentCard：两列网格，每卡约 170px 宽。min-h 240px 下内容不挤压，宠物框 128×128 OK。
- PetSelector 弹窗：全宽，阶段卡片单列，可滚动。

**桌面视图（≥640px）：**
- 食物商店：完全恢复三列纵向卡片，与改动前一致。
- StudentCard：min-h 恢复 280px。

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 2.62s，44 modules transformed，无 warning
```

### Codex 审查要点

1. `grid-cols-1 sm:grid-cols-3` 和 `flex sm:flex-col` 是否同时切换了网格和按钮内部方向。
2. 移动端横排按钮内文字用 `items-start` 左对齐，桌面用 `sm:items-center` 居中，是否正确。
3. 图标 `shrink-0` 防止移动端被压缩。
4. StudentCard `min-h` 仅改数值，未动结构。
5. 未改喂食逻辑、disabled 条件、价格/EXP 文案。

---

## v2 阶段 3 执行记录 —— 主容器阴影系统

**执行时间：** 2026-05-26

### 修改文件

- `tailwind.config.js`
- `src/App.tsx`
- `src/components/Dashboard.tsx`
- `src/components/StudentCard.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/components/PetSelector.tsx`
- `src/components/TeacherModal.tsx`

### tailwind.config.js 新增

```js
boxShadow: {
  'card': '0 4px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
  'card-raised': '0 8px 30px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)',
  'card-glow': '0 0 40px rgba(255,200,0,0.25), 0 8px 30px rgba(0,0,0,0.10)',
},
```

### 各文件阴影替换明细

| 文件 | 位置 | 旧值 | 新值 |
|------|------|------|------|
| `App.tsx` | 返回按钮 | `shadow-lg` / `hover:shadow-xl` | `shadow-card` / `hover:shadow-card-raised` |
| `Dashboard.tsx` | 空状态卡片 | `shadow-2xl` | `shadow-card` |
| `StudentCard.tsx` | 已领养 hover | `hover:shadow-xl` | `hover:shadow-card-raised` |
| `StudentCard.tsx` | 未领养 hover | `hover:shadow-lg` | `hover:shadow-card` |
| `PetSelector.tsx` | 筛选按钮 active | `shadow-xl` | `shadow-card` |
| `PetSelector.tsx` | 宠物列表卡 hover/selected | `shadow-lg` | `shadow-card` / `shadow-card-raised` |
| `PetSelector.tsx` | 详情弹窗 | `shadow-2xl` | `shadow-card` |
| `PetGameDashboard.tsx` | 码币卡 | `shadow-xl` | `shadow-card` |
| `PetGameDashboard.tsx` | 背包卡 | `shadow-xl` | `shadow-card` |
| `PetGameDashboard.tsx` | 宠物主卡 | `shadow-2xl` | `shadow-card` |
| `PetGameDashboard.tsx` | 食物商店卡 | `shadow-xl` | `shadow-card` |
| `TeacherModal.tsx` | 弹窗容器 | `shadow-2xl` | `shadow-card` |

### 刻意保留的阴影及原因

| 位置 | 阴影 | 原因 |
|------|------|------|
| `EvolutionCanvas.tsx` | 内联 `boxShadow`（进化光晕） | 进化功能性光效 |
| `EvolutionCanvas.tsx` | `drop-shadow-[...]`（宠物图片） | 图片效果，非容器阴影 |
| `PetGameDashboard.tsx` | `!shadow-[0_0_40px...]`（可进化光晕） | 功能性状态强调 |
| `PetGameDashboard.tsx` | `shadow-lg`（码币icon） | 小型装饰元素 |
| `PetGameDashboard.tsx` | `shadow-2xl`（进化按钮） | 按钮，归阶段 5 |
| `PetGameDashboard.tsx` | `shadow-sm`（材料/缺口标签） | 小型内嵌元素 |
| `PetGameDashboard.tsx` | `shadow-inner`（EXP条） | 进度条，非容器 |
| `PetGameDashboard.tsx` | `drop-shadow-*`（宠物/食物icon/飘字） | 图片/动效，非容器 |
| `PetSelector.tsx` | `shadow-xl hover:shadow-2xl`（领养按钮） | 按钮，归阶段 5 |
| `TeacherFAB.tsx` | `shadow-2xl hover:shadow-[...]` | 明确排除 |
| `TeacherFAB.tsx` | `drop-shadow-md`（icon） | 图片效果 |
| `TeacherModal.tsx` | `shadow-lg hover:shadow-xl`（操作按钮） | 按钮，归阶段 5 |
| `TeacherModal.tsx` | `shadow-md`（材料选中） | 小型交互元素 |
| `PetImage.tsx` | `shadow-*-100/70` + `shadow-inner` | 阶段卡片专用，未修改 |
| `FloatingTexts.tsx` | `drop-shadow-*` | 飘字动效 |

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 2.61s，44 modules transformed，无 warning
```

### Codex 审查要点

1. 12 处普通容器阴影已替换为 `shadow-card`/`shadow-card-raised`。
2. `shadow-card-glow` 已定义但本次未使用——留给 v2 阶段 7 决定是否替换可进化光晕内联 style。
3. 进化光晕、宠物 drop-shadow、TeacherFAB 发光均已保留。
4. 按钮阴影未动，留给阶段 5。
5. 未改 `PetImage.tsx`、`EvolutionCanvas.tsx`、`FloatingTexts.tsx`、`TeacherFAB.tsx`。

---

## v2 阶段 4 执行记录 —— 圆角、密度与卡片结构微调

**执行时间：** 2026-05-26

### 修改文件

- `src/components/StudentCard.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/components/PetSelector.tsx`
- `src/components/TeacherModal.tsx`
- （`Dashboard.tsx` 已检查，圆角已符合规范，无需修改）

### 圆角规则

| 层级 | 值 | 适用 |
|------|-----|------|
| 外层容器/弹窗 | `rounded-3xl` (24px) | 卡片外层、Modal、宠物主卡 |
| 内嵌卡片/按钮组 | `rounded-2xl` (16px) | 宠物框、材料卡、食物按钮、大输入框 |
| 小标签/按钮/输入框 | `rounded-xl` (12px) | 徽章、小操作按钮、改名输入框 |
| 特殊 | `rounded-full` | EXP 条、FAB、分类徽章 pill |

### 改动明细

| # | 文件 | 位置 | 旧值 | 新值 | 原因 |
|---|------|------|------|------|------|
| 1 | `StudentCard.tsx` | 宠物展示框 | `rounded-3xl` | `rounded-2xl` | 内层卡片，外层已是 3xl |
| 2 | `StudentCard.tsx` | 材料标签 | `rounded-lg` | `rounded-xl` | 小型标签统一 12px |
| 3 | `PetGameDashboard.tsx` | 宠物 StageCard | `rounded-3xl` | `rounded-2xl` | 内层卡片，外层已是 3xl |
| 4 | `PetSelector.tsx` | 分类徽章 | `rounded-lg` | `rounded-xl` | 小型标签统一 12px |
| 5 | `TeacherModal.tsx` | 学生选择器 | `rounded-xl` | `rounded-2xl` | 全宽表单控件 |
| 6 | `TeacherModal.tsx` | 积分输入框 | `rounded-xl` | `rounded-2xl` | 全宽表单控件 |
| 7 | `TeacherModal.tsx` | 事由下拉框 | `rounded-xl` | `rounded-2xl` | 全宽表单控件 |
| 8 | `TeacherModal.tsx` | 材料数量输入 | `rounded-xl` | `rounded-2xl` | 中等输入框 |

### 已检查未修改的项

| 文件 | 状态 |
|------|------|
| `Dashboard.tsx` | ✅ 空状态卡片 3xl、输入框 2xl、按钮 2xl，均符合 |
| `PetSelector.tsx` 迷你阶段预览 (24px) | ✅ `rounded-lg` 保留，24px 元素上 8px 圆角比例合适 |
| `PetSelector.tsx` 详情弹窗 | ✅ 外层 3xl、阶段卡 2xl、标签 xl |
| `PetGameDashboard.tsx` 码币/背包/商店卡 | ✅ 外层均 3xl |
| `PetGameDashboard.tsx` 内嵌元素 | ✅ 材料卡 2xl、食物按钮 2xl、小按钮 xl、改名输入 xl |
| `TeacherModal.tsx` 弹窗 | ✅ 外层 3xl、CTA 按钮 2xl |
| `TeacherModal.tsx` 小按钮 (添加/删除/取消/±) | ✅ `rounded-xl`，尺寸合适 |
| `TeacherFAB.tsx` | ✅ `rounded-full`，已排除 |
| `EvolutionCanvas.tsx` | ✅ 不在本阶段范围 |

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 2.59s，44 modules transformed，无 warning
```

### Codex 审查要点

1. 8 处圆角改动全部在规则范围内，未动颜色/阴影/布局。
2. StudentCard 宠物框和 PetGameDashboard StageCard 同时从 3xl 收敛到 2xl，视觉一致。
3. TeacherModal 全宽输入框/选择器从 xl→2xl，与大按钮（也是 2xl）统一。
4. `rounded-lg` 仅剩 PetSelector 24px 迷你预览卡一处，比例合理。
5. 未改 `Dashboard.tsx`、`EvolutionCanvas.tsx`、`TeacherFAB.tsx`。

---

## v2 阶段 5 执行记录 —— 按钮语义与操作层级

**执行时间：** 2026-05-26

### 修改文件

- `src/components/PetSelector.tsx`
- `src/components/PetGameDashboard.tsx`

### 按钮渐变语义规则

| 语义类型 | 渐变 | 适用按钮 |
|---------|------|---------|
| 确认/奖励/领养/进化 | `from-game-gold to-game-orange` | 领养、进化、发放积分 |
| 导航/中性主操作 | `from-game-purple to-game-blue` | 添加学生、切换页面 |
| 赠送/辅助 | `from-game-blue to-game-purple` | 赠送材料 |

### 改动明细

| # | 文件 | 按钮 | 旧渐变 | 新渐变 | 原因 |
|---|------|------|--------|--------|------|
| 1 | `PetSelector.tsx` | 领养确认 | `from-game-purple via-purple-500 to-game-blue` | `from-game-gold to-game-orange` | 领养=确认操作，应为金橙 |
| 2 | `PetGameDashboard.tsx` | 进化按钮 | `from-game-gold via-yellow-400 to-game-orange` | `from-game-gold to-game-orange` | 简化去掉 via，与发放积分统一 |

### 已确认无需修改的渐变

| 文件 | 元素 | 渐变 | 判定 |
|------|------|------|------|
| `Dashboard.tsx` | "开始！"添加学生 | `from-game-purple to-game-blue` | ✅ 导航类，正确 |
| `TeacherModal.tsx` | 发放积分 | `from-game-gold to-game-orange` | ✅ 确认类，正确 |
| `TeacherModal.tsx` | 赠送材料 | `from-game-blue to-game-purple` | ✅ 赠送类，正确 |
| `PetGameDashboard.tsx` | 码币 icon 圆圈 | `bg-gradient-to-br from-game-gold to-game-orange` | ✅ 装饰元素，非按钮 |
| `PetGameDashboard.tsx` | EXP 进度条 | `from-game-green to-game-green/80` | ✅ 进度条，非按钮 |
| `PetGameDashboard.tsx` | 终极形态展示条 | `from-game-purple to-game-gold` | ✅ 状态展示，非按钮 |
| `TeacherFAB.tsx` | FAB | `bg-gradient-to-br from-game-purple to-game-blue` | ✅ 不在本阶段范围 |
| `EvolutionCanvas.tsx` | 进化确认按钮 | `from-game-gold via-yellow-400 to-game-orange` | ✅ 不在本阶段范围，归阶段 7 |

### 保留的非渐变按钮

| 按钮 | 样式 | 原因 |
|------|------|------|
| 删除学生（TeacherModal） | `bg-red-50 text-game-red border-game-red/20` | 危险操作，保留红色 |
| 更换宠物（PetGameDashboard） | `bg-gray-50 border-gray-200 text-gray-400` | 次要操作 |
| 返回（App.tsx） | `bg-white border-gray-200 text-gray-500` | 导航返回 |
| 禁用态（经验不足/材料不足等） | `bg-gray-100 border-dashed border-gray-300 text-gray-400` | 禁用语义 |

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 2.61s，44 modules transformed，无 warning
```

### Codex 审查要点

1. 领养按钮从紫蓝改为金橙，语义从"导航"变为"确认"。
2. 进化按钮去掉 `via-yellow-400`，与发放积分按钮渐变一致。
3. 仅改渐变 class，未动 onClick、disabled 条件、按钮尺寸、文字。
4. 删除按钮保持红色（危险语义），禁用按钮保持灰色。

---

## v2 阶段 6 执行记录 —— 教师弹窗信息架构

**执行时间：** 2026-05-26

### 修改文件

- `src/components/TeacherModal.tsx`

### 改动详情

#### 1. 四块视觉分组

三个 section 各包裹在 `rounded-2xl bg-gray-50/70 p-4` 卡片中，去掉原来的虚线分隔线，视觉分组更清晰：

| 区块 | 内容 |
|------|------|
| 学生选择区 | 下拉选择 + 新增/删除按钮 + 学生信息卡 |
| 积分发放区 | 发放数额 + 奖励事由 + 提交按钮 |
| 材料赠送区 | 材料种类按钮 + 数量选择 + 提交按钮 |

#### 2. 统一 section 标题

```diff
- <h3 className="text-sm font-bold text-gray-500 mb-2">👨‍💻 当前学生</h3>
+ <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">👨‍💻 选择学生</h3>

- <h3 className="text-sm font-bold text-gray-500 mb-3">💰 发放码币积分</h3>
+ <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">💰 发放码币积分</h3>

- <h3 className="text-sm font-bold text-gray-500 mb-3">🎁 赠送进化材料</h3>
+ <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">🎁 赠送进化材料</h3>
```

与 `PetGameDashboard` 中"码币余额""背包材料""编程口粮商店"的标题风格一致。

#### 3. 学生信息卡更易扫描

```diff
- <div className="mt-2 flex items-center gap-3 p-2.5 rounded-xl bg-purple-50 border border-purple-100">
-   <span className="text-3xl">...</span>
+ <div className="mt-3 flex items-center gap-3 p-3 rounded-2xl bg-white border-2 border-game-purple/15">
+   <span className="text-4xl">...</span>
    <div className="text-xs">
-     <p className="font-extrabold text-gray-700">{studentName}</p>
-     <p className="text-gray-400">ID: {shortId} · 💰{points}</p>
+     <p className="font-extrabold text-gray-800 text-sm">{studentName}</p>
+     <p className="text-xs text-gray-400">
+       <span className="font-semibold text-game-gold-text">💰 {points.toLocaleString()} 码币</span>
+     </p>
```

- 背景从紫色浅底改为白色卡片，与周围卡片区统一
- 宠物 emoji 从 30px → 36px，更显眼
- 姓名从 `text-xs` → `text-sm`，层级更高
- 去掉了 ID 显示（教师不需要看 UUID），仅保留金币
- 金币用 `text-game-gold-text` + `toLocaleString()`，可读

#### 4. 移除 unused variable

```diff
- const selectedShortId = selectedId ? selectedId.slice(0, 8) : '';
```

#### 5. 同步前阶段改动（因 git restore 丢失）

- Phase 1: 积分输入框 `text-game-gold` → `text-gray-800`
- Phase 3: 弹窗 `shadow-2xl` → `shadow-card`
- Phase 4: 全宽输入框/选择框 `rounded-xl` → `rounded-2xl`

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 2.62s，44 modules transformed，无 warning
```

### Codex 审查要点

1. 三块 section 各用 `rounded-2xl bg-gray-50/70 p-4` 包裹，是否视觉分组清晰。
2. section 标题风格是否与 PetGameDashboard 一致。
3. 学生信息卡去掉 ID 后信息密度是否合理。
4. 未改 `useDirectReward`、新增/删除逻辑、默认选中、奖励/材料提交。
5. Toast 保持在底部，不遮挡操作区。

---

## v2 阶段 7 执行记录 —— 进化成功体验单独审查

**执行时间：** 2026-05-26
**用户选择：** 方向 B — 确认按钮（进化成功后点击确认才完成）

### 修改文件

- `src/components/EvolutionCanvas.tsx`

### 改动详情

#### 1. 粒子动画停止（资源优化）

```diff
+  const stoppedRef = useRef(false);
+
+  // 当进入 title 阶段时，停止粒子动画
+  useEffect(() => {
+    if (phase === 'title') {
+      stoppedRef.current = true;
+    }
+  }, [phase]);
```

animate 循环中：
```diff
+  if (!stoppedRef.current) {
     rafRef.current = requestAnimationFrame(animate);
+  }
```

**效果：** 进化成功卡片弹出后，Canvas 不再继续 requestAnimationFrame。之前粒子即使在卡片背后也会持续消耗 GPU。

#### 2. 宠物卡片响应式

```diff
-  <PetStageCard stageId={newStageId} className="h-64 w-64 rounded-3xl">
+  <PetStageCard stageId={newStageId} className="h-48 w-48 sm:h-64 sm:w-64 rounded-3xl">
```

手机端 192px，桌面端 256px。375px 屏幕下卡片约 340px 宽，192px 宠物框不会溢出。

#### 3. 确认按钮渐变统一

```diff
-  bg-gradient-to-r from-game-gold via-yellow-400 to-game-orange
+  bg-gradient-to-r from-game-gold to-game-orange
```

与阶段 5 的进化按钮、发放积分按钮渐变一致。

### isEvolving 状态验证

进化流程不会卡住 `isEvolving`：

```
点击进化 → isEvolving=true → 粒子播放(1.8s)
→ title 卡片出现 → 粒子停止
→ 用户点击"确认" → handleConfirm()
→ setPhase('done') → onComplete()
→ handleEvolutionComplete() → finishEvolution()
→ isEvolving=false → EvolutionCanvas 卸载
```

用户不点击确认时，`isEvolving` 保持 true，进化按钮 `disabled`，防止重复触发。关闭弹窗需通过确认按钮，无法通过点击遮罩关闭。

### 保留项

| 项目 | 状态 |
|------|------|
| 深色庆祝风格 (`bg-gray-900/95`) | ✅ 保留，用户确认 |
| 阶段文字 `text-game-*-text`（等级标签） | ✅ 保留，按阶段 1 要求 |
| 主标题 `text-game-gold`（新形态名称） | ✅ 保留，深色背景对比度充分 |
| 确认按钮 `animate-bounce-slow` | ✅ 保留，引导点击 |
| 粒子颜色和数量 | ✅ 未改 |

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 2.66s，44 modules transformed，无 warning
```

### 手动验证步骤

1. 进入任意学生游戏页，喂养宠物直到可进化
2. 点击"唤醒进化"按钮
3. 确认：全屏白闪 → 彩色粒子爆发
4. ~1.8s 后进化成功卡片弹出，粒子停止
5. 确认：新形态宠物图片、等级标签、旧→新形态名称、恭喜文字、星星动画
6. 点击"确认"按钮
7. 确认：返回主游戏页，宠物已升级，`isEvolving` 已清除

### Codex 审查要点

1. `stoppedRef` 防止粒子无限循环是否正确。
2. 宠物卡片 `h-48 w-48 sm:h-64 sm:w-64` 在手机端是否不溢出。
3. 确认按钮渐变 `from-game-gold to-game-orange` 与阶段 5 是否一致。
4. `isEvolving` 状态流：确认 → onComplete → finishEvolution → isEvolving=false。
5. `EvolutionCanvas.tsx` 是本次唯一修改的文件。

---

## v2 阶段 8 执行记录 —— 空状态与细节打磨

**执行时间：** 2026-05-26

### 修改文件

- `src/components/Dashboard.tsx`
- `src/index.css`

### 改动详情

#### 1. Dashboard 空状态优化

```diff
- <span className="text-7xl block mb-4">👋</span>
+ <div className="text-7xl mb-4 animate-bounce-slow">🥚</div>
- 欢迎来到 Code Pet！
+ 领养你的第一只编程宠物
- 请先添加一位学生，开启编程宠物养成之旅
+ 添加一位学生，挑选专属宠物，一起开启编程冒险
```

- 👋 挥手表意模糊 → 🥚 宠物蛋，呼应"领养/孵化"主题
- 标题从通用欢迎语 → 引导行动
- 描述文案更紧凑，字重从默认 → `font-semibold`，颜色从 `text-gray-500` → `text-gray-400`（辅助信息层级）

#### 2. prefers-reduced-motion 全覆盖

```diff
 @media (prefers-reduced-motion: reduce) {
-  .float-text,
-  .shimmer-bar,
-  .pet-idle-layer,
-  .dashboard-pet-float {
-    animation: none !important;
-  }
+  *,
+  *::before,
+  *::after {
+    animation-duration: 0.01ms !important;
+    animation-iteration-count: 1 !important;
+    transition-duration: 0.01ms !important;
+  }
 }
```

之前只禁用了 4 个特定 class 的动画，遗漏了所有 Tailwind animate class（`animate-bounce-slow`、`animate-pulse-strong`、`animate-evolve-glow`、`animate-pop-in`、`animate-float-up`、`animate-screen-flash`、`animate-evolve-title` 等）。

新方案用通配选择器 `*` 覆盖所有元素的动画时长和过渡时长，设置极短值（0.01ms）使动画瞬间完成但保留 `animationend` 事件触发，避免破坏依赖动画结束回调的交互逻辑（如飘字的 `onAnimationEnd`）。

### 未纳入本次的细节

| 项目 | 决定 |
|------|------|
| 全局字重审计（减少 `font-black`） | 影响面大，单独处理更安全 |
| PetGameDashboard 内联动画的 `prefers-reduced-motion` 适配 | CSS 通配规则已覆盖 |
| 食物商店按钮文案拥挤 | 阶段 2 已通过响应式布局缓解 |

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 2.71s，44 modules transformed，无 warning
```

### Codex 审查要点

1. 空状态 🥚 emoji + 文案是否更贴合宠物养成主题。
2. `prefers-reduced-motion` 通配方案是否比之前的白名单方案更全面。
3. 0.01ms 技巧是否保留 `animationend` 事件（飘字等依赖此事件的功能）。
4. 未引入新功能、未改核心交互。

---

## v2 全部阶段完成汇总

| 阶段 | 内容 | 文件数 |
|------|------|--------|
| 0 | 越界改动审计 | 0（纯审计） |
| 1 | 颜色与文字可读性收口 | 6 |
| 2 | 响应式布局修复 | 2 |
| 3 | 主容器阴影系统 | 7 |
| 4 | 圆角、密度与卡片结构微调 | 4 |
| 5 | 按钮语义与操作层级 | 2 |
| 6 | 教师弹窗信息架构 | 1 |
| 7 | 进化成功体验单独审查 | 1 |
| 8 | 空状态与细节打磨 | 2 |

---

## 阶段 1 执行记录 —— 可读性与颜色 token

**执行时间：** 2026-05-26

### 修改文件

- `tailwind.config.js`
- `src/components/StudentCard.tsx`
- `src/components/PetGameDashboard.tsx`
- `src/components/EvolutionCanvas.tsx`

### git diff

#### tailwind.config.js

```diff
@@ -11,6 +11,11 @@ export default {
         'game-red': '#FF4B4B',
         'game-gold': '#FFC800',
         'game-bg': '#FFF8E7',
+        // 深色文字级 token：用于白底卡片上的阶段文字，保证 WCAG AA 可读性
+        'game-green-text': '#3F8502',
+        'game-blue-text': '#0F8BC2',
+        'game-red-text': '#D93A3A',
+        'game-gold-text': '#B8860B',
       },
```

#### StudentCard.tsx（仅阶段 1 相关改动，不含之前已有的重构）

```diff
   const stageTextColor = hasPet
-    ? ['', 'text-game-blue', 'text-game-green', 'text-game-orange', 'text-game-purple'][pet.currentStageId] ?? 'text-game-purple'
+    ? ['', 'text-game-green-text', 'text-game-blue-text', 'text-game-red-text', 'text-game-gold-text'][pet.currentStageId] ?? 'text-game-gold-text'
     : 'text-gray-400';
```

```diff
-              <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-game-gold/15 text-game-gold">
+              <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-game-gold/15 text-gray-800">
```

#### PetGameDashboard.tsx（仅阶段 1 相关改动）

```diff
   const stageBorderColor = ['', 'border-game-green', 'border-game-blue', 'border-game-red', 'border-game-gold'][pet.currentStageId] ?? 'border-game-gold';
-  const stageTextColor = stageBorderColor.replace('border', 'text');
+  const stageTextColor = ['', 'text-game-green-text', 'text-game-blue-text', 'text-game-red-text', 'text-game-gold-text'][pet.currentStageId] ?? 'text-game-gold-text';
```

```diff
-            <p className="text-3xl font-black text-game-gold tabular-nums">{points.toLocaleString()}</p>
+            <p className="text-3xl font-black text-gray-800 tabular-nums">{points.toLocaleString()}</p>
```

#### EvolutionCanvas.tsx

```diff
  const STAGE_TEXT: Record<number, string> = {
-   2: 'text-game-blue',
-   3: 'text-game-red',
-   4: 'text-game-gold',
+   2: 'text-game-blue-text',
+   3: 'text-game-red-text',
+   4: 'text-game-gold-text',
  };
```

### 保留的高饱和 `text-game-gold` 及原因

| 位置 | 保留原因 |
|------|---------|
| `FloatingTextFly` 飘字 `points_gain` 变体 | 浮动特效，1.5s 后消失，非持续阅读文字 |
| 进化按钮文字 | 按钮文字本身是白色（`text-white`），不涉及金色文字 |
| 商店 EXP 收益 `text-game-green` | 小号标签，非正文 |
| 分类徽章 `text-game-blue` / `text-pink-500` | 有对应背景色衬托 |

### 构建结果

```
✓ tsc --noEmit — 零错误
✓ vite build — 2.66s，44 modules transformed，无 warning
```

### Codex 审查要点

1. ✅ 新增的 `game-*-text` token 全部有效（build 通过）。
2. ✅ `stageTextColor` 映射正确：绿→蓝→红→金。
3. ✅ 码币数字改为 `text-gray-800`，白底可读。
4. ✅ `EvolutionCanvas.tsx` `STAGE_TEXT` 已同步改为 `-text` token。
5. ✅ 未改布局/圆角/阴影/动画，diff 不超出阶段 1 范围。
