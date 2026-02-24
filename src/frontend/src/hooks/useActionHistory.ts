import { useState, useEffect } from 'react';

interface ActionEntry {
  action: string;
  xp: number;
  timestamp: number;
}

const HISTORY_KEY = 'actionHistory';

export function useActionHistory() {
  const [history, setHistory] = useState<ActionEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(HISTORY_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse history:', e);
      }
    }
  }, []);

  const addAction = (action: string, xp: number) => {
    const entry: ActionEntry = {
      action,
      xp,
      timestamp: Date.now(),
    };

    const newHistory = [entry, ...history].slice(0, 100); // Keep last 100 entries
    setHistory(newHistory);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
  };

  return {
    history,
    addAction,
  };
}
