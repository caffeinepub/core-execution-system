import { Rank } from '../backend';

interface LevelDisplayProps {
  level: number;
  rank: Rank;
}

const rankColors: Record<Rank, string> = {
  [Rank.drifter]: '#6b7280',
  [Rank.executor]: '#00d4ff',
  [Rank.operator]: '#00ff41',
  [Rank.builder]: '#ffd700',
  [Rank.commander]: '#dc143c',
};

const rankNames: Record<Rank, string> = {
  [Rank.drifter]: 'DRIFTER',
  [Rank.executor]: 'EXECUTOR',
  [Rank.operator]: 'OPERATOR',
  [Rank.builder]: 'BUILDER',
  [Rank.commander]: 'COMMANDER',
};

export default function LevelDisplay({ level, rank }: LevelDisplayProps) {
  const rankColor = rankColors[rank];
  const rankName = rankNames[rank];

  return (
    <div className="text-center space-y-2">
      <div className="text-6xl md:text-8xl font-bold text-white tracking-wider">
        LVL {Math.floor(level)}
      </div>
      <div
        className="text-2xl md:text-3xl font-bold tracking-widest"
        style={{ color: rankColor }}
      >
        {rankName}
      </div>
    </div>
  );
}
