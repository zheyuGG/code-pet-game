// ============================================================
// 游戏静态配置数据库
// 所有道具、进化链、口粮数据集中管理，便于后续数值调优
// ============================================================

import type {
  MaterialItem,
  MaterialType,
  EvolutionStage,
  FoodItem,
} from '@/types/game';

// --------------------- 1. 进化材料数据库 ---------------------

/** 4种进化材料的基础属性 */
export const MATERIAL_DATABASE: Record<MaterialType, MaterialItem> = {
  LOGIC_CHIP: {
    id: 'LOGIC_CHIP',
    name: '逻辑芯片',
    description: '蕴含逻辑推理之力，训练缜密思维',
    icon: '🔷',
    colorClass: 'text-blue-500 bg-blue-100',
  },
  ALGO_CORE: {
    id: 'ALGO_CORE',
    name: '算法核心',
    description: '凝结算法精华，提升解题效率',
    icon: '🔶',
    colorClass: 'text-orange-500 bg-orange-100',
  },
  DEBUG_JUICE: {
    id: 'DEBUG_JUICE',
    name: 'Debug药水',
    description: '神奇的调试药剂，修复Bug的必备良方',
    icon: '🧪',
    colorClass: 'text-green-500 bg-green-100',
  },
  CODE_CRYSTAL: {
    id: 'CODE_CRYSTAL',
    name: '代码结晶',
    description: '高质量编码的璀璨结晶，极为稀有',
    icon: '💎',
    colorClass: 'text-purple-500 bg-purple-100',
  },
};

/** 快速获取所有材料列表 */
export const ALL_MATERIALS: MaterialItem[] = Object.values(MATERIAL_DATABASE);

// --------------------- 2. 4阶段宠物进化链 ---------------------

/**
 * 进化阶段定义
 *
 * 进化路线：代码蛋(1) → Bug幼体(2) → 脚本兽(3) → 算法巨龙(4)
 *
 * 设计理念：
 * - 前期阶段门槛较低，让学生快速获得成就感
 * - 后期阶段需要积累更多经验 + 稀有材料，激励长期参与
 * - 每阶段材料组合呼应学习重点（逻辑→纠错→算法→综合）
 */
export const EVOLUTION_CHAIN: EvolutionStage[] = [
  {
    stageId: 1,
    name: '代码蛋',
    description: '一颗神秘的代码蛋，隐约闪烁着微光，等待着逻辑的唤醒',
    maxExp: 100,
    requiredMaterials: [
      { materialType: 'LOGIC_CHIP', count: 2 },
    ],
    visualAsset: '/assets/pets/stage-1-egg.png',
  },
  {
    stageId: 2,
    name: 'Bug幼体',
    description: '刚刚破壳的小生物，身上有些小Bug，需要细心Debug',
    maxExp: 300,
    requiredMaterials: [
      { materialType: 'LOGIC_CHIP', count: 3 },
      { materialType: 'DEBUG_JUICE', count: 2 },
    ],
    visualAsset: '/assets/pets/stage-2-larva.png',
  },
  {
    stageId: 3,
    name: '脚本兽',
    description: '掌握了脚本之力的猛兽，运行速度飞快但偶有异常',
    maxExp: 1000,
    requiredMaterials: [
      { materialType: 'ALGO_CORE', count: 3 },
      { materialType: 'DEBUG_JUICE', count: 3 },
      { materialType: 'CODE_CRYSTAL', count: 1 },
    ],
    visualAsset: '/assets/pets/stage-3-beast.png',
  },
  {
    stageId: 4,
    name: '算法巨龙',
    description: '终极形态！算法之龙翱翔于代码天空，时间复杂度 O(1)！',
    maxExp: Infinity, // 最高形态，不再需要升级经验
    requiredMaterials: [], // 最高形态，无需进化材料
    visualAsset: '/assets/pets/stage-4-dragon.png',
  },
];

/** 阶段ID → 阶段配置 快速查找表 */
export const STAGE_MAP: Record<number, EvolutionStage> = Object.fromEntries(
  EVOLUTION_CHAIN.map((stage) => [stage.stageId, stage]),
);

/** 最高进化阶段ID */
export const MAX_STAGE_ID = EVOLUTION_CHAIN.length;

// --------------------- 3. 编程口粮商店 ---------------------

/** 3种可购买的编程口粮 */
export const FOOD_SHOP: FoodItem[] = [
  {
    id: 'basic_feed',
    name: '基础口粮',
    description: '一块简单的代码饼干，能补充基本能量',
    cost: 10,
    expGain: 20,
    icon: '🍪',
  },
  {
    id: 'nutritious_meal',
    name: '营养大餐',
    description: '丰盛的算法大餐，经验值大幅提升',
    cost: 50,
    expGain: 120,
    icon: '🍱',
  },
  {
    id: 'premium_feast',
    name: '至尊编程盛宴',
    description: '传说中的全栈盛宴，让你的宠物飞速成长',
    cost: 200,
    expGain: 500,
    icon: '👑',
  },
];

/** 口粮ID → 口粮配置 快速查找表 */
export const FOOD_MAP: Record<string, FoodItem> = Object.fromEntries(
  FOOD_SHOP.map((food) => [food.id, food]),
);
