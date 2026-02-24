import { useState } from 'react';
import { useQuestActions } from '../hooks/useQuestActions';
import { World } from '../backend';
import { Crown, Loader2 } from 'lucide-react';

interface BossBattleProps {
  weeklyBoss: string;
  bossCompleted: boolean;
  bossDeadline: bigint;
}

export default function BossBattle({
  weeklyBoss,
  bossCompleted,
  bossDeadline,
}: BossBattleProps) {
  const { completeQuestMutation } = useQuestActions();
  const [bossTask, setBossTask] = useState(weeklyBoss);
  const [isEditing, setIsEditing] = useState(!weeklyBoss);

  const handleComplete = async () => {
    if (bossCompleted) return;
    await completeQuestMutation.mutateAsync({
      action: 'boss',
      world: World.wealth,
    });
  };

  const deadline = new Date(Number(bossDeadline) / 1000000);
  const isExpired = deadline < new Date();

  return (
    <div className="space-y-4">
      <div className="text-center text-sm text-gray-400 tracking-widest">
        WEEKLY BOSS BATTLE
      </div>

      <div
        className="p-6 border-2 border-[#ffd700] bg-[#0f0f0f] space-y-4"
        style={{
          boxShadow: '0 0 20px #ffd70040',
        }}
      >
        <div className="flex items-center justify-center space-x-2 text-[#ffd700]">
          <Crown size={24} />
          <span className="font-bold text-lg tracking-wider">HIGH FRICTION TASK</span>
        </div>

        {isEditing ? (
          <div className="space-y-2">
            <input
              type="text"
              value={bossTask}
              onChange={(e) => setBossTask(e.target.value)}
              placeholder="Enter your weekly boss task..."
              className="w-full px-4 py-2 bg-black border border-[#ffd700] text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#ffd700]"
            />
            <button
              onClick={() => setIsEditing(false)}
              className="w-full px-4 py-2 bg-[#ffd700] text-black font-bold tracking-wider hover:bg-[#ffed4e] transition-colors"
            >
              SET BOSS TASK
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center text-white text-lg">{bossTask || 'No task set'}</div>

            {bossCompleted ? (
              <div className="text-center text-[#00ff41] font-bold">
                ✓ COMPLETED (+500 XP)
              </div>
            ) : (
              <button
                onClick={handleComplete}
                disabled={completeQuestMutation.isPending || !bossTask}
                className="w-full px-6 py-3 bg-[#ffd700] text-black font-bold text-lg tracking-wider hover:bg-[#ffed4e] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {completeQuestMutation.isPending ? (
                  <Loader2 className="inline-block animate-spin mr-2" size={20} />
                ) : null}
                COMPLETE BOSS (+500 XP)
              </button>
            )}

            <button
              onClick={() => setIsEditing(true)}
              className="w-full text-sm text-gray-400 hover:text-[#ffd700] transition-colors"
            >
              Change Task
            </button>
          </div>
        )}

        {!isExpired && (
          <div className="text-center text-xs text-gray-600">
            Deadline: {deadline.toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
}
