/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import React from "react";

interface GlassPanelProps {
  children?: React.ReactNode;
  className?: string;
  title?: string;
  delay?: number;
  [key: string]: any;
}

export default function GlassPanel({ children, className = "", title, delay = 0, ...props }: GlassPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`glass relative rounded-2xl overflow-hidden scanline ${className}`}
      {...props}
    >
      <div className="corner-accent corner-accent-tl" />
      <div className="corner-accent corner-accent-tr" />
      <div className="corner-accent corner-accent-br" />
      <div className="absolute inset-0 bg-gradient-to-br from-amethyst-500/5 to-transparent pointer-events-none" />
      {title && (
        <div className="px-5 py-3 border-b border-white/5 bg-white/2 flex justify-between items-center relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-[1px] h-3 bg-amethyst-500/50" />
            <h3 className="font-mono text-[9px] uppercase tracking-[0.3em] text-amethyst-300 font-bold">
              {title}
            </h3>
          </div>
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-amethyst-500/50 pulse-ring" />
            <div className="w-[8px] h-1 rounded-full bg-amethyst-500/10" />
          </div>
        </div>
      )}
      <div className="p-5 relative z-10">{children}</div>
    </motion.div>
  );
}
