import { WorldBalances } from '../backend';

interface RadarChartProps {
  worldBalances: WorldBalances;
}

export default function RadarChart({ worldBalances }: RadarChartProps) {
  const size = 300;
  const center = size / 2;
  const maxRadius = size / 2 - 40;

  const worlds = [
    { name: 'WEALTH', value: worldBalances.wealth, angle: -90 },
    { name: 'BODY', value: worldBalances.body, angle: -18 },
    { name: 'MIND', value: worldBalances.mind, angle: 54 },
    { name: 'IDENTITY', value: worldBalances.identity, angle: 126 },
    { name: 'VISIBILITY', value: worldBalances.visibility, angle: 198 },
  ];

  const maxValue = Math.max(...worlds.map((w) => w.value), 1000);

  const getPoint = (angle: number, radius: number) => {
    const rad = (angle * Math.PI) / 180;
    return {
      x: center + radius * Math.cos(rad),
      y: center + radius * Math.sin(rad),
    };
  };

  const backgroundPoints = worlds
    .map((w) => {
      const point = getPoint(w.angle, maxRadius);
      return `${point.x},${point.y}`;
    })
    .join(' ');

  const dataPoints = worlds
    .map((w) => {
      const normalizedValue = (w.value / maxValue) * maxRadius;
      const point = getPoint(w.angle, normalizedValue);
      return `${point.x},${point.y}`;
    })
    .join(' ');

  return (
    <div className="space-y-4">
      <div className="text-center text-sm text-gray-400 tracking-widest">
        WORLD BALANCE
      </div>
      <div className="flex justify-center">
        <svg width={size} height={size} className="overflow-visible">
          {/* Grid circles */}
          {[0.25, 0.5, 0.75, 1].map((scale) => (
            <circle
              key={scale}
              cx={center}
              cy={center}
              r={maxRadius * scale}
              fill="none"
              stroke="#1a1a1a"
              strokeWidth="1"
            />
          ))}

          {/* Axes */}
          {worlds.map((world) => {
            const point = getPoint(world.angle, maxRadius);
            return (
              <line
                key={world.name}
                x1={center}
                y1={center}
                x2={point.x}
                y2={point.y}
                stroke="#1a1a1a"
                strokeWidth="1"
              />
            );
          })}

          {/* Background pentagon */}
          <polygon
            points={backgroundPoints}
            fill="none"
            stroke="#2a2a2a"
            strokeWidth="2"
          />

          {/* Data polygon */}
          <polygon
            points={dataPoints}
            fill="#00ff4120"
            stroke="#00ff41"
            strokeWidth="2"
            style={{
              filter: 'drop-shadow(0 0 8px #00ff41)',
            }}
          />

          {/* Labels */}
          {worlds.map((world) => {
            const labelPoint = getPoint(world.angle, maxRadius + 30);
            return (
              <text
                key={world.name}
                x={labelPoint.x}
                y={labelPoint.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-bold tracking-wider fill-gray-400"
              >
                {world.name}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
