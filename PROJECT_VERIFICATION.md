# Project Verification

本文件定义“完成”之前必须做什么检查。不能只写完成，要记录实际检查结果。

最后更新：2026-05-26

## 基础验证命令

```powershell
npm run build
```

通过标准：

- TypeScript 编译无错误。
- Vite build 成功。
- 没有新增必须处理的 warning。

最近结果：

```text
通过。最近一次阶段 8 审查时 `npm run build` 成功，44 modules transformed。
```

## 快速只读检查

```powershell
git status --short
git diff -- <相关文件>
```

用途：

- 确认改动范围。
- 识别是否有越界文件。
- 注意：当前工作区本来就很脏，不能把所有 dirty 文件都当成本次改动。

## UI 阶段验收清单

每个 UI 阶段至少检查：

- 是否只改计划允许文件。
- 是否改了非本阶段目标。
- 是否改了核心逻辑、状态、存储、玩法数据。
- 是否保留 `onClick`、`disabled`、键盘事件等交互条件。
- 是否在移动端和桌面端都不会明显拥挤、溢出、重叠。
- 是否跑过 `npm run build`。

## 已验证的关键流程

### v2 阶段 5 按钮语义

- 领养按钮：金橙确认语义。
- 进化按钮：金橙确认语义。
- 发放积分：金橙确认语义。
- 赠送材料：蓝紫辅助语义。
- 删除学生：红色危险语义。
- 构建：通过。

### v2 阶段 6 教师弹窗

- 学生选择、积分发放、材料赠送三块分组清晰。
- `useDirectReward`、新增学生、删除学生、提交奖励逻辑未改坏。
- 构建：通过。

### v2 阶段 7 进化成功

- 点击进化后 `isEvolving=true`。
- 成功卡片出现后粒子停止继续 RAF。
- 点击“确认”调用 `onComplete()`。
- `PetGameDashboard` 清掉 `evolveResult` 并调用 `finishEvolution()`。
- `isEvolving=false` 后 `EvolutionCanvas` 卸载。
- 构建：通过。

### v2 阶段 8 空状态与 reduced-motion

- Dashboard 空状态只改文案和展示。
- `prefers-reduced-motion` 全局覆盖动画/过渡时长。
- `animationend` 仍应触发，飘字清理逻辑不应被破坏。
- 构建：通过。

## 建议的浏览器 QA

尚未在本轮文档创建中执行浏览器截图 QA。下一次 UI 收尾建议执行：

1. 启动：

```powershell
npm run dev
```

2. 打开：

```text
http://localhost:5173/
```

3. 检查视口：

- 桌面宽度。
- 375px 手机宽度。

4. 检查页面：

- Dashboard 空状态和学生卡片。
- PetSelector 列表和详情弹窗。
- PetGameDashboard 主宠物卡、背包、食物商店、进化按钮。
- TeacherModal 学生选择、积分发放、材料赠送。
- EvolutionCanvas 成功卡片。

5. 记录结果：

```text
日期：
视口：
页面：
结果：
问题：
处理：
```

## 图片资源验证

如果继续处理宠物图片，使用 `HANDOFF.md` 里的图片验证脚本。

最低标准：

- 每只宠物 4 张图。
- 每张 `1024x1024`。
- PNG。
- `Format32bppArgb` / 透明 alpha。

不要在图片任务中做 UI 改动，除非用户明确要求。
