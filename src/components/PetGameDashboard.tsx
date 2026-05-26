// ============================================================
// PetGameDashboard v2.0 —— 主游戏大厅（增强动效版）
//
// 新增：
//   - 宠物物种信息展示（名称、分类、进化路线）
//   - 满经验可进化时：金色流光外框 + 宠物高频摇晃
//   - 呼吸浮空动画（4秒周期，上下浮动10px + 2%缩放）
// ============================================================

import { useState, useCallback } from 'react';
import type { StudentData, FloatingText } from '@/types/game';
import type { UsePetGameReturn } from '@/hooks/usePetGame';
import {
  FOOD_SHOP,
  MATERIAL_DATABASE,
  MAX_STAGE_ID,
} from '@/config/gameConfig';
import { getPetById } from '@/config/petDatabase';
import EvolutionCanvas from './EvolutionCanvas';
import PetImage, { PetStageCard } from './PetImage';

// --------------------- Props ---------------------

interface PetGameDashboardProps {
  studentData: StudentData;
  petGame: UsePetGameReturn;
  floatingTexts: FloatingText[];
  onClearFloatingText: (id: string) => void;
  /** 返回宠物选择页（更换宠物） */
  onChangePet?: () => void;
  /** 修改宠物昵称 */
  onRenamePet?: (newName: string) => void;
}

// --------------------- 组件 ---------------------

export default function PetGameDashboard({
  studentData,
  petGame,
  floatingTexts,
  onClearFloatingText,
  onChangePet,
  onRenamePet,
}: PetGameDashboardProps) {
  const {
    currentStage,
    currentExp,
    isMaxStage,
    isEvolving,
    feedPet,
    canEvolve,
    evolvePet,
    getMissingMaterials,
    finishEvolution,
  } = petGame;

  const { points, pet, inventory } = studentData;
  const species = pet.speciesId ? getPetById(pet.speciesId) : null;

  // 喂食触发弹性动画
  const [feedAnimTrigger, setFeedAnimTrigger] = useState(0);
  // 进化结果
  const [evolveResult, setEvolveResult] = useState<{
    newStageName: string;
    newStageEmoji: string;
    newStageImagePath: string;
    newStageDescription: string;
    newStageId: number;
    prevStageName: string;
  } | null>(null);

  // 改名
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameDraft, setRenameDraft] = useState('');

  // ---- 派生 ----
  const expPercent = isMaxStage ? 100 : Math.min((currentExp / currentStage.maxExp) * 100, 100);
  const isExpFull = !isMaxStage && currentExp >= currentStage.maxExp;
  const canEv = canEvolve();
  const missingMats = !canEv && isExpFull ? getMissingMaterials() : [];

  // 阶段边框颜色：Stage1 绿 → Stage2 蓝 → Stage3 红 → Stage4 金
  const stageBorderColor = ['', 'border-game-green', 'border-game-blue', 'border-game-red', 'border-game-gold'][pet.currentStageId] ?? 'border-game-gold';
  const stageTextColor = ['', 'text-game-green-text', 'text-game-blue-text', 'text-game-red-text', 'text-game-gold-text'][pet.currentStageId] ?? 'text-game-gold-text';
  const stageBgGradient = ['', 'from-green-100 to-green-50', 'from-blue-100 to-blue-50', 'from-red-100 to-red-50', 'from-yellow-100 to-game-gold/30'][pet.currentStageId] ?? 'from-yellow-100 to-game-gold/30';

  // ---- 喂食 ----
  const handleFeed = useCallback(
    (foodId: string, e: React.MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      if (feedPet(foodId, x, y).success) {
        setFeedAnimTrigger((t) => t + 1);
      }
    },
    [feedPet],
  );

  // ---- 进化 ----
  const handleEvolve = useCallback(() => {
    const result = evolvePet();
    if (result.success && species) {
      const newStage = species.stages[result.newStageId - 1];
      setEvolveResult({
        newStageName: result.stageName,
        newStageEmoji: newStage?.emoji ?? '✨',
        newStageImagePath: newStage?.imagePath ?? '',
        newStageDescription: newStage?.description ?? '',
        newStageId: result.newStageId,
        prevStageName: result.prevStageName,
      });
    }
  }, [evolvePet, species]);

  const handleEvolutionComplete = useCallback(() => {
    setEvolveResult(null);
    finishEvolution();
  }, [finishEvolution]);

  return (
    <div className="relative min-h-screen bg-game-bg pb-8">
      {/* ========== 飘字层 ========== */}
      {floatingTexts.map((ft) => (
        <FloatingTextFly key={ft.id} item={ft} onDone={() => onClearFloatingText(ft.id)} />
      ))}

      <div className="max-w-lg mx-auto px-4 pt-6 space-y-5">
        {/* ============================================================ */}
        {/* 头部：码币 + 背包                                                  */}
        {/* ============================================================ */}

        <div className="bg-white rounded-3xl shadow-card p-4 flex items-center gap-4 border-2 border-b-4 border-game-gold/30">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-game-gold to-game-orange flex items-center justify-center text-3xl shadow-lg">
            💰
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">码币余额</p>
            <p className="text-3xl font-black text-gray-800 tabular-nums">{points.toLocaleString()}</p>
          </div>
          {/* 更换宠物按钮 */}
          {onChangePet && (
            <button
              onClick={onChangePet}
              className="px-3 py-1.5 rounded-xl text-xs font-bold text-gray-400
                bg-gray-50 border border-gray-200 hover:bg-gray-100 hover:text-gray-600 transition-all"
            >
              更换宠物
            </button>
          )}
        </div>

        {/* 背包材料 */}
        <div className="bg-white rounded-3xl shadow-card p-4 border-2 border-b-4 border-game-blue/20">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">背包材料</h3>
          <div className="grid grid-cols-4 gap-2">
            {(Object.keys(MATERIAL_DATABASE) as (keyof typeof MATERIAL_DATABASE)[]).map((matType) => {
              const mat = MATERIAL_DATABASE[matType];
              const count = inventory[matType] ?? 0;
              return (
                <div
                  key={matType}
                  className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition-all
                    ${count > 0 ? 'bg-white border-2 shadow-sm ' + mat.colorClass.split(' ')[1] : 'bg-gray-50 border-2 border-dashed border-gray-200'}`}
                  title={mat.description}
                >
                  <span className="text-2xl">{mat.icon}</span>
                  <span className="text-[10px] font-semibold text-gray-500 leading-tight text-center">{mat.name}</span>
                  <span className={`text-sm font-black tabular-nums ${count > 0 ? 'text-gray-800' : 'text-gray-300'}`}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 中央宠物核心区 —— 增强动效版                                       */}
        {/* ============================================================ */}

        <div
          className={`
            relative overflow-hidden rounded-3xl shadow-card border-4 border-b-[6px]
            bg-gradient-to-b ${stageBgGradient} ${stageBorderColor}
            transition-all duration-700
            ${canEv ? 'animate-evolve-glow border-game-gold !shadow-[0_0_40px_rgba(255,200,0,0.5),0_0_80px_rgba(255,200,0,0.25)]' : ''}
          `}
        >
          {/* 段位标签 */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
            {/* 物种分类 */}
            {species && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase
                ${species.category === 'COOL' ? 'bg-game-blue/20 text-game-blue' : 'bg-pink-100 text-pink-500'}`}>
                {species.category === 'COOL' ? '酷炫' : '可爱'}
              </span>
            )}
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-white/80 backdrop-blur shadow-md ${stageTextColor}`}>
              Lv.{pet.currentStageId} / {MAX_STAGE_ID}
            </span>
          </div>

          {/* 物种名称 */}
          {species && (
            <div className="absolute top-4 left-4 z-10">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold text-gray-400 bg-white/60 backdrop-blur">
                {species.name}
              </span>
            </div>
          )}

          {/* 宠物展示 */}
          <div className="flex flex-col items-center pt-12 pb-6 px-6">
            {/* 宠物动画容器 */}
            <div key={feedAnimTrigger} className="mb-6 relative">
              {/* 外容器：4秒周期浮动 */}
              <div
                className="flex flex-col items-center justify-center"
                style={{ animation: 'petFloat 4s ease-in-out infinite' }}
              >
                {/* 环境光晕：跟随呼吸脉冲 */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] w-28 h-28 rounded-full blur-2xl pointer-events-none z-0"
                  style={{
                    background: canEv
                      ? 'rgba(255,200,0,0.4)'
                      : 'rgba(206,130,255,0.25)',
                    animation: canEv
                      ? 'petGlow 4s ease-in-out infinite'
                      : 'petGlow 5s ease-in-out infinite',
                  }}
                />
                {/* 内容器：呼吸缩放 或 高频进化摇晃 */}
                <PetStageCard
                  stageId={pet.currentStageId}
                  className="relative z-10 h-56 w-56 rounded-2xl"
                  style={{
                    animation: canEv
                      ? 'petBreathe 4s ease-in-out infinite, petEagerShake 0.25s ease-in-out infinite'
                      : feedAnimTrigger > 0
                        ? 'petPop 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
                        : 'petBreathe 4s ease-in-out infinite',
                  }}
                >
                  <PetImage
                    imagePath={currentStage.imagePath ?? ''}
                    emoji={currentStage.emoji}
                    alt={currentStage.name}
                    className={`
                      block text-8xl md:text-9xl select-none max-w-[200px] max-h-[200px] object-contain
                      ${canEv ? 'drop-shadow-[0_0_30px_rgba(255,200,0,0.7)]' : 'drop-shadow-[0_8px_24px_rgba(0,0,0,0.2)]'}
                      transition-all duration-500
                    `}
                  />
                </PetStageCard>
                {/* 地面投影：随高度变化缩小/变淡 */}
                <div
                  className="w-20 h-4 bg-black/20 rounded-[50%] blur-sm relative z-0"
                  style={{ animation: 'petShadow 4s ease-in-out infinite' }}
                />
              </div>
            </div>

            {/* 宠物名称 & 阶段 */}
            {isRenaming ? (
              <input
                autoFocus
                value={renameDraft}
                onChange={(e) => setRenameDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && renameDraft.trim()) {
                    onRenamePet?.(renameDraft.trim());
                    setIsRenaming(false);
                  }
                  if (e.key === 'Escape') setIsRenaming(false);
                }}
                onBlur={() => {
                  if (renameDraft.trim()) onRenamePet?.(renameDraft.trim());
                  setIsRenaming(false);
                }}
                className="text-2xl font-black text-gray-800 mb-1 bg-game-gold/10 border-2 border-game-gold rounded-xl px-3 py-1 text-center w-48 outline-none"
                maxLength={12}
              />
            ) : (
              <h2
                onClick={() => { setRenameDraft(pet.name); setIsRenaming(true); }}
                className="text-2xl font-black text-gray-800 mb-1 cursor-pointer hover:text-game-purple transition-colors"
                title="点击改名"
              >
                {pet.name} ✏️
              </h2>
            )}
            <h3 className={`text-lg font-extrabold mb-2 ${stageTextColor}`}>
              {currentStage.name}
            </h3>
            <p className="text-sm text-gray-500 text-center max-w-xs leading-relaxed">
              {currentStage.description}
            </p>

            {/* ========== 经验进度条 ========== */}
            <div className="w-full mt-5 space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-gray-400">EXP</span>
                {isMaxStage ? (
                  <span className="text-game-purple">已达上限</span>
                ) : (
                  <span className="text-gray-600">{currentExp} / {currentStage.maxExp}</span>
                )}
              </div>
              <div className="relative w-full h-5 bg-gray-200 rounded-full overflow-hidden shadow-inner border-2 border-gray-300">
                <div
                  className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ease-out
                    ${isExpFull || isMaxStage ? 'shimmer-bar' : 'bg-gradient-to-r from-game-green to-game-green/80'}`}
                  style={{ width: `${expPercent}%` }}
                />
                {isExpFull && !canEv && (
                  <div className="absolute inset-0 rounded-full bg-game-gold/30 animate-pulse-strong pointer-events-none" />
                )}
              </div>
              {isMaxStage && (
                <p className="text-center text-sm font-bold text-game-purple animate-pulse-strong">已达终极形态！</p>
              )}
              {isExpFull && !isMaxStage && !canEv && (
                <p className="text-center text-xs font-semibold text-game-orange">经验已满！但材料不足</p>
              )}
            </div>

            {/* 材料缺口 */}
            {missingMats.length > 0 && (
              <div className="w-full mt-3 p-3 rounded-2xl bg-red-50 border-2 border-red-200">
                <p className="text-xs font-bold text-red-500 mb-1.5">缺少材料：</p>
                <div className="flex flex-wrap gap-1.5">
                  {missingMats.map((m) => (
                    <span key={m.materialType} className="px-2.5 py-1 rounded-xl bg-white text-xs font-bold text-red-500 border border-red-200 shadow-sm">
                      {MATERIAL_DATABASE[m.materialType].icon} {m.materialName} ({m.owned}/{m.required})
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* ========== 进化按钮 ========== */}
            <div className="w-full mt-5">
              {isMaxStage ? (
                <div className="w-full py-4 rounded-2xl bg-gradient-to-r from-game-purple to-game-gold text-white text-center">
                  <span className="text-lg font-black tracking-wider drop-shadow-lg">
                    {currentStage.name} · 终极形态
                  </span>
                </div>
              ) : canEv ? (
                <button
                  onClick={handleEvolve}
                  disabled={isEvolving}
                  className="w-full py-4 rounded-2xl font-extrabold text-xl text-white
                    bg-gradient-to-r from-game-gold to-game-orange border-b-4 border-game-orange
                    animate-evolve-glow shadow-2xl
                    hover:scale-[1.03] active:border-b-2 active:translate-y-[2px]
                    transition-all duration-200
                    disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isEvolving ? '进化中...' : '⚡ 唤醒进化！⚡'}
                </button>
              ) : (
                <button
                  disabled
                  className="w-full py-3.5 rounded-2xl font-bold text-sm text-gray-400
                    bg-gray-100 border-2 border-dashed border-gray-300 cursor-not-allowed"
                >
                  {isExpFull ? '材料不足，无法进化' : `经验不足，继续喂养吧 (${currentExp}/${currentStage.maxExp})`}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 口粮商店                                                         */}
        {/* ============================================================ */}

        <div className="bg-white rounded-3xl shadow-card p-5 border-2 border-b-4 border-game-green/20">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <span>🛒</span> 编程口粮商店
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {FOOD_SHOP.map((food) => (
              <button
                key={food.id}
                onClick={(e) => handleFeed(food.id, e)}
                disabled={points < food.cost || isMaxStage}
                className={`
                  group relative flex items-center gap-3 p-3 rounded-2xl border-2 border-b-4 transition-all duration-200
                  ${points >= food.cost && !isMaxStage
                    ? 'border-game-green/30 bg-green-50/50 hover:border-game-green hover:shadow-lg hover:scale-[1.03] active:scale-95 cursor-pointer'
                    : 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-60'}
                `}
              >
                <span className="text-3xl shrink-0 drop-shadow-md group-hover:animate-bounce-slow transition-transform">{food.icon}</span>
                <div className="flex flex-col items-start min-w-0 flex-1">
                  <span className="text-xs font-extrabold text-gray-700 leading-tight">{food.name}</span>
                  <div className="flex gap-2">
                    <span className="text-[11px] font-bold text-game-green">+{food.expGain} EXP</span>
                  </div>
                </div>
                <span className="text-sm font-black text-game-orange shrink-0">-{food.cost} 💰</span>
              </button>
            ))}
          </div>
          {points < 10 && !isMaxStage && (
            <p className="text-center text-xs text-game-red font-semibold mt-3 animate-pulse-strong">
              码币不足！请老师发放奖励 💰
            </p>
          )}
        </div>
      </div>

      {/* ========== 进化 Canvas ========== */}
      {isEvolving && evolveResult && (
        <EvolutionCanvas
          newStageName={evolveResult.newStageName}
          newStageEmoji={evolveResult.newStageEmoji}
          newStageImagePath={evolveResult.newStageImagePath}
          newStageDescription={evolveResult.newStageDescription}
          newStageId={evolveResult.newStageId}
          prevStageName={evolveResult.prevStageName}
          onComplete={handleEvolutionComplete}
        />
      )}
    </div>
  );
}

// ====================================================================
// 内联飘字组件
// ====================================================================

function FloatingTextFly({ item, onDone }: { item: FloatingText; onDone: () => void }) {
  const variantStyles: Record<FloatingText['variant'], string> = {
    points_gain: 'text-game-gold drop-shadow-[0_0_8px_rgba(255,200,0,0.8)]',
    points_loss: 'text-game-red drop-shadow-[0_0_8px_rgba(255,75,75,0.8)]',
    exp_gain: 'text-game-green drop-shadow-[0_0_8px_rgba(88,204,2,0.8)]',
    material: 'text-game-blue drop-shadow-[0_0_8px_rgba(28,176,246,0.8)]',
    evolution: 'text-game-purple drop-shadow-[0_0_10px_rgba(206,130,255,0.9)]',
  };

  return (
    <div
      onAnimationEnd={onDone}
      className="float-text fixed z-[90] pointer-events-none select-none"
      style={{ left: `${item.x * 100}%`, top: `${item.y * 100}%`, transform: 'translate(-50%, -50%)' }}
    >
      <span className={`inline-block animate-float-up font-extrabold text-2xl tracking-wider ${variantStyles[item.variant]}`}
        style={{ textShadow: '0 2px 10px rgba(0,0,0,0.25)' }}>
        {item.text}
      </span>
    </div>
  );
}
