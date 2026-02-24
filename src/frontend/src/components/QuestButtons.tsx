import { useState } from 'react';
import { UserStatus, World } from '../backend';
import { useQuestActions } from '../hooks/useQuestActions';
import XpFeedback from './XpFeedback';
import { Loader2 } from 'lucide-react';

interface QuestButtonsProps {
  userStatus: UserStatus;
}

interface QuestButton {
  label: string;
  action: string;
  world: World;
  baseXp: number;
  color: string;
  disabled: boolean;
  disabledReason?: string;
}

export default function QuestButtons({ userStatus }: QuestButtonsProps) {
  const { completeQuestMutation } = useQuestActions();
  const [feedback, setFeedback] = useState<{
    xp: number;
    multiplier: number;
    worldWeight: number;
  } | null>(null);

  const worldWeights: Record<World, number> = {
    [World.wealth]: 1.5,
    [World.body]: 1.0,
    [World.mind]: 1.2,
    [World.identity]: 1.3,
    [World.visibility]: 1.1,
  };

  const buttons: QuestButton[] = [
    {
      label: 'MAIN QUEST DONE',
      action: 'main quest',
      world: World.wealth,
      baseXp: 150,
      color: '#ffd700',
      disabled: userStatus.mainQuestCompleted,
      disabledReason: 'Completed Today',
    },
    {
      label: 'DEEP WORK HOUR',
      action: 'deep work',
      world: World.mind,
      baseXp: 40,
      color: '#00d4ff',
      disabled: false,
    },
    {
      label: 'WORKOUT LOGGED',
      action: 'workout',
      world: World.body,
      baseXp: 50,
      color: '#00ff41',
      disabled: userStatus.workout,
      disabledReason: 'Completed Today',
    },
    {
      label: 'IMPULSE RESISTED',
      action: 'impulse',
      world: World.identity,
      baseXp: 30,
      color: '#00ff41',
      disabled: false,
    },
    {
      label: 'CONTENT SHIPPED',
      action: 'content',
      world: World.visibility,
      baseXp: 60,
      color: '#00d4ff',
      disabled: false,
    },
  ];

  const handleQuestClick = async (button: QuestButton) => {
    if (button.disabled) return;

    const worldWeight = worldWeights[button.world];
    const totalXp = button.baseXp * worldWeight * userStatus.multiplier;

    setFeedback({
      xp: button.baseXp,
      multiplier: userStatus.multiplier,
      worldWeight,
    });

    setTimeout(() => setFeedback(null), 2000);

    await completeQuestMutation.mutateAsync({
      action: button.action,
      world: button.world,
    });
  };

  return (
    <div className="space-y-4">
      <div className="text-center text-sm text-gray-400 tracking-widest mb-6">
        DAILY OPERATIONS
      </div>

      {feedback && (
        <XpFeedback
          xp={feedback.xp}
          multiplier={feedback.multiplier}
          worldWeight={feedback.worldWeight}
        />
      )}

      <div className="grid grid-cols-1 gap-3">
        {buttons.map((button) => (
          <button
            key={button.label}
            onClick={() => handleQuestClick(button)}
            disabled={button.disabled || completeQuestMutation.isPending}
            className="relative px-6 py-4 font-bold text-lg tracking-wider transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
            style={{
              backgroundColor: button.disabled ? '#1a1a1a' : '#0f0f0f',
              border: `2px solid ${button.color}`,
              color: button.color,
              boxShadow: button.disabled
                ? 'none'
                : `0 0 20px ${button.color}40`,
            }}
          >
            {completeQuestMutation.isPending ? (
              <Loader2 className="inline-block animate-spin mr-2" size={20} />
            ) : null}
            {button.label}
            {button.disabled && button.disabledReason && (
              <span className="block text-xs text-gray-600 mt-1">
                {button.disabledReason}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
