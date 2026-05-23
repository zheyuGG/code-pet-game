// ============================================================
// 少儿编程积分宠物养成系统 —— 核心数据类型定义 v2.0
// 新增：多学生管理、宠物图鉴数据库、双线进化体系
// ============================================================

// --------------------- 材料系统 ---------------------

/**
 * 进化材料种类（教师端发放）
 * - LOGIC_CHIP:   逻辑芯片 —— 训练逻辑思维
 * - ALGO_CORE:    算法核心 —— 掌握算法知识
 * - DEBUG_JUICE:  Debug药水 —— 调试纠错能力
 * - CODE_CRYSTAL: 代码结晶 —— 高质量编码产出
 */
export type MaterialType =
  | 'LOGIC_CHIP'
  | 'ALGO_CORE'
  | 'DEBUG_JUICE'
  | 'CODE_CRYSTAL';

/** 材料道具的静态配置属性 */
export interface MaterialItem {
  id: MaterialType;
  name: string;
  description: string;
  icon: string;
  colorClass: string;
}

/** 学生背包：材料种类 → 持有数量 的映射 */
export type Inventory = Record<MaterialType, number>;

// --------------------- 积分系统 ---------------------

export type PointChangeType =
  | 'ASSIGNMENT'
  | 'CLASS_PERFORMANCE'
  | 'FEEDING'
  | 'TEACHER_BONUS';

export interface PointLog {
  id: string;
  timestamp: number;
  amount: number;
  type: PointChangeType;
  description: string;
}

// --------------------- 进化系统 ---------------------

export interface EvolutionRequirement {
  materialType: MaterialType;
  count: number;
}

/**
 * 宠物进化阶段定义（静态配置 / 兼容旧版）
 * 保留此类型以兼容 usePetGame 的返回接口
 */
export interface EvolutionStage {
  stageId: number;
  name: string;
  description: string;
  maxExp: number;
  requiredMaterials: EvolutionRequirement[];
  visualAsset: string;
}

// --------------------- 养成系统 ---------------------

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  expGain: number;
  icon: string;
}

// --------------------- 宠物图鉴系统 (NEW v2.0) ---------------------

/** 宠物分类：酷炫科技 / 可爱Q萌 */
export type PetCategory = 'COOL' | 'CUTE';

/**
 * 宠物单阶段配置
 * 每只宠物的每个阶段拥有独立的名称、故事、视觉资源与进化条件
 */
export interface PetStageConfig {
  stageId: number;
  /** 该阶段形态名称 */
  name: string;
  /** 该阶段的进阶背景故事 */
  description: string;
  /** 展示用 emoji */
  emoji: string;
  /** 图片/动画资源路径 */
  imagePath: string;
  /** 升级到下一阶段所需累计经验值 */
  maxExp: number;
  /** 进化所需材料列表 */
  requiredMaterials: EvolutionRequirement[];
}

/**
 * 宠物物种元数据
 * 定义一种宠物的完整图鉴信息，含 4 阶段进化链
 */
export interface PetSpecies {
  /** 唯一标识（如 'binary_dragon'） */
  id: string;
  /** 宠物名称 */
  name: string;
  /** 分类 */
  category: PetCategory;
  /** 基础背景故事（图鉴中的总体介绍） */
  description: string;
  /** 图鉴列表展示用 emoji */
  iconEmoji: string;
  /** 4个阶段的完整配置 */
  stages: PetStageConfig[];
}

// --------------------- 游戏化即时反馈（Juicy Mechanics） ---------------------

export interface FloatingText {
  id: string;
  text: string;
  x: number;
  y: number;
  variant: 'points_gain' | 'points_loss' | 'exp_gain' | 'material' | 'evolution';
}

// --------------------- 宠物运行时状态 ---------------------

export interface PetState {
  /** 绑定的宠物物种ID（空字符串表示尚未领养） */
  speciesId: string;
  /** 当前进化阶段ID [1-4] */
  currentStageId: number;
  /** 当前已累计经验值 */
  currentExp: number;
  /** 宠物昵称（学生可自定义） */
  name: string;
}

// --------------------- 学生核心账套 ---------------------

/**
 * 完整的学生游戏数据（单一数据源）
 * 整个游戏状态由此对象驱动
 */
export interface StudentData {
  studentId: string;
  studentName: string;
  points: number;
  inventory: Inventory;
  pointLogs: PointLog[];
  pet: PetState;
}

// --------------------- 多学生系统状态 (NEW v2.0) ---------------------

/** 教师端 / 系统级多学生管理状态 */
export interface SystemState {
  /** 所有学生数据列表 */
  students: StudentData[];
  /** 当前选中的学生ID（null 表示未选中） */
  currentStudentId: string | null;
}
