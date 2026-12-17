/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { auth } from "../lib/firebase";
import {
  signInAnonymously,
  signOut,
  onAuthStateChanged,
  User
} from "firebase/auth";
import {
  User as UserIcon,
  LogIn,
  LogOut,
  CheckCircle,
  ShieldAlert,
  Key,
  ShieldCheck,
  Clock,
  X
} from "lucide-react";

export default function AuthControl() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showSessionModal, setShowSessionModal] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    setError(null);
    try {
      await signInAnonymously(auth);
    } catch (err: any) {
      console.error("Auth sign-in notice:", err);
      setError(err?.message || "Authentication attempt could not complete");
    }
  };

  const handleSignOut = async () => {
    setError(null);
    try {
      await signOut(auth);
      setShowSessionModal(false);
    } catch (err: any) {
      console.error("Sign-out error:", err);
      setError(err?.message || "Sign-out error");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-white/50 text-[10px] font-mono">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        Checking session...
      </div>
    );
  }

  return (
    <div className="relative font-mono text-white">
      {user ? (
        <div className="flex items-center gap-2">
          <div
            onClick={() => setShowSessionModal(!showSessionModal)}
            className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/40 border border-emerald-500/40 text-[10px] cursor-pointer transition-colors"
            title="Click to view session details"
          >
            <CheckCircle className="w-3 h-3 text-emerald-400" />
            <span className="text-emerald-300 font-bold">
              {user.isAnonymous ? "Guest Session" : user.email || "Active User"}
            </span>
            <span className="text-[8px] text-white/40">
              ({user.uid.slice(0, 6)}...)
            </span>
          </div>

          <button
            onClick={handleSignOut}
            className="p-1 hover:bg-red-500/20 rounded text-red-400 hover:text-white transition-colors cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-3 h-3" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button
            onClick={handleSignIn}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 hover:text-white text-[10px] font-bold transition-all cursor-pointer"
          >
            <LogIn className="w-3 h-3" />
            <span>Sign In</span>
          </button>
          {error && (
            <span className="text-[8px] text-amber-400 flex items-center gap-1">
              <ShieldAlert className="w-2.5 h-2.5" />
              {error}
            </span>
          )}
        </div>
      )}

      {/* Session Details Popover Modal */}
      {showSessionModal && user && (
        <div className="absolute right-0 top-9 w-72 p-3.5 rounded-xl bg-slate-900/95 border border-emerald-500/40 shadow-2xl backdrop-blur-xl z-50 text-[9px] space-y-2.5">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-bold text-white flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Authenticated Session
            </span>
            <button
              onClick={() => setShowSessionModal(false)}
              className="text-white/40 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-1.5 text-white/70">
            <div>
              <span className="text-white/40 block">User Identifier (UID):</span>
              <span className="font-mono text-cyan-300 break-all text-[8px]">{user.uid}</span>
            </div>
            <div>
              <span className="text-white/40 block">Session Provider:</span>
              <span className="text-white font-bold">{user.isAnonymous ? "Firebase Anonymous Auth" : "Credentialed"}</span>
            </div>
            <div>
              <span className="text-white/40 block">Created / Last Login:</span>
              <span className="text-emerald-300 font-mono text-[8px] flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" />
                {user.metadata?.creationTime || "Current session"}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <span className="text-emerald-400 font-bold flex items-center gap-1 text-[8px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Token Active
            </span>
            <button
              onClick={handleSignOut}
              className="px-2 py-1 rounded bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-[8px] font-bold cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
