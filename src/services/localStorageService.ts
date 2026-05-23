// ============================================================
// LocalStorage 持久化实现
// 基于浏览器 localStorage，包装为 IStorageService 异步接口
// ============================================================

import type { IStorageService } from './IStorageService';
import type { StudentData } from '@/types/game';

/** localStorage key 前缀，避免与其他应用冲突 */
const STORAGE_PREFIX = 'code_pet_student_';

/** 所有学生ID列表的存储 key */
const STUDENT_INDEX_KEY = `${STORAGE_PREFIX}index`;

/**
 * LocalStorage 实现类
 * 后续替换为 ApiStorageService 时只需 new 不同的实现类
 */
export class LocalStorageService implements IStorageService {
  async getStudentData(studentId: string): Promise<StudentData | null> {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${studentId}`);
      if (!raw) return null;
      return JSON.parse(raw) as StudentData;
    } catch {
      console.error(`[LocalStorageService] 读取学生 ${studentId} 数据失败`);
      return null;
    }
  }

  async saveStudentData(data: StudentData): Promise<void> {
    try {
      const key = `${STORAGE_PREFIX}${data.studentId}`;
      localStorage.setItem(key, JSON.stringify(data));
      // 同步更新学生索引
      this.updateIndex(data.studentId);
    } catch (error) {
      console.error(`[LocalStorageService] 保存学生 ${data.studentId} 数据失败`, error);
      throw error;
    }
  }

  async getAllStudents(): Promise<StudentData[]> {
    try {
      const index = this.getIndex();
      const results: StudentData[] = [];
      for (const studentId of index) {
        const data = await this.getStudentData(studentId);
        if (data) results.push(data);
      }
      return results;
    } catch {
      console.error('[LocalStorageService] 获取全部学生列表失败');
      return [];
    }
  }

  async deleteStudentData(studentId: string): Promise<void> {
    try {
      localStorage.removeItem(`${STORAGE_PREFIX}${studentId}`);
      this.removeFromIndex(studentId);
    } catch (error) {
      console.error(`[LocalStorageService] 删除学生 ${studentId} 数据失败`, error);
      throw error;
    }
  }

  // ---- 私有辅助 ----

  private getIndex(): string[] {
    try {
      const raw = localStorage.getItem(STUDENT_INDEX_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  }

  private updateIndex(studentId: string): void {
    const index = this.getIndex();
    if (!index.includes(studentId)) {
      index.push(studentId);
      localStorage.setItem(STUDENT_INDEX_KEY, JSON.stringify(index));
    }
  }

  private removeFromIndex(studentId: string): void {
    const index = this.getIndex().filter((id) => id !== studentId);
    localStorage.setItem(STUDENT_INDEX_KEY, JSON.stringify(index));
  }
}

/**
 * 默认导出单例 —— 全局共享同一个存储服务实例
 * 后续切换后端API时只需改为 `new ApiStorageService()`
 */
export const storageService: IStorageService = new LocalStorageService();
