import type { IStorageService } from './IStorageService';
import type { StudentData } from '@/types/game';

declare global {
  interface Window {
    electronStorage?: {
      getStudentData: (studentId: string) => Promise<StudentData | null>;
      saveStudentData: (data: StudentData) => Promise<boolean>;
      getAllStudents: () => Promise<StudentData[]>;
      deleteStudentData: (studentId: string) => Promise<boolean>;
    };
  }
}

export class ElectronStorageService implements IStorageService {
  private get api() {
    if (!window.electronStorage) {
      throw new Error('Electron storage API not available');
    }
    return window.electronStorage;
  }

  private _available: boolean | null = null;

  get isAvailable(): boolean {
    if (this._available === null) {
      this._available = !!window.electronStorage;
    }
    return this._available;
  }

  async getStudentData(studentId: string): Promise<StudentData | null> {
    return this.api.getStudentData(studentId);
  }

  async saveStudentData(data: StudentData): Promise<void> {
    await this.api.saveStudentData(data);
  }

  async getAllStudents(): Promise<StudentData[]> {
    return this.api.getAllStudents();
  }

  async deleteStudentData(studentId: string): Promise<void> {
    await this.api.deleteStudentData(studentId);
  }
}

export const electronStorageService = new ElectronStorageService();
