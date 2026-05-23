/** 生成简短唯一ID，用于积分日志流水号等场景 */
export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
