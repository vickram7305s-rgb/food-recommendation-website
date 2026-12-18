import React from 'react';

export const LoadingSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="glass-card rounded-2xl p-4 space-y-4 border border-slate-800 animate-pulse"
        >
          <div className="h-44 bg-slate-800/60 rounded-xl w-full" />
          <div className="space-y-2">
            <div className="h-4 bg-slate-800/80 rounded w-1/3" />
            <div className="h-6 bg-slate-800 rounded w-3/4" />
            <div className="h-3 bg-slate-800/60 rounded w-full" />
            <div className="h-3 bg-slate-800/60 rounded w-5/6" />
          </div>
          <div className="h-10 bg-slate-800/80 rounded-xl w-full" />
        </div>
      ))}
    </div>
  );
};
