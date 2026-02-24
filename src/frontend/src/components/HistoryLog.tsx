import { useActionHistory } from '../hooks/useActionHistory';

export default function HistoryLog() {
  const { history } = useActionHistory();

  return (
    <div className="space-y-4">
      <div className="text-center text-sm text-gray-400 tracking-widest">
        OPERATION HISTORY
      </div>

      <div className="bg-[#0f0f0f] border border-gray-800 max-h-96 overflow-y-auto">
        {history.length === 0 ? (
          <div className="p-8 text-center text-gray-600">No operations logged</div>
        ) : (
          <div className="divide-y divide-gray-800">
            {history.map((entry, index) => (
              <div
                key={index}
                className="p-4 flex justify-between items-center hover:bg-[#1a1a1a] transition-colors"
              >
                <div className="flex-1">
                  <div className="text-white font-medium">{entry.action}</div>
                  <div className="text-xs text-gray-600">
                    {new Date(entry.timestamp).toLocaleString()}
                  </div>
                </div>
                <div
                  className={`font-bold text-lg ${
                    entry.xp >= 0 ? 'text-[#00ff41]' : 'text-[#dc143c]'
                  }`}
                >
                  {entry.xp >= 0 ? '+' : ''}
                  {Math.floor(entry.xp)} XP
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
