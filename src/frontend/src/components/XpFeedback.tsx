import { useEffect, useState } from 'react';

interface XpFeedbackProps {
  xp: number;
  multiplier: number;
  worldWeight: number;
}

export default function XpFeedback({
  xp,
  multiplier,
  worldWeight,
}: XpFeedbackProps) {
  const [visible, setVisible] = useState(true);
  const totalXp = Math.floor(xp * multiplier * worldWeight);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 animate-float">
      <div
        className="text-5xl font-bold text-[#00ff41] animate-pulse"
        style={{
          textShadow: '0 0 20px #00ff41, 0 0 40px #00ff41',
        }}
      >
        +{totalXp} XP
      </div>
      <div className="text-center text-sm text-gray-400 mt-2">
        {xp} × {worldWeight.toFixed(1)}x × {multiplier.toFixed(1)}x
      </div>
    </div>
  );
}
