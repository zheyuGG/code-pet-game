export type { IStorageService } from './IStorageService';
export { LocalStorageService, storageService as localStorageService } from './localStorageService';
export { ElectronStorageService, electronStorageService } from './electronStorageService';

// 自动检测：Electron 环境下使用文件存储，浏览器环境下使用 localStorage
import { storageService as local } from './localStorageService';
import { electronStorageService } from './electronStorageService';
import type { IStorageService } from './IStorageService';

export const storageService: IStorageService =
  electronStorageService.isAvailable ? electronStorageService : local;
