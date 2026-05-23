// ============================================================
// EvolutionCanvas —— 进化粒子爆发全屏动效
//
// 职责：
//   - 当 isEvolving 为 true 时激活
//   - Canvas 渲染 150+ 彩色魔法粒子
//   - 粒子从屏幕中心爆发，带重力、阻力和生命周期衰减
//   - 遮罩层闪烁 + 进化成功标题弹出
//   - 动画完成后回调 onComplete
//
// 物理模型：
//   - 初始化：随机角度 + 随机速度矢量
//   - 每帧：重力 vy += gravity * dt
//   - 每帧：阻力 vx *= drag; vy *= drag
//   - 生命值线性衰减，影响透明度和大小
// ============================================================

import { useEffect, useRef, useState, useCallback } from 'react';

// --------------------- 粒子数据 ---------------------

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 0 ~ 1，1=新生，0=消亡
  decay: number; // 每帧生命衰减量
  size: number;
  color: string;
  gravity: number;
  drag: number;
}

// 粒子调色板：金色 / 紫色 / 蓝色 / 绿色 / 白色
const COLOR_PALETTE = [
  '#FFC800', // game-gold
  '#FFE566',
  '#CE82FF', // game-purple
  '#E0B0FF',
  '#1CB0F6', // game-blue
  '#7DD8FF',
  '#58CC02', // game-green
  '#8DFF4B',
  '#FFFFFF',
  '#FFF3C4',
];

const PARTICLE_COUNT = 160;
const ANIMATION_DURATION_MS = 3000; // 3秒粒子动画
const TITLE_SHOW_DELAY_MS = 1800; // 1.8秒后弹出标题

// --------------------- 组件 Props ---------------------

interface EvolutionCanvasProps {
  /** 进化后的新阶段名称 */
  newStageName: string;
  /** 进化前的阶段名称 */
  prevStageName: string;
  /** 整个进化流程完成后的回调 */
  onComplete: () => void;
}

// --------------------- 组件实现 ---------------------

export default function EvolutionCanvas({
  newStageName,
  prevStageName,
  onComplete,
}: EvolutionCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  const [phase, setPhase] = useState<'particles' | 'title' | 'done'>('particles');
  const [flashVisible, setFlashVisible] = useState(true);

  // ---- 初始化粒子 ----

  const initParticles = useCallback((cx: number, cy: number) => {
    const particles: Particle[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // 随机角度（均匀分布）
      const angle = Math.random() * Math.PI * 2;
      // 速度：内圈慢，外圈快（营造层次感）
      const speedBase = 2 + Math.random() * 8;
      // 加入一些低速度粒子形成"光晕"
      const speed = i < 30 ? speedBase * 0.3 : speedBase;

      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed * (0.6 + Math.random() * 0.8),
        vy: Math.sin(angle) * speed * (0.6 + Math.random() * 0.8) - 1, // 轻微偏上
        life: 1,
        decay: 0.004 + Math.random() * 0.008, // 不同粒子消亡速度不同
        size: 2 + Math.random() * 5,
        color: COLOR_PALETTE[Math.floor(Math.random() * COLOR_PALETTE.length)],
        gravity: 0.02 + Math.random() * 0.06,
        drag: 0.985 + Math.random() * 0.01,
      });
    }
    return particles;
  }, []);

  // ---- 动画循环 ----

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Canvas 全屏尺寸
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    // 初始化粒子
    particlesRef.current = initParticles(cx, cy);
    startTimeRef.current = performance.now();

    // 闪烁遮罩在 600ms 后淡出
    const flashTimer = setTimeout(() => setFlashVisible(false), 600);

    // 标题弹出定时器
    const titleTimer = setTimeout(() => setPhase('title'), TITLE_SHOW_DELAY_MS);

    // 总完成定时器
    const doneTimer = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, ANIMATION_DURATION_MS);

    // ---- 帧循环 ----
    const animate = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(elapsed / ANIMATION_DURATION_MS, 1);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // 物理更新
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        // 移除死亡粒子
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        // 绘制粒子：透明度随生命值 + 全局进度衰减
        const alpha = p.life * (1 - progress * 0.3);
        const currentSize = p.size * (0.5 + p.life * 0.5);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = currentSize * 3;

        // 绘制圆形粒子
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2);
        ctx.fill();

        // 给大型粒子加一层外光晕
        if (p.size > 4 && p.life > 0.5) {
          ctx.globalAlpha = alpha * 0.3;
          ctx.beginPath();
          ctx.arc(p.x, p.y, currentSize * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // 还在粒子阶段且粒子还活着，继续循环
      if (phase === 'particles' && particles.length > 0) {
        rafRef.current = requestAnimationFrame(animate);
      } else if (phase === 'particles') {
        // 粒子全部消亡但阶段未切换，继续推进到 title
        // 不做额外操作，等待 titleTimer 触发
        rafRef.current = requestAnimationFrame(animate);
      }
      // title / done 阶段不再绘制粒子
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(flashTimer);
      clearTimeout(titleTimer);
      clearTimeout(doneTimer);
      window.removeEventListener('resize', resize);
    };
  }, [initParticles, onComplete, phase]);

  // ---- 渲染 ----

  return (
    <>
      {/* Canvas 粒子层 */}
      <canvas
        ref={canvasRef}
        className="evolution-canvas"
      />

      {/* 全屏闪烁遮罩 */}
      {flashVisible && (
        <div className="fixed inset-0 z-[102] bg-white animate-screen-flash pointer-events-none" />
      )}

      {/* 进化成功标题弹窗 */}
      {phase === 'title' && (
        <div className="fixed inset-0 z-[105] flex items-center justify-center pointer-events-none">
          <div className="text-center animate-evolve-title">
            {/* 旧形态 → 新形态 对比 */}
            <p className="text-2xl text-white/70 mb-2 drop-shadow-lg">
              {prevStageName}
            </p>
            <p className="text-5xl mb-4 drop-shadow-lg">⬇</p>
            <h1 className="text-5xl md:text-7xl font-black text-game-gold mb-4 drop-shadow-[0_0_40px_rgba(255,200,0,0.8)] tracking-wider">
              {newStageName}
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
              恭喜进化！解锁全新段位！
            </p>
            {/* 装饰星星 */}
            <div className="flex justify-center gap-4 mt-6 text-4xl">
              <span className="animate-bounce-slow">⭐</span>
              <span className="animate-bounce-slow" style={{ animationDelay: '0.2s' }}>🌟</span>
              <span className="animate-bounce-slow" style={{ animationDelay: '0.4s' }}>⭐</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
