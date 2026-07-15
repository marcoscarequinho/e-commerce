"use client";

import { useEffect, useState } from "react";

function getRemaining(target: string) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { hours, minutes, seconds };
}

export function CountdownTimer({ target, className }: { target: string; className?: string }) {
  const [time, setTime] = useState(() => getRemaining(target));

  useEffect(() => {
    const interval = setInterval(() => setTime(getRemaining(target)), 1000);
    return () => clearInterval(interval);
  }, [target]);

  return (
    <div className={className}>
      <div className="flex items-center gap-1.5 font-mono text-sm font-semibold">
        <TimeBox value={time.hours} />
        <span>:</span>
        <TimeBox value={time.minutes} />
        <span>:</span>
        <TimeBox value={time.seconds} />
      </div>
    </div>
  );
}

function TimeBox({ value }: { value: number }) {
  return (
    <span className="min-w-6 rounded-md bg-black/30 px-1.5 py-0.5 text-center">
      {String(value).padStart(2, "0")}
    </span>
  );
}
