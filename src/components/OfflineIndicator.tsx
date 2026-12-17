/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-12 left-4 z-[90] flex items-center gap-2 rounded-lg bg-amber-500/95 border border-amber-300/60 px-3.5 py-2 text-xs font-mono font-bold text-black shadow-xl backdrop-blur-md"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline-First Mode — Running from Local Cache &amp; IndexedDB</span>
    </div>
  );
};
