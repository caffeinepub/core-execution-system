import { useState } from 'react';
import { useUserStatus } from '../hooks/useQueries';
import LevelDisplay from './LevelDisplay';
import CircularProgress from './CircularProgress';
import QuestButtons from './QuestButtons';
import ImpulseScrollButton from './ImpulseScrollButton';
import RadarChart from './RadarChart';
import BossBattle from './BossBattle';
import HistoryLog from './HistoryLog';
import { Menu, X } from 'lucide-react';

export default function Dashboard() {
  const { data: userStatus, isLoading } = useUserStatus();
  const [showHistory, setShowHistory] = useState(false);

  if (isLoading || !userStatus) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#00ff41] text-2xl font-bold animate-pulse">
          LOADING SYSTEM...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="text-[#00ff41] text-sm tracking-widest">
            CORE EXECUTION SYSTEM
          </div>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="p-2 text-gray-400 hover:text-[#00ff41] transition-colors"
          >
            {showHistory ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Level Display */}
        <LevelDisplay level={userStatus.level} rank={userStatus.rank} />

        {/* Circular Progress with Streak */}
        <CircularProgress
          currentXp={userStatus.currentXp}
          level={userStatus.level}
          streakCount={Number(userStatus.streakCount)}
          mainQuestCompleted={userStatus.mainQuestCompleted}
          multiplier={userStatus.multiplier}
        />

        {/* Radar Chart */}
        <RadarChart worldBalances={userStatus.worldBalances} />

        {/* Quest Buttons */}
        <QuestButtons userStatus={userStatus} />

        {/* Impulse Scroll Button */}
        <ImpulseScrollButton deepWorkTierUnlocked={userStatus.deepWorkTierUnlocked} />

        {/* Boss Battle */}
        <BossBattle
          weeklyBoss={userStatus.weeklyBoss}
          bossCompleted={userStatus.bossCompleted}
          bossDeadline={userStatus.bossDeadline}
        />

        {/* History Log */}
        {showHistory && <HistoryLog />}

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm py-8 border-t border-gray-800">
          <p>
            © {new Date().getFullYear()} · Built with love using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'ces-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00ff41] hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
