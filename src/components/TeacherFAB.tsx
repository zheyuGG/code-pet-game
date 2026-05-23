// ============================================================
// TeacherFAB —— 教师控制台浮动按钮
//
// 固定右下角，始终可见，点击弹出 TeacherModal
// ============================================================

interface TeacherFABProps {
  onClick: () => void;
}

export default function TeacherFAB({ onClick }: TeacherFABProps) {
  return (
    <button
      onClick={onClick}
      aria-label="教师控制台"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 md:w-16 md:h-16
        rounded-full bg-gradient-to-br from-game-purple to-game-blue
        shadow-2xl hover:shadow-[0_0_30px_rgba(206,130,255,0.5)]
        hover:scale-110 active:scale-95
        transition-all duration-200
        flex items-center justify-center
        animate-pulse-strong"
    >
      <span className="text-2xl md:text-3xl drop-shadow-md">🍎</span>
    </button>
  );
}
