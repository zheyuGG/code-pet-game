// ============================================================
// usePetGame —— 宠物喂养与进化核心状态机 v2.0
//
// 职责：
//   - 喂养（积分校验 → 扣款 → 经验增长，封顶不过溢）
//   - 进化条件三重校验（经验 + 材料 + 非满级）
//   - 触发进化（设置 isEvolving → 扣材料 → 阶段提升 → 重置经验）
//   - Juicy 飘字特效队列管理
//
// v2.0 变更：
//   - 阶段数据从 PET_DATABASE 按 speciesId 读取（支持30种宠物独立进化链）
//   - speciesId 为空时回退到 STAGE_MAP（兼容旧数据 / 未领养状态）
// ============================================================

import { useState, useCallback, useMemo } from 'react';
import type { PetStageConfig, MaterialType, FloatingText } from '@/types/game';
import type { UseStudentDataReturn } from './useStudentData';
import {
  FOOD_MAP,
  STAGE_MAP,
  MAX_STAGE_ID,
  MATERIAL_DATABASE,
} from '@/config/gameConfig';
import { getPetById } from '@/config/petDatabase';
import { generateId } from '@/utils/idGenerator';

// ====================================================================
// 类型定义
// ====================================================================

export interface UsePetGameOptions {
  studentData: UseStudentDataReturn['studentData'];
  dataOps: Pick<
    UseStudentDataReturn,
    'deductPoints' | 'consumeMaterials' | 'updatePet'
  >;
}

export interface FeedResult {
  success: boolean;
  reason: string;
  newExp: number;
  currentStageId: number;
  actualExpGain: number;
}

export interface EvolveResult {
  success: boolean;
  reason: string;
  newStageId: number;
  stageName: string;
  prevStageName: string;
}

export interface UsePetGameReturn {
  // ---- 派生只读状态 ----
  currentStage: PetStageConfig;
  currentExp: number;
  isMaxStage: boolean;
  /** 当前绑定的宠物物种名称 */
  speciesName: string;

  // ---- Juicy 动画状态 ----
  isEvolving: boolean;
  floatingTexts: FloatingText[];
  clearFloatingText: (id: string) => void;
  finishEvolution: () => void;

  // ---- 核心玩法操作 ----
  feedPet: (foodId: string, clickX?: number, clickY?: number) => FeedResult;
  canEvolve: () => boolean;
  evolvePet: () => EvolveResult;
  getMissingMaterials: () => {
    materialType: MaterialType;
    materialName: string;
    required: number;
    owned: number;
  }[];
}

// ====================================================================
// 辅助：从 speciesId 获取阶段配置，为空时回退 STAGE_MAP
// ====================================================================

function getStageConfig(speciesId: string, stageId: number): PetStageConfig {
  if (speciesId) {
    const species = getPetById(speciesId);
    if (species) {
      const found = species.stages.find((s) => s.stageId === stageId);
      if (found) return found;
    }
  }
  // 回退：将旧版 EvolutionStage 转为 PetStageConfig
  const fallback = STAGE_MAP[stageId];
  return {
    stageId: fallback.stageId,
    name: fallback.name,
    description: fallback.description,
    emoji: '❓',
    imagePath: fallback.visualAsset,
    maxExp: fallback.maxExp,
    requiredMaterials: fallback.requiredMaterials,
  };
}

function getMaxStageId(speciesId: string): number {
  if (speciesId) {
    const species = getPetById(speciesId);
    if (species) return species.stages.length;
  }
  return MAX_STAGE_ID;
}

// ====================================================================
// Hook 实现
// ====================================================================

export function usePetGame(options: UsePetGameOptions): UsePetGameReturn {
  const { studentData, dataOps } = options;
  const { deductPoints, consumeMaterials, updatePet } = dataOps;

  const speciesId = studentData.pet.speciesId;

  // ---- 动画临时状态 ----
  const [isEvolving, setIsEvolving] = useState(false);
  const [floatingTexts, setFloatingTexts] = useState<FloatingText[]>([]);

  // ---- 派生状态 ----

  const currentStage: PetStageConfig = useMemo(
    () => getStageConfig(speciesId, studentData.pet.currentStageId),
    [speciesId, studentData.pet.currentStageId],
  );

  const speciesName = useMemo(() => {
    if (!speciesId) return '未领养';
    const species = getPetById(speciesId);
    return species?.name ?? '未知宠物';
  }, [speciesId]);

  const currentExp = studentData.pet.currentExp;
  const maxStageId = useMemo(() => getMaxStageId(speciesId), [speciesId]);
  const isMaxStage = studentData.pet.currentStageId >= maxStageId;

  // ---- 飘字队列管理 ----

  const pushFloatingText = useCallback(
    (text: string, x: number, y: number, variant: FloatingText['variant']) => {
      const ft: FloatingText = { id: generateId(), text, x, y, variant };
      setFloatingTexts((prev) => [...prev, ft]);
    },
    [],
  );

  const clearFloatingText = useCallback((id: string) => {
    setFloatingTexts((prev) => prev.filter((ft) => ft.id !== id));
  }, []);

  const finishEvolution = useCallback(() => setIsEvolving(false), []);

  // ====================================================================
  // feedPet
  // ====================================================================

  const feedPet = useCallback(
    (foodId: string, clickX = 0.5, clickY = 0.4): FeedResult => {
      const food = FOOD_MAP[foodId];
      const stageId = studentData.pet.currentStageId;

      if (!food) {
        return { success: false, reason: '未知口粮', newExp: currentExp, currentStageId: stageId, actualExpGain: 0 };
      }
      if (studentData.points < food.cost) {
        return { success: false, reason: `积分不足（需要 ${food.cost} 码币，当前仅 ${studentData.points}）`, newExp: currentExp, currentStageId: stageId, actualExpGain: 0 };
      }
      if (isMaxStage) {
        return { success: false, reason: `宠物已达终极形态「${currentStage.name}」，无需再喂养`, newExp: currentExp, currentStageId: stageId, actualExpGain: 0 };
      }

      const deducted = deductPoints(food.cost, `购买「${food.name}」喂养 ${studentData.pet.name}`);
      if (!deducted) {
        return { success: false, reason: '积分扣除失败，请重试', newExp: currentExp, currentStageId: stageId, actualExpGain: 0 };
      }

      const maxExp = currentStage.maxExp;
      const rawNewExp = currentExp + food.expGain;
      const cappedNewExp = rawNewExp > maxExp ? maxExp : rawNewExp;
      const actualGain = cappedNewExp - currentExp;

      updatePet((prev) => ({ ...prev, currentExp: cappedNewExp }));

      pushFloatingText(`-${food.cost} 码币`, clickX, clickY, 'points_loss');
      pushFloatingText(`+${actualGain} Exp`, clickX, clickY - 0.06, 'exp_gain');

      if (cappedNewExp >= maxExp) {
        setTimeout(() => {
          pushFloatingText('经验已满！可以进化了！', clickX, clickY - 0.12, 'evolution');
        }, 400);
      }

      return { success: true, reason: '', newExp: cappedNewExp, currentStageId: stageId, actualExpGain: actualGain };
    },
    [studentData, currentExp, currentStage, isMaxStage, deductPoints, updatePet, pushFloatingText],
  );

  // ====================================================================
  // canEvolve
  // ====================================================================

  const canEvolve = useCallback((): boolean => {
    if (isMaxStage) return false;
    if (currentExp < currentStage.maxExp) return false;
    for (const req of currentStage.requiredMaterials) {
      if ((studentData.inventory[req.materialType] ?? 0) < req.count) return false;
    }
    return true;
  }, [isMaxStage, currentExp, currentStage, studentData.inventory]);

  // ====================================================================
  // getMissingMaterials
  // ====================================================================

  const getMissingMaterials = useCallback(() => {
    if (isMaxStage) return [];
    return currentStage.requiredMaterials
      .map((req) => ({
        materialType: req.materialType,
        materialName: MATERIAL_DATABASE[req.materialType].name,
        required: req.count,
        owned: studentData.inventory[req.materialType] ?? 0,
      }))
      .filter((m) => m.owned < m.required);
  }, [isMaxStage, currentStage, studentData.inventory]);

  // ====================================================================
  // evolvePet
  // ====================================================================

  const evolvePet = useCallback((): EvolveResult => {
    const stageId = studentData.pet.currentStageId;

    if (!canEvolve()) {
      if (isMaxStage) {
        return { success: false, reason: `宠物已达终极形态「${currentStage.name}」`, newStageId: stageId, stageName: currentStage.name, prevStageName: currentStage.name };
      }
      if (currentExp < currentStage.maxExp) {
        return { success: false, reason: `经验不足（${currentExp}/${currentStage.maxExp}），还无法进化`, newStageId: stageId, stageName: currentStage.name, prevStageName: currentStage.name };
      }
      const missing = getMissingMaterials().map((m) => `${m.materialName}(${m.owned}/${m.required})`).join('、');
      return { success: false, reason: `进化材料不足，缺少：${missing}`, newStageId: stageId, stageName: currentStage.name, prevStageName: currentStage.name };
    }

    setIsEvolving(true);
    const prevStageName = currentStage.name;

    if (!consumeMaterials(currentStage.requiredMaterials)) {
      setIsEvolving(false);
      return { success: false, reason: '扣除进化材料失败，请重试', newStageId: stageId, stageName: currentStage.name, prevStageName };
    }

    const nextStageId = stageId + 1;
    const nextStage = getStageConfig(speciesId, nextStageId);

    updatePet((prev) => ({ ...prev, currentStageId: nextStageId, currentExp: 0 }));

    pushFloatingText(`进化！${nextStage.name}！`, 0.5, 0.4, 'evolution');

    return { success: true, reason: '', newStageId: nextStageId, stageName: nextStage.name, prevStageName };
  }, [canEvolve, currentStage, currentExp, isMaxStage, speciesId, studentData.pet.currentStageId, consumeMaterials, updatePet, pushFloatingText, getMissingMaterials]);

  return {
    currentStage,
    currentExp,
    isMaxStage,
    speciesName,
    isEvolving,
    floatingTexts,
    clearFloatingText,
    finishEvolution,
    feedPet,
    canEvolve,
    evolvePet,
    getMissingMaterials,
  };
}
