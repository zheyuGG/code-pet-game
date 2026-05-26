// ============================================================
// TeacherModal —— 教师发奖弹窗
//
// 从 TeacherPanel 移植而来，改为弹出模态窗：
//   - 学生选择器 + 新增/删除
//   - 积分发放表单
//   - 材料赠送表单
//   - 使用 useDirectReward 绕过 useStudentData
// ============================================================

import { useState, useCallback, useEffect } from 'react';
import type { MaterialType, StudentData } from '@/types/game';
import { MATERIAL_DATABASE } from '@/config/gameConfig';
import { getPetById } from '@/config/petDatabase';
import { useDirectReward } from '@/hooks/useDirectReward';

// --------------------- 常量 ---------------------

const REASON_OPTIONS = [
  { value: '作业按时提交', label: '作业按时提交' },
  { value: '作业质量优秀', label: '作业质量优秀' },
  { value: '课堂发言积极', label: '课堂发言积极' },
  { value: '独立成功Debug', label: '独立成功Debug' },
  { value: '帮助同学解决问题', label: '帮助同学解决问题' },
  { value: '代码整洁规范', label: '代码整洁规范' },
];

const MATERIAL_OPTIONS = Object.values(MATERIAL_DATABASE).map((m) => ({
  value: m.id,
  label: m.name,
  icon: m.icon,
}));

// --------------------- Props ---------------------

interface TeacherModalProps {
  students: StudentData[];
  isOpen: boolean;
  onClose: () => void;
  onAddStudent: (name: string) => void;
  onRemoveStudent: (id: string) => void;
  onRefresh: () => void;
}

// --------------------- 组件 ---------------------

export default function TeacherModal({
  students,
  isOpen,
  onClose,
  onAddStudent,
  onRemoveStudent,
  onRefresh,
}: TeacherModalProps) {
  const { addRewardDirect } = useDirectReward(() => onRefresh());

  // 当前选中的学生
  const [selectedId, setSelectedId] = useState<string>('');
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

  const currentStudent = students.find((s) => s.studentId === selectedId);
  // 默认选中第一个学生
  useEffect(() => {
    if (students.length > 0 && !selectedId) {
      setSelectedId(students[0].studentId);
    }
  }, [students, selectedId]);

  // ---- 发放积分 ----
  const handleGrantPoints = useCallback(async () => {
    if (pointsAmount <= 0 || !selectedId) return;
    const result = await addRewardDirect(selectedId, pointsAmount, [], pointsReason);
    if (result.success) {
      setToast(`发放成功：+${result.pointsAdded} 码币`);
      setTimeout(() => setToast(null), 2000);
    }
  }, [pointsAmount, pointsReason, selectedId, addRewardDirect]);

  // ---- 赠送材料 ----
  const handleGrantMaterial = useCallback(async () => {
    if (materialCount <= 0 || !selectedId) return;
    const result = await addRewardDirect(
      selectedId,
      0,
      [{ type: materialType, count: materialCount }],
      `教师赠送 ${MATERIAL_DATABASE[materialType].name} x${materialCount}`,
    );
    if (result.success) {
      setToast(`赠送成功：+${materialCount} ${MATERIAL_DATABASE[materialType].name}`);
      setTimeout(() => setToast(null), 2000);
    }
  }, [materialType, materialCount, selectedId, addRewardDirect]);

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

  // ---- 键盘事件 ----
  const handlePointsKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleGrantPoints();
  };
  const handleMaterialKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleGrantMaterial();
  };
  const handleNameKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAddStudent();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 遮罩 */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
        onClick={onClose}
      />

      {/* 弹窗 */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-card border-2 border-game-purple/20
        animate-pop-in overflow-hidden">
        {/* 标题栏 */}
        <div className="sticky top-0 z-10 bg-white border-b-2 border-game-purple/10
          px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍎</span>
            <h2 className="text-lg font-black text-game-purple">教师控制台</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center
              text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-all"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto max-h-[85vh]">
        <div className="p-5 space-y-5">
          {/* ========== 学生选择区 ========== */}
          <section className="rounded-2xl bg-gray-50/70 p-4">
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">👨‍💻 选择学生</h3>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200
                font-semibold text-gray-700 bg-white mb-2
                focus:border-game-purple focus:outline-none focus:ring-2 focus:ring-game-purple/20
                transition-all appearance-none cursor-pointer"
            >
              {students.length === 0 && (
                <option value="">暂无学生，请先添加</option>
              )}
              {students.map((s) => {
                const petName = s.pet.speciesId ? (getPetById(s.pet.speciesId)?.name ?? '未知') : '未领养';
                return (
                  <option key={s.studentId} value={s.studentId}>
                    {s.studentName} · {petName} · 💰{s.points}
                  </option>
                );
              })}
            </select>

            {/* 新增/删除 */}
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
                  {selectedId && students.length > 1 && (
                    <button
                      onClick={() => onRemoveStudent(selectedId)}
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
              <div className="mt-3 flex items-center gap-3 p-3 rounded-2xl bg-white border-2 border-game-purple/15">
                <span className="text-4xl">
                  {currentStudent.pet.speciesId
                    ? (() => {
                        const sp = getPetById(currentStudent.pet.speciesId);
                        const st = sp?.stages.find((s) => s.stageId === currentStudent.pet.currentStageId);
                        return st?.emoji ?? '❓';
                      })()
                    : '❓'}
                </span>
                <div className="text-xs">
                  <p className="font-extrabold text-gray-800 text-sm">{currentStudent.studentName}</p>
                  <p className="text-xs text-gray-400"><span className="font-semibold text-game-gold-text">💰 {currentStudent.points.toLocaleString()} 码币</span></p>
                </div>
              </div>
            )}
          </section>


          {/* ========== 积分发放区 ========== */}
          <section className="rounded-2xl bg-gray-50/70 p-4">
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">💰 发放码币积分</h3>
            <div className="mb-2">
              <label className="block text-xs font-semibold text-gray-400 mb-1">发放数额</label>
              <input
                type="number" min={1} max={9999}
                value={pointsAmount}
                onChange={(e) => setPointsAmount(Math.max(1, Number(e.target.value)))}
                onKeyDown={handlePointsKey}
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200
                  font-bold text-gray-800 text-lg
                  focus:border-game-gold focus:outline-none focus:ring-2 focus:ring-game-gold/20 transition-all"
              />
            </div>
            <div className="mb-3">
              <label className="block text-xs font-semibold text-gray-400 mb-1">奖励事由</label>
              <select
                value={pointsReason}
                onChange={(e) => setPointsReason(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200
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
              disabled={!selectedId}
              className="w-full py-3 rounded-2xl font-extrabold text-white
                bg-gradient-to-r from-game-gold to-game-orange border-b-4 border-game-orange
                shadow-lg hover:shadow-xl hover:scale-[1.02]
                active:border-b-2 active:translate-y-[2px] transition-all duration-200
                disabled:opacity-40 disabled:cursor-not-allowed"
            >
              发放 +{pointsAmount} 码币
            </button>
          </section>


          {/* ========== 材料赠送区 ========== */}
          <section className="rounded-2xl bg-gray-50/70 p-4">
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-3">🎁 赠送进化材料</h3>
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
                        : 'border-gray-200 text-gray-500 hover:border-gray-300'}
                    `}
                  >
                    <span className="text-base">{opt.icon}</span>
                    {opt.label}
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
                  className="flex-1 px-4 py-2.5 rounded-2xl border-2 border-gray-200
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
              disabled={!selectedId}
              className="w-full py-3 rounded-2xl font-extrabold text-white
                bg-gradient-to-r from-game-blue to-game-purple border-b-4 border-game-purple
                shadow-lg hover:shadow-xl hover:scale-[1.02]
                active:border-b-2 active:translate-y-[2px] transition-all duration-200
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
      </div>
    </div>
  );
}
