// ============================================================
// TeacherPanel v2.0 —— 教师模拟控制台（多学生支持）
//
// 新增：
//   - 顶部学生选择下拉 + 新增学生按钮
//   - 所有奖励发放针对当前选中学生
// ============================================================

import { useState, useCallback } from 'react';
import type { MaterialType, StudentData } from '@/types/game';
import type { UseStudentDataReturn } from '@/hooks/useStudentData';
import { MATERIAL_DATABASE } from '@/config/gameConfig';

// --------------------- 下拉选项配置 ---------------------

const REASON_OPTIONS = [
  { value: '作业按时提交', label: '作业按时提交' },
  { value: '作业质量优秀', label: '作业质量优秀' },
  { value: '课堂发言积极', label: '课堂发言积极' },
  { value: '独立成功Debug', label: '独立成功Debug' },
  { value: '帮助同学解决问题', label: '帮助同学解决问题' },
  { value: '代码整洁规范', label: '代码整洁规范' },
];

const MATERIAL_OPTIONS: { value: MaterialType; label: string; icon: string }[] =
  Object.values(MATERIAL_DATABASE).map((m) => ({
    value: m.id,
    label: m.name,
    icon: m.icon,
  }));

// --------------------- Props ---------------------

interface TeacherPanelProps {
  addReward: UseStudentDataReturn['addReward'];
  /** 所有学生列表 */
  students: StudentData[];
  /** 当前选中学生ID */
  currentStudentId: string | null;
  /** 切换学生 */
  onSwitchStudent: (id: string) => void;
  /** 新增学生 */
  onAddStudent: (name: string) => void;
  /** 删除当前学生 */
  onRemoveStudent: (id: string) => void;
}

// --------------------- 组件 ---------------------

export default function TeacherPanel({
  addReward,
  students,
  currentStudentId,
  onSwitchStudent,
  onAddStudent,
  onRemoveStudent,
}: TeacherPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  // 积分表单
  const [pointsAmount, setPointsAmount] = useState(50);
  const [pointsReason, setPointsReason] = useState(REASON_OPTIONS[0].value);

  // 材料表单
  const [materialType, setMaterialType] = useState<MaterialType>('LOGIC_CHIP');
  const [materialCount, setMaterialCount] = useState(1);

  // 新增学生
  const [newStudentName, setNewStudentName] = useState('');
  const [showAddStudent, setShowAddStudent] = useState(false);

  // 反馈
  const [toast, setToast] = useState<string | null>(null);

  const currentStudent = students.find((s) => s.studentId === currentStudentId);

  // ---- 发放积分 ----
  const handleGrantPoints = useCallback(() => {
    if (pointsAmount <= 0 || !currentStudentId) return;
    const result = addReward(pointsAmount, [], pointsReason);
    if (result.success) {
      setToast(`发放成功：+${result.pointsAdded} 码币`);
      setTimeout(() => setToast(null), 2000);
    }
  }, [pointsAmount, pointsReason, currentStudentId, addReward]);

  // ---- 赠送材料 ----
  const handleGrantMaterial = useCallback(() => {
    if (materialCount <= 0 || !currentStudentId) return;
    const result = addReward(
      0,
      [{ type: materialType, count: materialCount }],
      `教师赠送 ${MATERIAL_DATABASE[materialType].name} x${materialCount}`,
    );
    if (result.success) {
      setToast(`赠送成功：+${materialCount} ${MATERIAL_DATABASE[materialType].name}`);
      setTimeout(() => setToast(null), 2000);
    }
  }, [materialType, materialCount, currentStudentId, addReward]);

  // ---- 新增学生 ----
  const handleAddStudent = useCallback(() => {
    const name = newStudentName.trim();
    if (!name) return;
    onAddStudent(name);
    setNewStudentName('');
    setShowAddStudent(false);
    setToast(`已添加学生：${name}`);
    setTimeout(() => setToast(null), 2000);
  }, [newStudentName, onAddStudent]);

  const handlePointsKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleGrantPoints();
  };
  const handleMaterialKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleGrantMaterial();
  };
  const handleNameKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAddStudent();
  };

  // 当前学生简短ID（用于显示）
  const currentShortId = currentStudentId ? currentStudentId.slice(0, 8) : '';

  return (
    <>
      {/* 浮动开关按钮 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          fixed left-4 top-4 z-50 px-4 py-2.5 rounded-2xl font-extrabold text-sm
          shadow-xl transition-all duration-300 flex items-center gap-2
          ${isOpen
            ? 'bg-game-purple text-white'
            : 'bg-white text-game-purple border-2 border-game-purple hover:bg-game-purple hover:text-white'
          }
        `}
      >
        <span className="text-lg">{isOpen ? '✕' : '🍎'}</span>
        {isOpen ? '关闭面板' : `教师台 · ${currentStudent?.studentName ?? '无'}`}
      </button>

      {/* 展开面板 */}
      {isOpen && (
        <div className="fixed left-4 top-16 z-50 w-80 animate-pop-in">
          <div className="bg-white rounded-3xl shadow-2xl border-2 border-game-purple/20 p-5 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center gap-2 border-b-2 border-game-purple/10 pb-3">
              <span className="text-2xl">🍎</span>
              <h2 className="text-lg font-black text-game-purple">教师控制台</h2>
            </div>

            {/* ========== 学生选择器 ========== */}
            <section>
              <h3 className="text-sm font-bold text-gray-500 mb-2 flex items-center gap-1">
                <span>👨‍💻</span> 当前学生
              </h3>

              {/* 下拉选择 */}
              <select
                value={currentStudentId ?? ''}
                onChange={(e) => onSwitchStudent(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200
                  font-semibold text-gray-700 bg-white mb-2
                  focus:border-game-purple focus:outline-none focus:ring-2 focus:ring-game-purple/20
                  transition-all appearance-none cursor-pointer"
              >
                {students.length === 0 && (
                  <option value="">暂无学生，请先添加</option>
                )}
                {students.map((s) => (
                  <option key={s.studentId} value={s.studentId}>
                    {s.studentName} · {s.pet.speciesId ? getPetName(s.pet.speciesId) : '未领养'}
                    · 💰{s.points}
                  </option>
                ))}
              </select>

              {/* 新增/删除按钮 */}
              <div className="flex gap-2">
                {!showAddStudent ? (
                  <>
                    <button
                      onClick={() => setShowAddStudent(true)}
                      className="flex-1 py-2 rounded-xl font-bold text-sm text-game-green
                        bg-green-50 border-2 border-game-green/30
                        hover:bg-game-green hover:text-white transition-all"
                    >
                      + 添加学生
                    </button>
                    {currentStudentId && students.length > 1 && (
                      <button
                        onClick={() => onRemoveStudent(currentStudentId)}
                        className="px-3 py-2 rounded-xl font-bold text-xs text-game-red
                          bg-red-50 border-2 border-game-red/20
                          hover:bg-game-red hover:text-white transition-all"
                      >
                        删除
                      </button>
                    )}
                  </>
                ) : (
                  <div className="flex gap-2 w-full">
                    <input
                      type="text"
                      value={newStudentName}
                      onChange={(e) => setNewStudentName(e.target.value)}
                      onKeyDown={handleNameKey}
                      placeholder="输入学生姓名"
                      className="flex-1 px-3 py-2 rounded-xl border-2 border-game-green/30
                        text-sm font-semibold
                        focus:border-game-green focus:outline-none focus:ring-2 focus:ring-game-green/20"
                      autoFocus
                    />
                    <button
                      onClick={handleAddStudent}
                      className="px-4 py-2 rounded-xl font-bold text-sm text-white
                        bg-game-green hover:scale-105 active:scale-95 transition-all"
                    >
                      确定
                    </button>
                    <button
                      onClick={() => setShowAddStudent(false)}
                      className="px-3 py-2 rounded-xl font-bold text-sm text-gray-400
                        bg-gray-100 hover:bg-gray-200 transition-all"
                    >
                      取消
                    </button>
                  </div>
                )}
              </div>

              {/* 当前学生信息 */}
              {currentStudent && (
                <div className="mt-2 flex items-center gap-3 p-2.5 rounded-xl bg-purple-50 border border-purple-100">
                  <span className="text-3xl">
                    {currentStudent.pet.speciesId
                      ? getPetEmoji(currentStudent.pet.speciesId, currentStudent.pet.currentStageId)
                      : '❓'}
                  </span>
                  <div className="text-xs">
                    <p className="font-extrabold text-gray-700">
                      {currentStudent.studentName}
                    </p>
                    <p className="text-gray-400">
                      ID: {currentShortId} · 💰{currentStudent.points}
                    </p>
                  </div>
                </div>
              )}
            </section>

            <div className="border-t-2 border-dashed border-gray-200" />

            {/* ========== 积分发放区 ========== */}
            <section>
              <h3 className="text-sm font-bold text-gray-500 mb-3 flex items-center gap-1">
                <span>💰</span> 发放码币积分
              </h3>
              <div className="mb-2">
                <label className="block text-xs font-semibold text-gray-400 mb-1">发放数额</label>
                <input
                  type="number" min={1} max={9999}
                  value={pointsAmount}
                  onChange={(e) => setPointsAmount(Math.max(1, Number(e.target.value)))}
                  onKeyDown={handlePointsKey}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200
                    font-bold text-game-gold text-lg
                    focus:border-game-gold focus:outline-none focus:ring-2 focus:ring-game-gold/20 transition-all"
                />
              </div>
              <div className="mb-3">
                <label className="block text-xs font-semibold text-gray-400 mb-1">奖励事由</label>
                <select
                  value={pointsReason}
                  onChange={(e) => setPointsReason(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200
                    font-semibold text-gray-700 bg-white
                    focus:border-game-blue focus:outline-none focus:ring-2 focus:ring-game-blue/20
                    transition-all appearance-none cursor-pointer"
                >
                  {REASON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleGrantPoints}
                disabled={!currentStudentId}
                className="w-full py-3 rounded-2xl font-extrabold text-white
                  bg-gradient-to-r from-game-gold to-game-orange
                  shadow-lg hover:shadow-xl hover:scale-[1.02]
                  active:scale-95 transition-all duration-200
                  disabled:opacity-40 disabled:cursor-not-allowed"
              >
                发放 +{pointsAmount} 码币
              </button>
            </section>

            <div className="border-t-2 border-dashed border-gray-200" />

            {/* ========== 材料赠送区 ========== */}
            <section>
              <h3 className="text-sm font-bold text-gray-500 mb-3 flex items-center gap-1">
                <span>🎁</span> 赠送进化材料
              </h3>
              <div className="mb-2">
                <label className="block text-xs font-semibold text-gray-400 mb-1">材料种类</label>
                <div className="grid grid-cols-2 gap-2">
                  {MATERIAL_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setMaterialType(opt.value)}
                      className={`
                        flex items-center gap-1.5 px-3 py-2.5 rounded-xl border-2
                        font-semibold text-sm transition-all duration-200
                        ${materialType === opt.value
                          ? 'border-game-blue bg-blue-50 text-game-blue shadow-md'
                          : 'border-gray-200 text-gray-500 hover:border-gray-300'
                        }
                      `}
                    >
                      <span className="text-base">{opt.icon}</span>
                      {opt.label.slice(0, 2)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-3">
                <label className="block text-xs font-semibold text-gray-400 mb-1">赠送数量</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setMaterialCount((c) => Math.max(1, c - 1))}
                    className="w-10 h-10 rounded-xl bg-gray-100 text-xl font-bold
                      hover:bg-gray-200 active:scale-90 transition-all"
                  >−</button>
                  <input
                    type="number" min={1} max={99}
                    value={materialCount}
                    onChange={(e) => setMaterialCount(Math.max(1, Number(e.target.value)))}
                    onKeyDown={handleMaterialKey}
                    className="flex-1 px-4 py-2.5 rounded-xl border-2 border-gray-200
                      text-center font-bold text-lg text-game-blue
                      focus:border-game-blue focus:outline-none focus:ring-2 focus:ring-game-blue/20 transition-all"
                  />
                  <button
                    onClick={() => setMaterialCount((c) => c + 1)}
                    className="w-10 h-10 rounded-xl bg-gray-100 text-xl font-bold
                      hover:bg-gray-200 active:scale-90 transition-all"
                  >+</button>
                </div>
              </div>
              <button
                onClick={handleGrantMaterial}
                disabled={!currentStudentId}
                className="w-full py-3 rounded-2xl font-extrabold text-white
                  bg-gradient-to-r from-game-blue to-game-purple
                  shadow-lg hover:shadow-xl hover:scale-[1.02]
                  active:scale-95 transition-all duration-200
                  disabled:opacity-40 disabled:cursor-not-allowed"
              >
                赠送 {MATERIAL_DATABASE[materialType].icon} x{materialCount}
              </button>
            </section>

            {/* Toast */}
            {toast && (
              <div className="animate-pop-in text-center py-2.5 rounded-xl bg-green-50 text-game-green font-bold text-sm">
                {toast}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// ====================================================================
// 辅助函数（避免循环依赖，直接从 PET_DATABASE 读取）
// ====================================================================

import { getPetById } from '@/config/petDatabase';

function getPetName(speciesId: string): string {
  return getPetById(speciesId)?.name ?? '未知';
}

function getPetEmoji(speciesId: string, stageId: number): string {
  const species = getPetById(speciesId);
  const stage = species?.stages.find((s) => s.stageId === stageId);
  return stage?.emoji ?? '❓';
}
