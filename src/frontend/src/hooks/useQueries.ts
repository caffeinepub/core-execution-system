import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { UserStatus, World } from '../backend';
import { toast } from 'sonner';

export function useUserStatus() {
  const { actor, isFetching } = useActor();

  return useQuery<UserStatus>({
    queryKey: ['userStatus'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getStatus();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000,
  });
}

export function useCompleteQuest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ action, world }: { action: string; world: World }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.completeQuest(action, world);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userStatus'] });
      toast.success('Quest completed!');
    },
    onError: (error) => {
      toast.error('Failed to complete quest');
      console.error('Quest error:', error);
    },
  });
}

export function useReduceXp() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (xp: number) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.reduceXp(xp);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userStatus'] });
      toast.error('XP penalty applied');
    },
    onError: (error) => {
      toast.error('Failed to apply penalty');
      console.error('Reduce XP error:', error);
    },
  });
}
