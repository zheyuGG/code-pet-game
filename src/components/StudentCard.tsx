// ============================================================
// StudentCard —— 单个学生宠物卡片
//
// 两种状态：
//   - 已领养：大 emoji + 宠物名/阶段 + 经验条 + 码币 + 材料
//   - 未领养：虚线边框 + 引导文字
// ============================================================

import type { StudentData } from '@/types/game';
import { getPetById, getPetStage } from '@/config/petDatabase';
import { MAX_STAGE_ID } from '@/config/gameConfig';

interface StudentCardProps {
  student: StudentData;
  index: number;
  onClick: () => void;
}

export default function StudentCard({ student, index, onClick }: StudentCardProps) {
  const { pet, points, inventory } = student;
  const species = pet.speciesId ? getPetById(pet.speciesId) : null;
  const stage = pet.speciesId ? getPetStage(pet.speciesId, pet.currentStageId) : null;

  const hasPet = !!species;
  const isMaxStage = pet.currentStageId >= MAX_STAGE_ID;
  const expPercent = isMaxStage
    ? 100
    : stage
      ? Math.min((pet.currentExp / stage.maxExp) * 100, 100)
      : 0;

  const stageBorderColor = hasPet
    ? ['', 'border-game-blue', 'border-game-green', 'border-game-orange', 'border-game-purple'][pet.currentStageId] ?? 'border-game-purple'
    : 'border-gray-300';

  const stageTextColor = hasPet
    ? ['', 'text-game-blue', 'text-game-green', 'text-game-orange', 'text-game-purple'][pet.currentStageId] ?? 'text-game-purple'
    : 'text-gray-400';

  const materialCount = inventory
    ? (inventory.LOGIC_CHIP ?? 0) + (inventory.ALGO_CORE ?? 0) + (inventory.DEBUG_JUICE ?? 0) + (inventory.CODE_CRYSTAL ?? 0)
    : 0;

  return (
    <button
      onClick={onClick}
      className={`
        group relative flex flex-col items-center gap-2 p-4 rounded-3xl
        border-2 transition-all duration-200 text-center w-full
        ${hasPet
          ? `bg-white ${stageBorderColor} hover:shadow-xl hover:scale-[1.03] hover:border-game-purple/60`
          : 'bg-gray-50/80 border-dashed border-gray-300 hover:border-game-purple/40 hover:bg-white hover:shadow-lg'}
      `}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* 分类标记 */}
      {species && (
        <span className={`
          absolute top-2.5 right-2.5 text-[10px] font-black px-1.5 py-0.5 rounded-lg
          ${species.category === 'COOL' ? 'bg-game-blue/15 text-game-blue' : 'bg-pink-100 text-pink-500'}
        `}>
          {species.category === 'COOL' ? '酷' : '萌'}
        </span>
      )}

      {/* 宠物 Emoji */}
      <div
        className="flex items-center justify-center"
        style={{ animation: 'petFloat 4s ease-in-out infinite' }}
      >
        <span className={`
          block text-5xl md:text-6xl transition-transform duration-300
          group-hover:scale-110 group-hover:drop-shadow-[0_4px_12px_rgba(0,0,0,0.2)]
          ${!hasPet ? 'grayscale opacity-40' : ''}
        `}
        style={{ animation: hasPet ? 'petBreathe 4s ease-in-out infinite' : 'none' }}>
          {stage ? stage.emoji : '❓'}
        </span>
      </div>

      {/* 学生姓名 */}
      <h3 className="text-sm font-extrabold text-gray-800 leading-tight">
        {student.studentName}
      </h3>

      {/* 宠物信息 */}
      {hasPet ? (
        <>
          <div className="space-y-0.5">
            <p className={`text-xs font-bold ${stageTextColor}`}>
              {species.name}
            </p>
            <p className="text-[11px] text-gray-400 font-semibold">
              Lv.{pet.currentStageId} {stage?.name}
            </p>
          </div>

          {/* 经验进度条 */}
          <div className="w-full space-y-0.5">
            <div className="flex justify-between text-[10px] font-bold">
              <span className="text-gray-400">EXP</span>
              <span className="text-gray-500">
                {isMaxStage ? 'MAX' : `${pet.currentExp}/${stage?.maxExp ?? '?'}`}
              </span>
            </div>
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${isMaxStage ? 'bg-game-purple' : 'bg-game-green'}`}
                style={{ width: `${expPercent}%` }}
              />
            </div>
          </div>
        </>
      ) : (
        <p className="text-xs text-gray-400 font-semibold animate-pulse-strong">
          点击领养宠物！
        </p>
      )}

      {/* 底部状态栏 */}
      <div className="flex items-center gap-2 mt-auto pt-1">
        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-game-gold/15 text-game-gold">
          💰{points.toLocaleString()}
        </span>
        {hasPet && materialCount > 0 && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-game-blue/15 text-game-blue">
            📦{materialCount}
          </span>
        )}
      </div>
    </button>
  );
}
