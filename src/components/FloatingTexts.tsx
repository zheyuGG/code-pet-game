// ============================================================
// FloatingTexts —— 飘字特效渲染组件
//
// 职责：
//   - 消费 floatingTexts 队列
//   - 每个飘字在指定位置 absolute 定位
//   - CSS animate-float-up 驱动上升 + 淡出
//   - 动画结束后回调 onComplete 清理
// ============================================================

import { useEffect, useRef } from 'react';
import type { FloatingText } from '@/types/game';

interface FloatingTextsProps {
  items: FloatingText[];
  /** 动画完成后回调，传入飘字 id 以便清理 */
  onComplete: (id: string) => void;
}

/** 根据 variant 返回 Tailwind 颜色类名 */
function variantClass(variant: FloatingText['variant']): string {
  switch (variant) {
    case 'points_gain':
      return 'text-game-gold drop-shadow-[0_0_6px_rgba(255,200,0,0.8)]';
    case 'points_loss':
      return 'text-game-red drop-shadow-[0_0_6px_rgba(255,75,75,0.8)]';
    case 'exp_gain':
      return 'text-game-green drop-shadow-[0_0_6px_rgba(88,204,2,0.8)]';
    case 'material':
      return 'text-game-blue drop-shadow-[0_0_6px_rgba(28,176,246,0.8)]';
    case 'evolution':
      return 'text-game-purple drop-shadow-[0_0_8px_rgba(206,130,255,0.9)]';
  }
}

export default function FloatingTexts({ items, onComplete }: FloatingTextsProps) {
  return (
    <>
      {items.map((ft) => (
        <FloatingTextItem key={ft.id} item={ft} onDone={() => onComplete(ft.id)} />
      ))}
    </>
  );
}

/** 单个飘字元素，自带动画 + 自动清理 */
function FloatingTextItem({
  item,
  onDone,
}: {
  item: FloatingText;
  onDone: () => void;
}) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const handleEnd = () => onDone();
    el.addEventListener('animationend', handleEnd);
    return () => el.removeEventListener('animationend', handleEnd);
  }, [onDone]);

  return (
    <div
      ref={elRef}
      className="float-text fixed z-[90] pointer-events-none select-none"
      style={{
        left: `${item.x * 100}%`,
        top: `${item.y * 100}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <span
        className={`
          inline-block animate-float-up font-extrabold text-2xl tracking-wider
          ${variantClass(item.variant)}
        `}
        style={{
          textShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}
      >
        {item.text}
      </span>
    </div>
  );
}
