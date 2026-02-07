import { TimerMode, MODE_COLORS } from "@/lib/pomodoro";

interface SessionCounterProps {
  sessions: number;
  mode: TimerMode;
}

export function SessionCounter({ sessions, mode }: SessionCounterProps) {
  const colors = MODE_COLORS[mode];

  return (
    <div className="mt-8 text-center">
      <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-sm dark:bg-zinc-800/70">
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          Sessions completed:
        </span>
        <span className={`font-bold ${colors.text}`}>{sessions}</span>
      </div>
    </div>
  );
}
