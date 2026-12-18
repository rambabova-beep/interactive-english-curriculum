import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-500 border-2 border-amber-900 px-3.5 py-2 text-xs font-bold text-amber-950 shadow-[0_4px_0_0_#78350f]">
      <WifiOff className="w-4 h-4 text-amber-950 shrink-0 animate-pulse" />
      <span>Offline Mode — Cached lessons and materials are active.</span>
    </div>
  );
};
