// ============================================================
// useStudentData —— 学生核心资产与日志管理 Hook
//
// 职责：
//   - 积分收支（教师发奖 / 喂养扣款）
//   - 背包材料增删（含事务性批量扣除）
//   - 积分流水日志自动追加
//   - LocalStorage 自动同步
//   - Juicy 飘字特效数据队列
//
// 设计原则：
//   - 所有带前置校验的写操作，通过 useRef 快照当前状态做同步判定，
//     避免 "useState 异步导致校验穿透" 的问题
//   - 所有状态更新使用不可变结构展开（spread），保证 React 纯组件正确重渲染
// ============================================================

import { useState, useCallback, useEffect, useRef } from 'react';
import type {
  StudentData,
  MaterialType,
  PointChangeType,
  Inventory,
  EvolutionRequirement,
  FloatingText,
} from '@/types/game';
import { storageService } from '@/services/localStorageService';
import { MATERIAL_DATABASE } from '@/config/gameConfig';
import { generateId } from '@/utils/idGenerator';

// ====================================================================
// 工厂函数
// ====================================================================

/** 创建一个所有材料数量均为 0 的空背包 */
export function createEmptyInventory(): Inventory {
  const inv = {} as Inventory;
  for (const key of Object.keys(MATERIAL_DATABASE) as MaterialType[]) {
    inv[key] = 0;
  }
  return inv;
}

/** 创建默认的空白学生数据（首次使用时） */
export function createDefaultStudentData(
  studentId: string,
  studentName: string,
): StudentData {
  return {
    studentId,
    studentName,
    points: 0,
    inventory: createEmptyInventory(),
    pointLogs: [],
    pet: {
      speciesId: '', // 空字符串表示尚未领养宠物
      currentStageId: 1,
      currentExp: 0,
      name: '小代码',
    },
  };
}

// ====================================================================
// 类型定义
// ====================================================================

export interface UseStudentDataOptions {
  studentId: string;
  studentName: string;
}

/** addReward 返回结果 */
export interface AddRewardResult {
  success: boolean;
  /** 实际增加的积分数 */
  pointsAdded: number;
  /** 实际增加的材料列表（只包含 count > 0 的条目） */
  materialsAdded: { type: MaterialType; count: number }[];
}

export interface UseStudentDataReturn {
  /** 当前学生完整数据（单一数据源） */
  studentData: StudentData;
  /** 数据是否已从存储中加载完毕 */
  isLoaded: boolean;

  // ========== 写操作 ==========

  /**
   * 教师端发奖：批量发放积分 + 材料
   * 自动追加 PointLog 日志，自动生成飘字数据
   *
   * @param points   发放积分数（>=0）
   * @param materials 发放材料列表
   * @param reason   事由描述（如 "第3课作业优秀"）
   */
  addReward: (
    points: number,
    materials: { type: MaterialType; count: number }[],
    reason: string,
  ) => AddRewardResult;

  /**
   * 扣除积分（喂养消费等场景）
   * 前置校验：积分不足时拒绝扣款，返回 false
   *
   * @param amount      扣除数量（>0）
   * @param description 事由描述
   * @returns 是否扣除成功
   */
  deductPoints: (amount: number, description: string) => boolean;

  /**
   * 批量扣除进化材料（事务性：全部满足才扣，任一不足则全部拒绝）
   *
   * @param requirements 进化所需材料列表
   * @returns 是否扣除成功
   */
  consumeMaterials: (requirements: EvolutionRequirement[]) => boolean;

  /**
   * 更新宠物运行时状态（喂养、进化等）
   * 使用 immutable 更新函数
   */
  updatePet: (updater: (prev: StudentData['pet']) => StudentData['pet']) => void;

  // ========== Juicy 特效 ==========

  /** 当前待渲染的飘字队列 */
  floatingTexts: FloatingText[];
  /** 动画播放完毕后，从队列中移除指定飘字 */
  clearFloatingText: (id: string) => void;

  // ========== 持久化 ==========

  /** 手动触发持久化（通常自动同步已覆盖） */
  syncToStorage: () => Promise<void>;
  /** 从存储重新加载数据（放弃本地未保存变更） */
  reloadFromStorage: () => Promise<void>;
}

// ====================================================================
// Hook 实现
// ====================================================================

export function useStudentData(
  options: UseStudentDataOptions,
): UseStudentDataReturn {
  const { studentId, studentName } = options;

  const [studentData, setStudentData] = useState<StudentData>(() =>
    createDefaultStudentData(studentId, studentName),
  );
  const [isLoaded, setIsLoaded] = useState(false);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);

  // ---- Refs：用于同步校验时读取最新值 ----
  const studentDataRef = useRef<StudentData>(studentData);
  useEffect(() => {
    studentDataRef.current = studentData;
  }, [studentData]);

  // 标记是否已完成首次加载（避免加载前就触发自动保存覆盖远端数据）
  const isLoadedRef = useRef(false);

  // ====================================================================
  // 初始化：从 LocalStorage 加载
  // ====================================================================
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const saved = await storageService.getStudentData(studentId);
      if (cancelled) return;
      if (saved) {
        setStudentData(saved);
        studentDataRef.current = saved;
      }
      setIsLoaded(true);
      isLoadedRef.current = true;
    })();
    return () => {
      cancelled = true;
    };
  }, [studentId]);

  // ====================================================================
  // 自动持久化：数据变更 → 写入 LocalStorage
  // ====================================================================
  useEffect(() => {
    if (!isLoadedRef.current) return;
    storageService.saveStudentData(studentData).catch(console.error);
  }, [studentData]);

  // ====================================================================
  // 飘字管理
  // ====================================================================

  /** 向飘字队列追加一条 */
  const pushFloatingText = useCallback(
    (text: string, x: number, y: number, variant: FloatingText['variant']) => {
      const ft: FloatingText = {
        id: generateId(),
        text,
        x,
        y,
        variant,
      };
      setFloatingTexts((prev) => [...prev, ft]);
    },
    [],
  );

  /** 动画结束后从队列移除 */
  const clearFloatingText = useCallback((id: string) => {
    setFloatingTexts((prev) => prev.filter((ft) => ft.id !== id));
  }, []);

  // ====================================================================
  // 教师端发奖：addReward
  // ====================================================================

  const addReward = useCallback(
    (
      points: number,
      materials: { type: MaterialType; count: number }[],
      reason: string,
    ): AddRewardResult => {
      // 过滤掉 count <= 0 的无效条目
      const validMaterials = materials.filter((m) => m.count > 0);

      setStudentData((prev) => {
        // 积分累加
        const nextPoints = prev.points + points;

        // 材料累加（不可变更新）
        const nextInventory = { ...prev.inventory };
        for (const m of validMaterials) {
          nextInventory[m.type] = (nextInventory[m.type] ?? 0) + m.count;
        }

        // 追加积分日志
        const nextLogs = [
          ...prev.pointLogs,
          {
            id: generateId(),
            timestamp: Date.now(),
            amount: points,
            type: 'TEACHER_BONUS' as PointChangeType,
            description: reason,
          },
        ];

        return {
          ...prev,
          points: nextPoints,
          inventory: nextInventory,
          pointLogs: nextLogs,
        };
      });

      // 生成飘字：积分
      if (points > 0) {
        pushFloatingText(`+${points} 码币`, 0.5, 0.3, 'points_gain');
      }
      // 生成飘字：每种材料
      for (const m of validMaterials) {
        const matDef = MATERIAL_DATABASE[m.type];
        pushFloatingText(
          `+${m.count} ${matDef.name}`,
          0.5,
          0.3,
          'material',
        );
      }

      return {
        success: true,
        pointsAdded: points,
        materialsAdded: validMaterials,
      };
    },
    [pushFloatingText],
  );

  // ====================================================================
  // 扣除积分：deductPoints（同步前置校验）
  // ====================================================================

  const deductPoints = useCallback(
    (amount: number, description: string): boolean => {
      // 通过 ref 做同步校验，避免闭包陈旧问题
      const current = studentDataRef.current;
      if (current.points < amount) return false;

      setStudentData((prev) => ({
        ...prev,
        points: prev.points - amount,
        pointLogs: [
          ...prev.pointLogs,
          {
            id: generateId(),
            timestamp: Date.now(),
            amount: -amount,
            type: 'FEEDING',
            description,
          },
        ],
      }));

      return true;
    },
    [],
  );

  // ====================================================================
  // 批量消耗材料：consumeMaterials（事务性，全部满足才扣）
  // ====================================================================

  const consumeMaterials = useCallback(
    (requirements: EvolutionRequirement[]): boolean => {
      const current = studentDataRef.current;

      // 第一轮：全量校验（任一不足即拒绝整个事务）
      for (const req of requirements) {
        const owned = current.inventory[req.materialType] ?? 0;
        if (owned < req.count) return false;
      }

      // 第二轮：全量扣除
      setStudentData((prev) => {
        const newInventory = { ...prev.inventory };
        for (const req of requirements) {
          newInventory[req.materialType] -= req.count;
        }
        return { ...prev, inventory: newInventory };
      });

      return true;
    },
    [],
  );

  // ====================================================================
  // 更新宠物状态
  // ====================================================================

  const updatePet = useCallback(
    (updater: (prev: StudentData['pet']) => StudentData['pet']) => {
      setStudentData((prev) => ({
        ...prev,
        pet: updater(prev.pet),
      }));
    },
    [],
  );

  // ====================================================================
  // 持久化手动操作
  // ====================================================================

  const syncToStorage = useCallback(async () => {
    await storageService.saveStudentData(studentData);
  }, [studentData]);

  const reloadFromStorage = useCallback(async () => {
    const saved = await storageService.getStudentData(studentId);
    if (saved) {
      setStudentData(saved);
      studentDataRef.current = saved;
    }
  }, [studentId]);

  // ====================================================================
  // 组装返回
  // ====================================================================

  return {
    studentData,
    isLoaded,
    addReward,
    deductPoints,
    consumeMaterials,
    updatePet,
    floatingTexts,
    clearFloatingText,
    syncToStorage,
    reloadFromStorage,
  };
}
