import { TimerMode, MODE_LABELS, MODE_COLORS, formatTime } from "@/lib/pomodoro";

interface TimerProps {
  timeLeft: number;
  mode: TimerMode;
  progress: number;
}

export function Timer({ timeLeft, mode, progress }: TimerProps) {
  const colors = MODE_COLORS[mode];
  const circumference = 2 * Math.PI * 45;

  return (
    <div className="relative mb-8">
      <div className="flex aspect-square items-center justify-center rounded-full bg-white p-4 shadow-xl dark:bg-zinc-900">
        {/* Progress Ring */}
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-zinc-100 dark:text-zinc-800"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress / 100)}
            className={`${colors.text} transition-all duration-1000`}
          />
        </svg>

        {/* Time Display */}
        <div className="z-10 text-center">
          <div className="text-6xl font-bold tabular-nums text-zinc-800 dark:text-zinc-100">
            {formatTime(timeLeft)}
          </div>
          <div className={`mt-2 text-sm font-medium ${colors.text}`}>
            {MODE_LABELS[mode]}
          </div>
        </div>
      </div>
    </div>
  );
}
