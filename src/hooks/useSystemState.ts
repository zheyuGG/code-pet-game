// ============================================================
// useSystemState —— 多学生系统状态管理 Hook
//
// 职责：
//   - 管理学生列表（增、删、切换）
//   - 当前选中学生追踪
//   - 宠物领养（为学生绑定 PetSpecies）
//   - 所有数据通过 useStudentData 实例管理，本 Hook 协调多实例
//   - 学生列表索引持久化到 LocalStorage
// ============================================================

import { useState, useCallback, useEffect, useRef } from 'react';
import type { StudentData } from '@/types/game';
import { storageService } from '@/services/localStorageService';
import { createDefaultStudentData } from './useStudentData';
import { generateId } from '@/utils/idGenerator';

// --------------------- 类型 ---------------------

export interface UseSystemStateReturn {
  /** 已加载的所有学生数据（由各 useStudentData 实例管理，此处为快照） */
  students: StudentData[];
  /** 当前选中学生 ID */
  currentStudentId: string | null;
  /** 系统是否已初始化 */
  isReady: boolean;

  /** 新增学生 */
  addStudent: (name: string) => string;
  /** 切换当前学生 */
  switchStudent: (id: string) => void;
  /** 删除学生 */
  removeStudent: (id: string) => void;
  /** 为学生领养宠物（绑定 speciesId） */
  adoptPet: (studentId: string, speciesId: string) => Promise<void>;
  /** 刷新指定学生数据（外部 useStudentData 更新后调用） */
  refreshStudent: (data: StudentData) => void;
  /** 从存储重新加载全部学生数据 */
  reloadAllStudents: () => Promise<void>;
}

// --------------------- Hook 实现 ---------------------

export function useSystemState(): UseSystemStateReturn {
  const [, setStudentIds] = useState<string[]>([]);
  const [currentStudentId, setCurrentStudentId] = useState<string | null>(null);
  const [studentsCache, setStudentsCache] = useState<StudentData[]>([]);
  const [isReady, setIsReady] = useState(false);

  const isReadyRef = useRef(false);

  // ---- 初始化：加载学生索引 ----
  useEffect(() => {
    (async () => {
      const all = await storageService.getAllStudents();
      const ids = all.map((s) => s.studentId);
      setStudentIds(ids);
      setStudentsCache(all);
      if (all.length > 0 && !currentStudentId) {
        setCurrentStudentId(all[0].studentId);
      }
      setIsReady(true);
      isReadyRef.current = true;
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- 新增学生 ----
  const addStudent = useCallback(
    (name: string): string => {
      const id = generateId();
      const data = createDefaultStudentData(id, name);
      // 同步写入存储
      storageService.saveStudentData(data).catch(console.error);
      setStudentIds((prev) => [...prev, id]);
      setStudentsCache((prev) => [...prev, data]);
      if (!currentStudentId) {
        setCurrentStudentId(id);
      }
      return id;
    },
    [currentStudentId],
  );

  // ---- 切换当前学生 ----
  const switchStudent = useCallback((id: string) => {
    setCurrentStudentId(id);
  }, []);

  // ---- 删除学生 ----
  const removeStudent = useCallback(
    (id: string) => {
      storageService.deleteStudentData(id).catch(console.error);
      setStudentIds((prev) => prev.filter((sid) => sid !== id));
      setStudentsCache((prev) => prev.filter((s) => s.studentId !== id));
      if (currentStudentId === id) {
        setCurrentStudentId(null);
      }
    },
    [currentStudentId],
  );

  // ---- 宠物领养 ----
  const adoptPet = useCallback(
    async (studentId: string, speciesId: string) => {
      const saved = await storageService.getStudentData(studentId);
      if (!saved) return;
      saved.pet = {
        ...saved.pet,
        speciesId,
        currentStageId: 1,
        currentExp: 0,
      };
      await storageService.saveStudentData(saved);
      // 更新缓存
      setStudentsCache((prev) =>
        prev.map((s) => (s.studentId === studentId ? saved : s)),
      );
    },
    [],
  );

  // ---- 刷新学生数据 ----
  const refreshStudent = useCallback((data: StudentData) => {
    setStudentsCache((prev) =>
      prev.map((s) => (s.studentId === data.studentId ? data : s)),
    );
  }, []);

  // ---- 从存储重新加载全部学生 ----
  const reloadAllStudents = useCallback(async () => {
    const all = await storageService.getAllStudents();
    setStudentIds(all.map((s) => s.studentId));
    setStudentsCache(all);
  }, []);

  return {
    students: studentsCache,
    currentStudentId,
    isReady,
    addStudent,
    switchStudent,
    removeStudent,
    adoptPet,
    refreshStudent,
    reloadAllStudents,
  };
}
