// ============================================================
// useDirectReward —— 教师直连发奖 Hook
//
// 职责：
//   - 绕过 useStudentData，直接读写 storage 发放积分/材料
//   - 不依赖 StudentGame 是否挂载
//   - 通过外部传入的 onRefresh 回调即时更新系统缓存
// ============================================================

import { useCallback } from 'react';
import type { MaterialType, StudentData } from '@/types/game';
import type { AddRewardResult } from './useStudentData';
import { storageService } from '@/services/localStorageService';
import { generateId } from '@/utils/idGenerator';

export interface UseDirectRewardReturn {
  addRewardDirect: (
    studentId: string,
    points: number,
    materials: { type: MaterialType; count: number }[],
    reason: string,
  ) => Promise<AddRewardResult>;
}

export function useDirectReward(onRefresh: (data: StudentData) => void): UseDirectRewardReturn {
  const addRewardDirect = useCallback(
    async (
      studentId: string,
      points: number,
      materials: { type: MaterialType; count: number }[],
      reason: string,
    ): Promise<AddRewardResult> => {
      const data: StudentData | null = await storageService.getStudentData(studentId);
      if (!data) return { success: false, pointsAdded: 0, materialsAdded: [] };

      const validMaterials = materials.filter((m) => m.count > 0);

      data.points += points;
      for (const m of validMaterials) {
        data.inventory[m.type] = (data.inventory[m.type] ?? 0) + m.count;
      }
      data.pointLogs.push({
        id: generateId(),
        timestamp: Date.now(),
        amount: points,
        type: 'TEACHER_BONUS' as const,
        description: reason,
      });

      await storageService.saveStudentData(data);
      onRefresh(data);

      return { success: true, pointsAdded: points, materialsAdded: validMaterials };
    },
    [onRefresh],
  );

  return { addRewardDirect };
}
