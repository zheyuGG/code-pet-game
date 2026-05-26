// ============================================================
// StudentCard —— 单个学生宠物卡片
//
// 两种状态：
//   - 已领养：大 emoji + 宠物名/阶段 + 经验条 + 码币 + 材料
//   - 未领养：虚线边框 + 引导文字
// ============================================================

import type { StudentData } from '@/types/game';
import type { CSSProperties } from 'react';
import { useState, useCallback, useRef, useEffect } from 'react';
import { getPetById, getPetStage } from '@/config/petDatabase';
import { MATERIAL_DATABASE, MAX_STAGE_ID } from '@/config/gameConfig';
import PetImage, { PetStageCard } from './PetImage';

interface StudentCardProps {
  student: StudentData;
  index: number;
  onClick: () => void;
}

function getMotionSeed(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) % 997;
  }
  return hash;
}

export default function StudentCard({ student, index, onClick }: StudentCardProps) {
  const { pet, points, inventory } = student;
  const species = pet.speciesId ? getPetById(pet.speciesId) : null;
  const stage = pet.speciesId ? getPetStage(pet.speciesId, pet.currentStageId) : null;
  const motionSeed = getMotionSeed(student.studentId);
  const floatDuration = 3.6 + (motionSeed % 9) * 0.18;
  const floatDelay = -((motionSeed % 17) * 0.19);
  const floatDistance = 8 + (motionSeed % 7);
  const stageImageScale = ['', 1.04, 1.14, 1.28, 1.48][pet.currentStageId] ?? 1.48;
  const hoverAnims = ['hover-spin', 'hover-bounce', 'hover-wobble', 'hover-flip', 'hover-pop', 'hover-shake', 'hover-pulse', 'hover-swing', 'hover-squish', 'hover-float-up', 'hover-glitch'];
  const [hoverAnimClass, setHoverAnimClass] = useState(hoverAnims[0]);
  const rollHoverAnim = useCallback(() => {
    setHoverAnimClass(hoverAnims[Math.floor(Math.random() * hoverAnims.length)]);
  }, []);

  // spotlight: 鼠标悬停时将宠物平滑移动到屏幕中央展示
  const cardRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState(false);
  const [spotPhase, setSpotPhase] = useState<'card' | 'center'>('card');
  const [spotFrom, setSpotFrom] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (spotlight) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setSpotPhase('center'));
      });
    } else {
      setSpotPhase('card');
    }
  }, [spotlight]);

  const handleSpotEnter = () => {
    if (!hasPet || !cardRef.current) return;
    const r = cardRef.current.querySelector('.dashboard-pet-frame')?.getBoundingClientRect();
    if (r) setSpotFrom({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    setSpotlight(true);
    rollHoverAnim();
  };

  const hasPet = !!species;
  const isMaxStage = pet.currentStageId >= MAX_STAGE_ID;
  const expPercent = isMaxStage
    ? 100
    : stage
      ? Math.min((pet.currentExp / stage.maxExp) * 100, 100)
      : 0;

  const stageBorderColor = hasPet
    ? ['', 'border-game-green', 'border-game-blue', 'border-game-red', 'border-game-gold'][pet.currentStageId] ?? 'border-game-gold'
    : 'border-gray-300';

  const stageTextColor = hasPet
    ? ['', 'text-game-green-text', 'text-game-blue-text', 'text-game-red-text', 'text-game-gold-text'][pet.currentStageId] ?? 'text-game-gold-text'
    : 'text-gray-400';

  const stageCardBg = hasPet
    ? ['', 'bg-gradient-to-br from-green-100 via-green-50 to-white', 'bg-gradient-to-br from-blue-100 via-sky-50 to-white', 'bg-gradient-to-br from-red-100 via-rose-50 to-white', 'bg-gradient-to-br from-yellow-100 via-amber-50 to-white'][pet.currentStageId] ?? 'bg-gradient-to-br from-yellow-100 via-amber-50 to-white'
    : 'bg-gray-50/80';

  const materialCount = inventory
    ? (inventory.LOGIC_CHIP ?? 0) + (inventory.ALGO_CORE ?? 0) + (inventory.DEBUG_JUICE ?? 0) + (inventory.CODE_CRYSTAL ?? 0)
    : 0;

  return (
    <>
    <article
      ref={cardRef}
      className={`
        group relative flex flex-col p-3 rounded-3xl
        border-2 transition-all duration-200 text-center w-full overflow-visible
        ${hasPet
          ? `${stageCardBg} ${stageBorderColor} hover:z-20 hover:shadow-card-raised hover:scale-[1.03] hover:border-game-purple/60`
          : 'bg-gray-50/80 border-dashed border-gray-300 hover:border-game-purple/40 hover:bg-white hover:shadow-card'}
      `}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <button
        onClick={onClick}
        className="flex min-h-[240px] sm:min-h-[280px] flex-col items-center gap-2 rounded-2xl text-center outline-none focus-visible:ring-4 focus-visible:ring-game-purple/25"
      >
        {/* 宠物展示框 */}
        <PetStageCard
          stageId={pet.currentStageId}
          onMouseEnter={handleSpotEnter}
          className={`
            dashboard-pet-frame dashboard-pet-hover-zone ${hoverAnimClass}
            w-32 h-32 md:w-36 md:h-36 rounded-2xl shrink-0
            ${!hasPet ? '!border-gray-300 !bg-gray-50' : ''}
          `}
        >
          <div
            className="dashboard-pet-float flex items-center justify-center w-full h-full"
            style={{
              '--pet-float-duration': `${floatDuration}s`,
              '--pet-float-delay': `${floatDelay}s`,
              '--pet-float-distance': `${floatDistance}px`,
            } as CSSProperties}
          >
            <PetImage
              imagePath={stage?.imagePath ?? ''}
              emoji={stage ? stage.emoji : '❓'}
              alt={stage?.name ?? '未知宠物'}
              className={`
                block max-w-[112%] max-h-[112%] object-contain text-8xl md:text-9xl
                ${hasPet ? 'dashboard-pet-image' : ''}
                ${!hasPet ? 'grayscale opacity-40' : ''}
              `}
              style={{ '--pet-stage-scale': stageImageScale } as CSSProperties}
            />
          </div>
        </PetStageCard>

        {/* 学生姓名 */}
        <h3 className="text-sm font-extrabold text-gray-700 leading-tight">
          {student.studentName}
        </h3>

        {/* 宠物必要信息 */}
        {hasPet ? (
          <>
            <div className="w-full space-y-1">
              <p className="truncate text-lg font-black text-gray-900 leading-tight">
                {pet.name}
              </p>
              <p className={`truncate text-xs font-extrabold ${stageTextColor}`}>
                Lv.{pet.currentStageId} · {stage?.name}
              </p>
            </div>

            {/* 经验进度条 */}
            <div className="w-full space-y-1">
              <div className="flex justify-between text-[10px] font-bold">
                <span className="text-gray-400">EXP</span>
                <span className="text-gray-500">
                  {isMaxStage ? 'MAX' : `${pet.currentExp}/${stage?.maxExp ?? '?'}`}
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden border border-gray-300">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${isMaxStage ? 'bg-game-gold' : 'bg-game-green'}`}
                  style={{ width: `${expPercent}%` }}
                />
              </div>
            </div>

            {/* 底部必要状态 */}
            <div className="mt-auto flex items-center gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-game-gold/15 text-gray-800">
                💰{points.toLocaleString()}
              </span>
            </div>
          </>
        ) : (
          <>
            <p className="text-lg font-black text-gray-500">尚未领养</p>
            <p className="text-xs text-gray-400 font-semibold animate-pulse-strong">
              点击领养宠物
            </p>
          </>
        )}
      </button>

      {/* 次要属性：按需展开 */}
      {hasPet && (
        <details className="dashboard-card-details mt-2 border-t border-gray-100 pt-2 text-left">
          <summary className="cursor-pointer list-none rounded-xl px-2 py-1 text-center text-[11px] font-extrabold text-gray-400 transition-colors hover:bg-gray-50 hover:text-game-purple">
            查看详情
          </summary>
          <div className="mt-2 space-y-2 rounded-2xl bg-gray-50/80 p-3 text-xs text-gray-500">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-gray-400">物种</span>
              <span className="truncate font-extrabold text-gray-700">{species.name}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-gray-400">分类</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-black ${species.category === 'COOL' ? 'bg-game-blue/15 text-game-blue' : 'bg-pink-100 text-pink-500'}`}>
                {species.category === 'COOL' ? '酷炫' : '可爱'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-gray-400">材料</span>
              <span className="font-extrabold text-game-blue">📦{materialCount}</span>
            </div>
            {materialCount > 0 && (
              <div className="grid grid-cols-2 gap-1">
                {(Object.keys(MATERIAL_DATABASE) as (keyof typeof MATERIAL_DATABASE)[]).map((matType) => {
                  const count = inventory[matType] ?? 0;
                  if (count <= 0) return null;
                  const mat = MATERIAL_DATABASE[matType];
                  return (
                    <span key={matType} className="truncate rounded-xl bg-white px-2 py-1 font-bold text-gray-500">
                      {mat.icon} {count}
                    </span>
                  );
                })}
              </div>
            )}
            {stage?.description && (
              <p className="line-clamp-3 leading-relaxed text-gray-400">
                {stage.description}
              </p>
            )}
          </div>
        </details>
      )}
    </article>

      {/* Spotlight 居中展示 — 角色一边做动画一边飞到中央，移开自动飞回 */}
      {spotlight && hasPet && stage && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
          onMouseLeave={(e) => {
            if (!(e.relatedTarget instanceof Node) || !e.currentTarget.contains(e.relatedTarget)) {
              setSpotPhase('card');
              setTimeout(() => setSpotlight(false), 1200);
            }
          }}
        >
          <div
            className="absolute transition-all duration-[1200ms] ease-out"
            style={{
              left: spotPhase === 'center' ? window.innerWidth / 2 : spotFrom.x,
              top: spotPhase === 'center' ? window.innerHeight / 2 : spotFrom.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <PetImage
              imagePath={stage.imagePath ?? ''}
              emoji={stage.emoji}
              alt={stage.name}
              className={`block text-[8rem] object-contain select-none drop-shadow-[0_0_60px_rgba(255,200,0,0.4)] ${spotPhase === 'center' ? hoverAnimClass.replace('hover-', 'anim-') : ''}`}
            />
          </div>
          <p className="absolute bottom-16 left-1/2 -translate-x-1/2 text-white text-xl font-black drop-shadow-lg text-center">
            {pet.name}<br />
            <span className="text-sm font-bold text-white/70">Lv.{pet.currentStageId} · {stage.name}</span>
          </p>
        </div>
      )}
    </>);
}
