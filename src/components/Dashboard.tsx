// ============================================================
// Dashboard —— 学生宠物总览仪表盘
//
// 职责：
//   - 展示所有学生及其宠物卡片的响应式网格
//   - 无学生时显示引导添加表单
//   - 点击卡片导航进入游戏视图
// ============================================================

import { useState, useCallback, useEffect } from 'react';
import type { StudentData } from '@/types/game';
import StudentCard from './StudentCard';

interface DashboardProps {
  students: StudentData[];
  onSelectStudent: (studentId: string) => void;
  onAddStudent: (name: string) => void;
  onMount: () => void;
}

export default function Dashboard({ students, onSelectStudent, onAddStudent, onMount }: DashboardProps) {
  const [addName, setAddName] = useState('');

  useEffect(() => {
    onMount();
  }, [onMount]);

  const handleAdd = useCallback(() => {
    const name = addName.trim();
    if (!name) return;
    onAddStudent(name);
    setAddName('');
  }, [addName, onAddStudent]);

  const hasStudents = students.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-game-bg to-purple-50/30 px-4 py-6 md:py-10">
      <div className="max-w-6xl mx-auto">
        {/* ========== 头部标题 ========== */}
        <div className="text-center mb-8">
          <div className="text-5xl md:text-6xl mb-3 animate-bounce-slow">🐾</div>
          <h1 className="text-2xl md:text-3xl font-black text-game-purple">
            我的编程宠物们
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {hasStudents
              ? `共 ${students.length} 位学生 · 点击卡片进入宠物空间`
              : '添加第一位学生，开启编程宠物之旅'}
          </p>
        </div>

        {/* ========== 空状态：引导添加学生 ========== */}
        {!hasStudents && (
          <div className="max-w-sm mx-auto">
            <div className="bg-white rounded-3xl shadow-card p-8 text-center border-2 border-game-purple/20 animate-pop-in">
              <div className="text-7xl mb-4 animate-bounce-slow">🥚</div>
              <h2 className="text-xl font-black text-game-purple mb-2">
                领养你的第一只编程宠物
              </h2>
              <p className="text-gray-400 text-sm font-semibold mb-5 leading-relaxed">
                添加一位学生，挑选专属宠物，一起开启编程冒险
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={addName}
                  onChange={(e) => setAddName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                  placeholder="输入学生姓名"
                  className="flex-1 px-4 py-3 rounded-2xl border-2 border-game-purple/30
                    font-semibold text-gray-700
                    focus:border-game-purple focus:outline-none focus:ring-2 focus:ring-game-purple/20"
                  autoFocus
                />
                <button
                  onClick={handleAdd}
                  className="px-6 py-3 rounded-2xl font-extrabold text-white
                    bg-gradient-to-r from-game-purple to-game-blue
                    shadow-lg hover:shadow-xl hover:scale-[1.02]
                    active:border-b-2 active:translate-y-[2px] transition-all duration-200"
                >
                  开始！
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========== 学生卡片网格 ========== */}
        {hasStudents && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {students.map((student, i) => (
              <div key={student.studentId} className="animate-pop-in">
                <StudentCard
                  student={student}
                  index={i}
                  onClick={() => onSelectStudent(student.studentId)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
