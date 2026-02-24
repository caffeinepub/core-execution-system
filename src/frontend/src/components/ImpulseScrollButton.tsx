import { useState } from 'react';
import { useQuestActions } from '../hooks/useQuestActions';
import { AlertTriangle, Loader2 } from 'lucide-react';

interface ImpulseScrollButtonProps {
  deepWorkTierUnlocked: boolean;
}

export default function ImpulseScrollButton({
  deepWorkTierUnlocked,
}: ImpulseScrollButtonProps) {
  const { reduceXpMutation } = useQuestActions();
  const [showWarning, setShowWarning] = useState(false);

  const penalty = deepWorkTierUnlocked ? 45 : 50;

  const handleClick = async () => {
    if (!showWarning) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 3000);
      return;
    }

    await reduceXpMutation.mutateAsync(penalty);
    setShowWarning(false);
  };

  return (
    <div className="space-y-2">
      <div className="text-center text-sm text-gray-400 tracking-widest">
        RELAPSE PROTOCOL
      </div>
      <button
        onClick={handleClick}
        disabled={reduceXpMutation.isPending}
        className="w-full px-6 py-4 bg-[#0f0f0f] border-2 border-[#dc143c] text-[#dc143c] font-bold text-lg tracking-wider transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
        style={{
          boxShadow: '0 0 20px #dc143c40',
        }}
      >
        {reduceXpMutation.isPending ? (
          <Loader2 className="inline-block animate-spin mr-2" size={20} />
        ) : (
          <AlertTriangle className="inline-block mr-2" size={20} />
        )}
        IMPULSE SCROLL
        <span className="block text-xs text-gray-600 mt-1">
          {showWarning ? 'Click again to confirm' : `-${penalty} XP`}
        </span>
      </button>
    </div>
  );
}
