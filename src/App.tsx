// ============================================================
// App.tsx v3.0 —— 应用根组件（仪表盘 + 游戏详情 + 教师弹窗）
//
// 架构：
//   App (AppView 状态机)
//   ├── Dashboard (dashboard 模式 — 所有学生卡片网格)
//   │   └── StudentCard[] (每个学生一张宠物卡片)
//   ├── StudentGame (game 模式 — 单个学生游戏视图)
//   │   ├── PetSelector (未领养时)
//   │   └── PetGameDashboard (已领养时)
//   ├── TeacherFAB (固定右下角浮动按钮)
//   └── TeacherModal (点击 FAB 弹出)
// ============================================================

import { useMemo, useCallback, useState, useEffect, useRef } from 'react';
import { useSystemState } from '@/hooks/useSystemState';
import { useStudentData } from '@/hooks/useStudentData';
import { usePetGame } from '@/hooks/usePetGame';
import Dashboard from '@/components/Dashboard';
import TeacherFAB from '@/components/TeacherFAB';
import TeacherModal from '@/components/TeacherModal';
import PetGameDashboard from '@/components/PetGameDashboard';
import PetSelector from '@/components/PetSelector';
import type { FloatingText } from '@/types/game';
import { storageService } from '@/services/localStorageService';

// ====================================================================
// App 根组件
// ====================================================================

type AppView =
  | { mode: 'dashboard' }
  | { mode: 'game'; studentId: string };

function App() {
  const system = useSystemState();

  const {
    students,
    isReady,
    addStudent,
    switchStudent,
    removeStudent,
    adoptPet,
    reloadAllStudents,
    refreshStudent,
  } = system;

  const [view, setView] = useState<AppView>({ mode: 'dashboard' });
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [syncVersion, setSyncVersion] = useState(0);

  const handleRefresh = useCallback(async () => {
    await reloadAllStudents();
    setSyncVersion((v) => v + 1);
  }, [reloadAllStudents]);

  // 尚未初始化完毕
  if (!isReady) {
    return (
      <div className="min-h-screen bg-game-bg flex items-center justify-center">
        <div className="text-center animate-pulse-strong">
          <span className="text-6xl block mb-4">⏳</span>
          <p className="text-game-purple font-black text-xl">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-game-bg">
      {/* ========== 主内容区 ========== */}
      {view.mode === 'dashboard' ? (
        <Dashboard
          students={students}
          onSelectStudent={(id) => {
            switchStudent(id);
            setView({ mode: 'game', studentId: id });
          }}
          onAddStudent={addStudent}
          onMount={reloadAllStudents}
        />
      ) : (
        <div className="relative min-h-screen">
          {/* 返回按钮 */}
          <button
            onClick={() => setView({ mode: 'dashboard' })}
            className="fixed left-4 top-4 z-30 px-4 py-2.5 rounded-2xl
              font-extrabold text-sm text-gray-500
              bg-white border-2 border-gray-200 shadow-card
              hover:border-game-purple/40 hover:text-game-purple hover:shadow-card-raised
              active:scale-95 transition-all duration-200 flex items-center gap-1.5"
          >
            <span className="text-lg">←</span> 返回
          </button>
          <StudentGame
            key={view.studentId}
            studentId={view.studentId}
            studentName={students.find((s) => s.studentId === view.studentId)?.studentName ?? ''}
            onAdoptPet={(speciesId) => adoptPet(view.studentId, speciesId)}
            syncVersion={syncVersion}
            onSyncToSystem={(updater) => {
              const cur = students.find((s) => s.studentId === view.studentId);
              if (cur) refreshStudent(updater(cur));
            }}
          />
        </div>
      )}

      {/* ========== 教师浮动按钮 ========== */}
      <TeacherFAB onClick={() => setShowTeacherModal(true)} />

      {/* ========== 教师发奖弹窗 ========== */}
      <TeacherModal
        students={students}
        isOpen={showTeacherModal}
        onClose={() => setShowTeacherModal(false)}
        onAddStudent={addStudent}
        onRemoveStudent={removeStudent}
        onRefresh={handleRefresh}
      />
    </div>
  );
}

// ====================================================================
// 单个学生的游戏视图（通过 key 隔离 Hook 实例）
// ====================================================================

interface StudentGameProps {
  studentId: string;
  studentName: string;
  onAdoptPet: (speciesId: string) => void;
  syncVersion: number;
  onSyncToSystem: (updater: (prev: import('@/types/game').StudentData) => import('@/types/game').StudentData) => void;
}

function StudentGame({ studentId, studentName, onAdoptPet, syncVersion, onSyncToSystem }: StudentGameProps) {
  const student = useStudentData({ studentId, studentName });
  const {
    studentData,
    deductPoints,
    consumeMaterials,
    updatePet,
    floatingTexts: studentFloatTexts,
    clearFloatingText: clearStudentFloat,
    isLoaded,
    reloadFromStorage,
  } = student;

  // 跟踪最新 studentData，供 handleRenamePet 直接落盘用
  const studentDataRef = useRef(studentData);
  useEffect(() => {
    studentDataRef.current = studentData;
  }, [studentData]);

  // 外部数据变更时（如教师发奖），重新从 storage 加载
  useEffect(() => {
    if (syncVersion > 0) {
      reloadFromStorage();
    }
  }, [syncVersion, reloadFromStorage]);

  const petGame = usePetGame({
    studentData,
    dataOps: { deductPoints, consumeMaterials, updatePet },
  });

  // 合并飘字
  const allFloatingTexts: FloatingText[] = useMemo(
    () => [...studentFloatTexts, ...petGame.floatingTexts],
    [studentFloatTexts, petGame.floatingTexts],
  );

  const handleClearFloat = useCallback(
    (id: string) => {
      clearStudentFloat(id);
      petGame.clearFloatingText(id);
    },
    [clearStudentFloat, petGame.clearFloatingText],
  );

  // 领养宠物：本地立即更新（触发 UI 切换），同步通知外部记录
  const handleAdoptPet = useCallback(
    (speciesId: string) => {
      updatePet((prev) => ({ ...prev, speciesId, currentStageId: 1, currentExp: 0 }));
      onAdoptPet(speciesId);
    },
    [updatePet, onAdoptPet],
  );

  // 更换宠物：清除 speciesId → 回到选宠页
  const handleChangePet = useCallback(() => {
    updatePet((prev) => ({ ...prev, speciesId: '', currentStageId: 1, currentExp: 0 }));
  }, [updatePet]);

  // 改宠物名字（同步更新 state + 系统缓存 + 直接落盘确保持久化）
  const handleRenamePet = useCallback(
    (newName: string) => {
      updatePet((prev) => ({ ...prev, name: newName }));
      onSyncToSystem((prev) => ({ ...prev, pet: { ...prev.pet, name: newName } }));
      // 直接写入 localStorage，不依赖 auto-save 的异步时序
      const latest = studentDataRef.current;
      storageService.saveStudentData({
        ...latest,
        pet: { ...latest.pet, name: newName },
      });
    },
    [updatePet, onSyncToSystem],
  );

  // 尚未加载完成
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse-strong text-game-purple font-black text-lg">
          加载学生数据...
        </div>
      </div>
    );
  }

  // 未领养宠物 → 显示选宠界面
  if (!studentData.pet.speciesId) {
    return (
      <PetSelector
        studentName={studentName}
        onAdopt={handleAdoptPet}
      />
    );
  }

  // 已领养 → 主游戏大厅
  return (
    <PetGameDashboard
      studentData={studentData}
      petGame={petGame}
      floatingTexts={allFloatingTexts}
      onClearFloatingText={handleClearFloat}
      onChangePet={handleChangePet}
      onRenamePet={handleRenamePet}
    />
  );
}

export default App;
