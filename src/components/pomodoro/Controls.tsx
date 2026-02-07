import { TimerMode, MODE_COLORS } from "@/lib/pomodoro";
import { PlayIcon, PauseIcon, ResetIcon, SkipIcon } from "./icons";

interface ControlsProps {
  mode: TimerMode;
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export function Controls({ mode, isRunning, onToggle, onReset, onSkip }: ControlsProps) {
  const colors = MODE_COLORS[mode];

  return (
    <div className="flex justify-center gap-4">
      <button
        onClick={onReset}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-zinc-600 shadow-md transition-all hover:scale-105 hover:shadow-lg dark:bg-zinc-800 dark:text-zinc-300"
        aria-label="Reset"
      >
        <ResetIcon />
      </button>

      <button
        onClick={onToggle}
        className={`flex h-20 w-20 items-center justify-center rounded-full text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl ${colors.button}`}
        aria-label={isRunning ? "Pause" : "Start"}
      >
        {isRunning ? <PauseIcon /> : <PlayIcon />}
      </button>

      <button
        onClick={onSkip}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-zinc-600 shadow-md transition-all hover:scale-105 hover:shadow-lg dark:bg-zinc-800 dark:text-zinc-300"
        aria-label="Skip"
      >
        <SkipIcon />
      </button>
    </div>
  );
}
