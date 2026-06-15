import React from 'react';

export default function StatusBadge() {
  return (
    <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs px-3.5 py-1.5 rounded-full font-medium tracking-wide">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
      </span>
      <span>Open to Remote SWE Roles</span>
    </div>
  );
}
