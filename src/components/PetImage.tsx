import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

interface PetImageProps {
  imagePath: string;
  emoji: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
}

interface PetStageCardProps {
  stageId?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const STAGE_CARD_CLASSES: Record<number, string> = {
  1: 'border-game-green/45 bg-gradient-to-br from-green-100 via-green-50 to-white shadow-green-100/70',
  2: 'border-game-blue/45 bg-gradient-to-br from-blue-100 via-sky-50 to-white shadow-blue-100/70',
  3: 'border-game-red/45 bg-gradient-to-br from-red-100 via-rose-50 to-white shadow-red-100/70',
  4: 'border-game-gold/60 bg-gradient-to-br from-yellow-100 via-amber-50 to-white shadow-yellow-100/80',
};

export function PetStageCard({ stageId = 1, className = '', style, children, onMouseEnter, onMouseLeave }: PetStageCardProps) {
  const stageClass = STAGE_CARD_CLASSES[stageId] ?? STAGE_CARD_CLASSES[1];

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`relative flex items-center justify-center overflow-visible border-2 shadow-inner ${stageClass} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

export default function PetImage({ imagePath, emoji, alt, className, style }: PetImageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  // 没有图片路径，直接显示 emoji
  if (!imagePath || imgFailed) {
    return (
      <span className={className} style={style} role="img" aria-label={alt}>
        {emoji}
      </span>
    );
  }

  return (
    <img
      src={imagePath}
      alt={alt}
      className={className}
      style={style}
      onError={() => setImgFailed(true)}
    />
  );
}
