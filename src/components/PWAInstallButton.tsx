/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        onClick={install}
        className={`flex items-center gap-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
          compact ? 'px-2.5 py-1 text-[9px]' : 'px-3.5 py-2 text-xs'
        }`}
        title="Install Offline-First Standalone App"
      >
        <Download className={compact ? 'w-3 h-3' : 'w-4 h-4'} />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          onClick={() => setShowIOSGuide(true)}
          className={`flex items-center gap-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-mono font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
            compact ? 'px-2.5 py-1 text-[9px]' : 'px-3.5 py-2 text-xs'
          }`}
        >
          <Smartphone className={compact ? 'w-3 h-3' : 'w-4 h-4'} />
          <span>Install on iOS</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-2xl bg-slate-950 border border-white/15 p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white">
                  Install on iPhone / iPad
                </h3>
                <button
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
                  aria-label="Close installation guide"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                1. Tap the <strong className="text-white">Share</strong> button in the Safari toolbar.
                <br />
                2. Scroll down and tap <strong className="text-white">Add to Home Screen</strong>.
                <br />
                3. Launch from your home screen for offline-first standalone mode.
              </p>
              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 py-2 text-xs font-mono font-bold uppercase tracking-wider text-cyan-200 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
