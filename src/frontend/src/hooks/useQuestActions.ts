import { useCompleteQuest, useReduceXp } from './useQueries';
import { useActionHistory } from './useActionHistory';
import { World } from '../backend';

export function useQuestActions() {
  const completeQuestMutation = useCompleteQuest();
  const reduceXpMutation = useReduceXp();
  const { addAction } = useActionHistory();

  const completeQuest = async (action: string, world: World) => {
    await completeQuestMutation.mutateAsync({ action, world });
    // Log to history (XP calculation would need to be done here or passed)
    addAction(action, 0); // Placeholder, actual XP would be calculated
  };

  const reduceXp = async (xp: number) => {
    await reduceXpMutation.mutateAsync(xp);
    addAction('Impulse Scroll', -xp);
  };

  return {
    completeQuestMutation,
    reduceXpMutation,
    completeQuest,
    reduceXp,
  };
}
