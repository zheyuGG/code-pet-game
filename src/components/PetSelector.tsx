// ============================================================
// PetSelector —— 宠物召唤大厅 / 领养界面
//
// 职责：
//   - 展示全部可领养宠物图鉴
//   - 按酷炫/可爱分类筛选
//   - 点击查看宠物详情：完整背景故事 + 4阶段进化预览
//   - 确认契约，为学生绑定选中宠物
// ============================================================

import { useState, useMemo } from 'react';
import type { PetSpecies, PetCategory } from '@/types/game';
import { PET_DATABASE, getPetsByCategory } from '@/config/petDatabase';

// --------------------- Props ---------------------

interface PetSelectorProps {
  studentName: string;
  onAdopt: (speciesId: string) => void;
}

// --------------------- 阶段名称颜色 ---------------------

const STAGE_COLORS = [
  'text-gray-500 bg-gray-100',
  'text-game-green bg-green-50',
  'text-game-blue bg-blue-50',
  'text-game-purple bg-purple-100',
];

// --------------------- 组件 ---------------------

export default function PetSelector({ studentName, onAdopt }: PetSelectorProps) {
  const [filter, setFilter] = useState<PetCategory | 'ALL'>('ALL');
  const [selectedPet, setSelectedPet] = useState<PetSpecies | null>(null);
  const [confirming, setConfirming] = useState(false);

  const filteredPets = useMemo(() => getPetsByCategory(filter), [filter]);

  const coolCount = PET_DATABASE.filter((p) => p.category === 'COOL').length;
  const cuteCount = PET_DATABASE.filter((p) => p.category === 'CUTE').length;

  const handleConfirm = () => {
    if (!selectedPet) return;
    setConfirming(true);
    onAdopt(selectedPet.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-game-bg to-purple-50 py-6 px-4">
      <div className="max-w-4xl mx-auto">
        {/* ========== 头部标题 ========== */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 animate-bounce-slow">🌟</div>
          <h1 className="text-3xl md:text-4xl font-black text-game-purple mb-2">
            宠物召唤大厅
          </h1>
          <p className="text-gray-500 text-lg">
            {studentName}，选择你的编程伙伴，签订永恒契约！
          </p>
        </div>

        {/* ========== 筛选标签 ========== */}
        <div className="flex justify-center gap-3 mb-6 flex-wrap">
          {(
            [
              ['ALL', `全部 (${PET_DATABASE.length})`, '🌐'],
              ['COOL', `酷炫系列 (${coolCount})`, '🛸'],
              ['CUTE', `可爱系列 (${cuteCount})`, '🌸'],
            ] as const
          ).map(([key, label, icon]) => (
            <button
              key={key}
              onClick={() => setFilter(key as PetCategory | 'ALL')}
              className={`
                px-5 py-2.5 rounded-2xl font-extrabold text-sm
                transition-all duration-200 flex items-center gap-2
                ${
                  filter === key
                    ? 'bg-game-purple text-white shadow-xl scale-105'
                    : 'bg-white text-gray-500 border-2 border-gray-200 hover:border-game-purple/30'
                }
              `}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>

        {/* ========== 主区域：网格 + 详情 ========== */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* ---- 左侧：宠物卡片网格 ---- */}
          <div className="flex-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[60vh] overflow-y-auto p-1">
              {filteredPets.map((pet) => (
                <button
                  key={pet.id}
                  onClick={() => setSelectedPet(pet)}
                  className={`
                    relative flex flex-col items-center gap-1.5 p-3 rounded-2xl
                    border-2 transition-all duration-200 text-center
                    ${
                      selectedPet?.id === pet.id
                        ? 'border-game-purple bg-purple-50 shadow-lg scale-[1.03]'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                    }
                  `}
                >
                  {/* 分类角标 */}
                  <span
                    className={`
                      absolute top-2 right-2 text-[10px] font-black px-1.5 py-0.5 rounded-lg
                      ${pet.category === 'COOL' ? 'bg-game-blue/15 text-game-blue' : 'bg-pink-100 text-pink-500'}
                    `}
                  >
                    {pet.category === 'COOL' ? '酷炫' : '可爱'}
                  </span>
                  <span className="text-4xl">{pet.iconEmoji}</span>
                  <span className="text-xs font-extrabold text-gray-700 leading-tight">
                    {pet.name}
                  </span>
                  {/* 4阶段小圆点预览 */}
                  <div className="flex gap-1">
                    {pet.stages.map((s) => (
                      <span
                        key={s.stageId}
                        className="text-[10px]"
                        title={s.name}
                      >
                        {s.emoji}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ---- 右侧：选中宠物详情 ---- */}
          <div className="lg:w-80 shrink-0">
            {selectedPet ? (
              <div className="bg-white rounded-3xl shadow-xl border-2 border-game-purple/20 p-5 sticky top-4 animate-pop-in">
                {/* 标题 */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-5xl">{selectedPet.iconEmoji}</span>
                  <div>
                    <h2 className="text-xl font-black text-gray-800">
                      {selectedPet.name}
                    </h2>
                    <span
                      className={`
                        inline-block px-2 py-0.5 rounded-lg text-xs font-black
                        ${selectedPet.category === 'COOL' ? 'bg-game-blue/15 text-game-blue' : 'bg-pink-100 text-pink-500'}
                      `}
                    >
                      {selectedPet.category === 'COOL' ? '酷炫科技路线' : '可爱Q萌路线'}
                    </span>
                  </div>
                </div>

                {/* 背景故事 */}
                <p className="text-sm text-gray-600 leading-relaxed mb-4 bg-gray-50 rounded-2xl p-3 border border-gray-100">
                  {selectedPet.description}
                </p>

                {/* 4阶段进化预览 */}
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  进化路线
                </h3>
                <div className="space-y-2 mb-5">
                  {selectedPet.stages.map((stage, i) => (
                    <div
                      key={stage.stageId}
                      className={`
                        flex items-center gap-3 p-2.5 rounded-xl text-sm
                        ${STAGE_COLORS[i]}
                      `}
                    >
                      <span className="text-2xl shrink-0">{stage.emoji}</span>
                      <div className="min-w-0">
                        <p className="font-extrabold text-gray-800 text-xs">
                          Lv.{stage.stageId} · {stage.name}
                        </p>
                        <p className="text-[11px] text-gray-500 truncate">
                          {stage.description.slice(0, 30)}...
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 确认按钮 */}
                <button
                  onClick={handleConfirm}
                  disabled={confirming}
                  className="w-full py-3.5 rounded-2xl font-extrabold text-lg text-white
                    bg-gradient-to-r from-game-purple via-purple-500 to-game-blue
                    shadow-xl hover:shadow-2xl hover:scale-[1.02]
                    active:scale-95 transition-all duration-200
                    disabled:opacity-60 disabled:cursor-wait"
                >
                  {confirming ? '契约签订中...' : `🤝 确认契约 · 领养${selectedPet.name}`}
                </button>
              </div>
            ) : (
              /* 未选中提示 */
              <div className="bg-white rounded-3xl shadow-xl border-2 border-dashed border-gray-300 p-8 text-center sticky top-4">
                <span className="text-5xl block mb-3">👆</span>
                <p className="text-gray-400 font-bold text-sm">
                  从左侧图鉴中选择一只宠物
                </p>
                <p className="text-gray-300 text-xs mt-1">
                  查看它的背景故事和进化路线
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
