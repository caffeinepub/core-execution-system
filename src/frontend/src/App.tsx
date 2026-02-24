import { useEffect } from 'react';
import { useActor } from './hooks/useActor';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import Dashboard from './components/Dashboard';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

export default function App() {
  const { actor } = useActor();
  const { identity, login, loginStatus } = useInternetIdentity();

  useEffect(() => {
    if (actor && identity && loginStatus === 'success') {
      // Register user on first load if authenticated
      actor.registerUser().catch((error) => {
        // User might already be registered, which is fine
        if (!error.message?.includes('already registered')) {
          console.error('Registration error:', error);
        }
      });
    }
  }, [actor, identity, loginStatus]);

  if (!identity) {
    return (
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
          <div className="text-center space-y-6">
            <h1 className="text-4xl font-bold text-[#00ff41] tracking-wider">
              CORE EXECUTION SYSTEM
            </h1>
            <p className="text-gray-400 text-lg">Initialize Authentication Protocol</p>
            <button
              onClick={login}
              disabled={loginStatus === 'logging-in'}
              className="px-8 py-4 bg-[#00ff41] text-black font-bold text-lg tracking-wide hover:bg-[#00cc33] transition-colors disabled:opacity-50"
            >
              {loginStatus === 'logging-in' ? 'CONNECTING...' : 'AUTHENTICATE'}
            </button>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <div className="min-h-screen bg-[#0a0a0a]">
        <Dashboard />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
