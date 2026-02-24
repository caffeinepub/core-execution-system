interface CircularProgressProps {
  currentXp: number;
  level: number;
  streakCount: number;
  mainQuestCompleted: boolean;
  multiplier: number;
}

export default function CircularProgress({
  currentXp,
  level,
  streakCount,
  mainQuestCompleted,
  multiplier,
}: CircularProgressProps) {
  const nextLevel = Math.floor(level) + 1;
  const xpForNextLevel = nextLevel * nextLevel * 100;
  const xpForCurrentLevel = Math.floor(level) * Math.floor(level) * 100;
  const xpNeeded = xpForNextLevel - xpForCurrentLevel;
  const xpProgress = currentXp - xpForCurrentLevel;
  const percentage = Math.min((xpProgress / xpNeeded) * 100, 100);

  const flameIcon = mainQuestCompleted
    ? '/assets/generated/flame-orange.dim_128x128.png'
    : '/assets/generated/flame-grey.dim_128x128.png';

  const size = 280;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background Circle */}
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#1a1a1a"
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#00ff41"
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
            style={{
              filter: 'drop-shadow(0 0 8px #00ff41)',
            }}
          />
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <img
            src={flameIcon}
            alt="Streak Flame"
            className="w-20 h-20 mb-2 transition-all duration-300"
            style={{
              filter: mainQuestCompleted
                ? 'drop-shadow(0 0 12px #ff8c00)'
                : 'none',
            }}
          />
          <div className="text-3xl font-bold text-white">{streakCount}</div>
          <div className="text-sm text-gray-400 tracking-wide">DAY STREAK</div>
          <div className="text-xs text-[#00ff41] mt-1">×{multiplier.toFixed(1)}</div>
        </div>
      </div>

      {/* XP Progress Text */}
      <div className="text-center">
        <div className="text-sm text-gray-400">
          {Math.floor(xpProgress)} / {xpNeeded} XP
        </div>
        <div className="text-xs text-gray-600">to Level {nextLevel}</div>
      </div>
    </div>
  );
}
