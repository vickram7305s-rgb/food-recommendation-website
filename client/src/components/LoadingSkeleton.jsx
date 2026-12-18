import React from 'react';

export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="glass-card rounded-3xl p-4 animate-pulse space-y-4">
          <div className="h-48 bg-zinc-200 dark:bg-zinc-800 rounded-2xl w-full" />
          <div className="space-y-2">
            <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3" />
            <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4" />
            <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-full" />
          </div>
          <div className="h-10 bg-zinc-200 dark:bg-zinc-800 rounded-xl w-full" />
        </div>
      ))}
    </div>
  );
}
