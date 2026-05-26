# 代码宠物 - Code Pet

以少儿编程课堂为背景的**虚拟宠物养成游戏**。教师通过发放"码币"和进化材料来激励学生学习，学生用这些资源喂养宠物，经历四个形态进化，最终觉醒为终极战甲/神兽。

## 截图

> TODO: 添加游戏截图

## 技术栈

| 技术 | 说明 |
|---|---|
| Vite 6 | 构建工具 |
| React 18 + TypeScript | UI 框架 |
| Tailwind CSS 3 | 样式 |
| LocalStorage | 数据持久化 |

## 快速开始

```bash
npm install
npm run dev      # 启动开发服务器 → http://localhost:5173
```

生产构建：

```bash
npm run build    # 输出到 dist/
npm run preview  # 预览构建结果
```

## 游戏机制

### 教师激励系统

教师通过右下角的苹果浮动按钮打开控制台，选择学生发放**码币**（积分）和**进化材料**。奖励事由可从预设列表中选择（"作业质量优秀"、"课堂发言积极"等）。

### 经济循环

学生用码币在口粮商店购买食物来获取经验值：

| 口粮 | 价格 | 经验值 |
|---|---|---|
| 基础口粮 | 10 码币 | +20 EXP |
| 营养大餐 | 50 码币 | +120 EXP |
| 至尊编程盛宴 | 200 码币 | +500 EXP |

### 进化系统

每种宠物拥有 4 个进化形态。当经验值达到阶段上限时，需要消耗特定的进化材料来突破：

| 阶段 | 所需经验 | 所需材料 |
|---|---|---|
| 第1阶段 | 100 EXP | 逻辑芯片 |
| 第2阶段 | 300 EXP | 逻辑芯片 + Debug药水 |
| 第3阶段 | 1000 EXP | 算法核心 + Debug药水 + 代码结晶 |
| 第4阶段 | 终极形态 | — |

进化时会触发全屏粒子爆发动画和闪烁特效。

### 宠物图鉴

共 **130 种宠物**，分两条路线：

- **酷炫路线** — 20 种科幻机甲（赛博暴龙、脉冲星凤凰、暗影机甲忍、深空利维坦等）
- **可爱路线** — 10 种萌系机甲（纳米凝胶机甲、量子猫机甲、火箭兔机甲等）
- **真实动物** — 100 种（狮子、老虎、猎豹、橘猫、布偶猫、金毛犬、熊猫、考拉等，按帅/萌分类）

每种宠物拥有独立的 4 阶命名、背景故事和外观设定。

### 互动细节

- 宠物待机时呼吸浮动、阴影同步、辉光脉冲
- 喂食时弹性反馈动画
- 进化条件满足时宠物躁动摇晃 + 金色辉光
- 所有经济行为伴随飘字特效
- 支持 `prefers-reduced-motion` 无障碍适配

## 项目结构

```
src/
├── App.tsx                    # 主路由状态机（仪表盘 / 游戏 / 教师弹窗）
├── components/
│   ├── Dashboard.tsx           # 学生卡片网格
│   ├── StudentCard.tsx         # 学生缩略卡片
│   ├── PetSelector.tsx         # 宠物图鉴浏览器与领养
│   ├── PetGameDashboard.tsx    # 主游戏界面
│   ├── PetImage.tsx            # 宠物图片（PNG / emoji 回退）
│   ├── EvolutionCanvas.tsx     # 进化粒子爆发动画
│   ├── FloatingTexts.tsx       # 飘字组件
│   ├── TeacherFAB.tsx          # 教师浮动操作按钮
│   ├── TeacherModal.tsx        # 教师发奖弹窗
│   └── TeacherPanel.tsx        # 旧版教师面板（未启用）
├── hooks/
│   ├── useSystemState.ts       # 全局学生管理
│   ├── useStudentData.ts       # 学生积分/背包/持久化
│   ├── usePetGame.ts           # 喂养/进化逻辑
│   └── useDirectReward.ts      # 教师直接发奖
├── config/
│   ├── gameConfig.ts           # 进化材料、口粮商店
│   ├── petDatabase.ts          # 130 种宠物图鉴
│   └── animalPets.ts           # 100 种真实动物数据
├── types/
│   └── game.ts                 # 核心类型定义
└── services/
    └── storageService.ts       # IStorageService 接口 + localStorage 实现
```

## 设计说明

- **存储层可替换**：`IStorageService` 接口抽象了数据持久化，当前使用 `localStorage`，未来可替换为后端 API
- **多学生架构**：系统围绕"一个教师管理多个学生"构建，每个学生拥有独立的积分、材料和宠物
- **同步安全**：积分扣减使用 `useRef` 快照机制，避免异步状态导致的重复扣款
