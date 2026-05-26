import { useEffect, useRef, useState, useCallback } from 'react';
import PetImage, { PetStageCard } from './PetImage';

// --------------------- 粒子 ---------------------

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  life: number; decay: number;
  size: number; color: string;
  gravity: number; drag: number;
}

const COLOR_PALETTE = [
  '#FFC800', '#FFE566', '#CE82FF', '#E0B0FF',
  '#1CB0F6', '#7DD8FF', '#58CC02', '#8DFF4B',
  '#FFFFFF', '#FFF3C4',
];

const PARTICLE_COUNT = 160;
const TITLE_SHOW_DELAY_MS = 1800;

// --------------------- Props ---------------------

interface EvolutionCanvasProps {
  newStageName: string;
  newStageEmoji: string;
  newStageImagePath: string;
  newStageDescription: string;
  newStageId: number;
  prevStageName: string;
  onComplete: () => void;
}

// 阶段边框颜色
const STAGE_BORDER: Record<number, string> = {
  2: 'border-game-blue',
  3: 'border-game-red',
  4: 'border-game-gold',
};
const STAGE_GLOW: Record<number, string> = {
  2: 'rgba(28,176,246,0.6)',
  3: 'rgba(255,75,75,0.6)',
  4: 'rgba(255,200,0,0.6)',
};
const STAGE_TEXT: Record<number, string> = {
  2: 'text-game-blue-text',
  3: 'text-game-red-text',
  4: 'text-game-gold-text',
};

// --------------------- 组件 ---------------------

export default function EvolutionCanvas({
  newStageName, newStageEmoji, newStageImagePath,
  newStageDescription, newStageId, prevStageName, onComplete,
}: EvolutionCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

  const [phase, setPhase] = useState<'particles' | 'title' | 'done'>('particles');
  const [flashVisible, setFlashVisible] = useState(true);

  const borderColor = STAGE_BORDER[newStageId] ?? 'border-game-gold';
  const glowColor = STAGE_GLOW[newStageId] ?? 'rgba(255,200,0,0.6)';
  const stageText = STAGE_TEXT[newStageId] ?? 'text-game-gold-text';

  // 切换到 title 阶段后停止绘制，避免资源浪费
  const stoppedRef = useRef(false);

  const initParticles = useCallback((cx: number, cy: number) => {
    const particles: Particle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speedBase = 2 + Math.random() * 8;
      const speed = i < 30 ? speedBase * 0.3 : speedBase;
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed * (0.6 + Math.random() * 0.8),
        vy: Math.sin(angle) * speed * (0.6 + Math.random() * 0.8) - 1,
        life: 1,
        decay: 0.004 + Math.random() * 0.008,
        size: 2 + Math.random() * 5,
        color: COLOR_PALETTE[Math.floor(Math.random() * COLOR_PALETTE.length)],
        gravity: 0.02 + Math.random() * 0.06,
        drag: 0.985 + Math.random() * 0.01,
      });
    }
    return particles;
  }, []);

  // ---- 粒子动画 ----

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    particlesRef.current = initParticles(cx, cy);

    const flashTimer = setTimeout(() => setFlashVisible(false), 600);
    const titleTimer = setTimeout(() => setPhase('title'), TITLE_SHOW_DELAY_MS);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const alpha = p.life;
        const currentSize = p.size * (0.5 + p.life * 0.5);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = currentSize * 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2);
        ctx.fill();
        if (p.size > 4 && p.life > 0.5) {
          ctx.globalAlpha = alpha * 0.3;
          ctx.beginPath();
          ctx.arc(p.x, p.y, currentSize * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!stoppedRef.current) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(flashTimer);
      clearTimeout(titleTimer);
      window.removeEventListener('resize', resize);
    };
  }, [initParticles]);

  // 当进入 title 阶段时，停止粒子动画
  useEffect(() => {
    if (phase === 'title') {
      stoppedRef.current = true;
    }
  }, [phase]);

  // ---- 确认按钮 ----

  const handleConfirm = () => {
    setPhase('done');
    onComplete();
  };

  // ---- 渲染 ----

  if (phase === 'done') return null;

  return (
    <>
      {/* Canvas 粒子层 */}
      <canvas ref={canvasRef} className="evolution-canvas" />

      {/* 全屏闪烁 */}
      {flashVisible && (
        <div className="fixed inset-0 z-[102] bg-white animate-screen-flash pointer-events-none" />
      )}

      {/* 进化成功卡片 */}
      {phase === 'title' && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center bg-black/50">
          <div
            className={`text-center animate-evolve-title bg-gray-900/95 backdrop-blur-xl rounded-3xl p-10 mx-4 max-w-lg w-full border-4 ${borderColor}`}
            style={{ boxShadow: `0 0 60px ${glowColor}, 0 20px 60px rgba(0,0,0,0.5)` }}
          >
            {/* 进化后宠物图片 */}
            <div className="flex justify-center mb-4">
              <PetStageCard stageId={newStageId} className="h-48 w-48 sm:h-64 sm:w-64 rounded-3xl">
              <PetImage
                imagePath={newStageImagePath}
                emoji={newStageEmoji}
                alt={newStageName}
                className="block text-8xl max-w-[240px] max-h-[240px] object-contain drop-shadow-[0_0_40px_rgba(255,200,0,0.5)]"
              />
              </PetStageCard>
            </div>

            {/* 等级标签 */}
            <span className={`inline-block px-5 py-1.5 rounded-full text-sm font-black ${stageText} bg-gray-800 border ${borderColor} mb-3`}>
              Lv.{newStageId} / 4
            </span>

            {/* 旧形态 → 新形态 */}
            <p className="text-lg text-gray-400 line-through mb-1">{prevStageName}</p>
            <div className="text-3xl mb-2">⬇</div>
            <h1 className="text-4xl md:text-5xl font-black text-game-gold mb-3 tracking-wider">
              {newStageName}
            </h1>

            {/* 描述 */}
            <p className="text-sm text-gray-200 leading-relaxed mb-4 max-w-md mx-auto">
              {newStageDescription}
            </p>

            {/* 恭喜 */}
            <p className="text-xl font-bold text-white mb-6">恭喜进化！解锁全新段位！</p>

            {/* 星星 */}
            <div className="flex justify-center gap-3 mb-6 text-3xl">
              <span className="animate-bounce-slow">⭐</span>
              <span className="animate-bounce-slow" style={{ animationDelay: '0.2s' }}>🌟</span>
              <span className="animate-bounce-slow" style={{ animationDelay: '0.4s' }}>⭐</span>
            </div>

            {/* 确认按钮 */}
            <button
              onClick={handleConfirm}
              className="px-10 py-3.5 rounded-2xl font-extrabold text-lg text-white
                bg-gradient-to-r from-game-gold to-game-orange border-b-4 border-game-orange
                shadow-xl hover:shadow-2xl hover:scale-105
                active:border-b-2 active:translate-y-[2px] transition-all duration-200 animate-bounce-slow"
            >
              确认
            </button>
          </div>
        </div>
      )}
    </>
  );
}
