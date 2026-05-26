// ============================================================
// PetSelector - 宠物召唤大厅 / 领养界面
// ============================================================

import { useMemo, useState } from 'react';
import type { PetCategory, PetSpecies } from '@/types/game';
import { PET_DATABASE, getPetsByCategory } from '@/config/petDatabase';
import PetImage, { PetStageCard } from './PetImage';

interface PetSelectorProps {
  studentName: string;
  onAdopt: (speciesId: string) => void;
}

const STAGE_BADGES = [
  'bg-green-100 text-game-green-text border border-green-200',
  'bg-blue-100 text-game-blue-text border border-blue-200',
  'bg-red-100 text-game-red-text border border-red-200',
  'bg-yellow-100 text-game-gold-text border border-yellow-200',
];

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

  const closeDetails = () => {
    if (!confirming) setSelectedPet(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-game-bg to-purple-50 py-6 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 animate-bounce-slow">🌟</div>
          <h1 className="text-3xl md:text-4xl font-black text-game-purple mb-2">
            宠物召唤大厅
          </h1>
          <p className="text-gray-500 text-lg">
            {studentName}，选择你的编程伙伴，签订永恒契约！
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-6 flex-wrap">
          {(
            [
              ['ALL', `全部 (${PET_DATABASE.length})`, '🌍'],
              ['COOL', `酷炫系列 (${coolCount})`, '🚀'],
              ['CUTE', `可爱系列 (${cuteCount})`, '🌸'],
            ] as const
          ).map(([key, label, icon]) => (
            <button
              key={key}
              onClick={() => setFilter(key as PetCategory | 'ALL')}
              className={`flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-extrabold transition-all duration-200 ${
                filter === key
                  ? 'bg-game-purple text-white shadow-card scale-105'
                  : 'bg-white text-gray-500 border-2 border-gray-200 hover:border-game-purple/30'
              }`}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[68vh] overflow-y-auto p-1">
          {filteredPets.map((pet) => (
            <button
              key={pet.id}
              onClick={() => setSelectedPet(pet)}
              className={`relative flex flex-col items-center gap-2 rounded-2xl border-2 bg-white p-3 text-center transition-all duration-200 hover:border-game-purple/40 hover:shadow-card ${
                selectedPet?.id === pet.id ? 'border-game-purple bg-purple-50 shadow-card-raised' : 'border-gray-200'
              }`}
            >
              <span
                className={`absolute right-2 top-2 rounded-xl px-1.5 py-0.5 text-[10px] font-black ${
                  pet.category === 'COOL' ? 'bg-game-blue/15 text-game-blue' : 'bg-pink-100 text-pink-500'
                }`}
              >
                {pet.category === 'COOL' ? '酷炫' : '可爱'}
              </span>
              <PetStageCard stageId={1} className="h-28 w-28 rounded-2xl">
                <PetImage
                  imagePath={pet.stages[0]?.imagePath ?? ''}
                  emoji={pet.iconEmoji}
                  alt={pet.name}
                  className="h-24 w-24 object-contain"
                />
              </PetStageCard>
              <span className="text-xs font-extrabold leading-tight text-gray-700">
                {pet.name}
              </span>
              <div className="flex gap-1">
                {pet.stages.map((stage) => (
                  <PetStageCard key={stage.stageId} stageId={stage.stageId} className="h-6 w-6 rounded-lg">
                    <PetImage
                      imagePath={stage.imagePath}
                      emoji={stage.emoji}
                      alt={stage.name}
                      className="h-5 w-5 object-contain"
                    />
                  </PetStageCard>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedPet && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pet-detail-title"
          onClick={closeDetails}
        >
          <div
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white shadow-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-gray-100 bg-white/95 px-5 py-4 backdrop-blur">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 id="pet-detail-title" className="truncate text-2xl font-black text-gray-800">
                    {selectedPet.name}
                  </h2>
                  <span
                    className={`shrink-0 rounded-xl px-2.5 py-1 text-xs font-black ${
                      selectedPet.category === 'COOL'
                        ? 'bg-game-blue/15 text-game-blue'
                        : 'bg-pink-100 text-pink-500'
                    }`}
                  >
                    {selectedPet.category === 'COOL' ? '酷炫科技路线' : '可爱Q萌路线'}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-500">
                  {selectedPet.description}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDetails}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 text-xl font-black text-gray-400 transition hover:border-gray-300 hover:text-gray-600"
                aria-label="关闭"
              >
                ×
              </button>
            </div>

            <div className="grid gap-4 p-5 md:grid-cols-2 xl:grid-cols-4">
              {selectedPet.stages.map((stage, index) => (
                <section
                  key={stage.stageId}
                  className="rounded-2xl border-2 border-gray-100 bg-gray-50/70 p-4"
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className={`rounded-xl px-2.5 py-1 text-xs font-black ${STAGE_BADGES[index]}`}>
                      阶段 {stage.stageId}
                    </span>
                    <span className="truncate text-sm font-extrabold text-gray-700">
                      {stage.name}
                    </span>
                  </div>
                  <PetStageCard stageId={stage.stageId} className="mb-3 aspect-square rounded-2xl">
                    <PetImage
                      imagePath={stage.imagePath}
                      emoji={stage.emoji}
                      alt={stage.name}
                      className="h-full w-full object-contain p-2"
                    />
                  </PetStageCard>
                  <p className="text-sm leading-relaxed text-gray-600">
                    {stage.description}
                  </p>
                </section>
              ))}
            </div>

            <div className="border-t border-gray-100 bg-gray-50 px-5 py-4">
              <button
                onClick={handleConfirm}
                disabled={confirming}
                className="w-full rounded-2xl bg-gradient-to-r from-game-gold to-game-orange border-b-4 border-game-orange py-3.5 text-lg font-extrabold text-white shadow-xl transition-all duration-200 hover:scale-[1.01] hover:shadow-2xl active:border-b-2 active:translate-y-[2px] disabled:cursor-wait disabled:opacity-60"
              >
                {confirming ? '契约签订中...' : `确认契约 · 领养${selectedPet.name}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
