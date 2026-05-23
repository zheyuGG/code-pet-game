// ============================================================
// 持久化服务抽象接口
// 当前使用 LocalStorage 实现，预留标准异步接口
// 后续对接真实后端 API 时只需替换实现类
// ============================================================

import type { StudentData } from '@/types/game';

/**
 * 学生数据持久化服务接口
 *
 * 所有方法均为异步（Promise），确保：
 * 1. LocalStorage 实现可包装为 Promise 以匹配接口
 * 2. 后续替换为 HTTP API 实现时无需修改调用方代码
 */
export interface IStorageService {
  /**
   * 获取指定学生的游戏数据
   * @returns 学生数据；若不存在则返回 null
   */
  getStudentData(studentId: string): Promise<StudentData | null>;

  /**
   * 保存/更新学生游戏数据（全量覆盖）
   */
  saveStudentData(data: StudentData): Promise<void>;

  /**
   * 获取所有已存储的学生数据列表
   * （用于教师端管理面板）
   */
  getAllStudents(): Promise<StudentData[]>;

  /**
   * 删除指定学生数据
   */
  deleteStudentData(studentId: string): Promise<void>;
}
