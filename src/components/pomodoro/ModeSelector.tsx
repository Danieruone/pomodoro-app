import { TimerMode, TIMER_SETTINGS, MODE_LABELS, MODE_COLORS } from "@/lib/pomodoro";

interface ModeSelectorProps {
  currentMode: TimerMode;
  onModeChange: (mode: TimerMode) => void;
}

export function ModeSelector({ currentMode, onModeChange }: ModeSelectorProps) {
  const colors = MODE_COLORS[currentMode];
  const modes = Object.keys(TIMER_SETTINGS) as TimerMode[];

  return (
    <div className="mb-8 flex justify-center gap-2">
      {modes.map((mode) => (
        <button
          key={mode}
          onClick={() => onModeChange(mode)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
            currentMode === mode
              ? `${colors.button} text-white shadow-lg`
              : "bg-white/50 text-zinc-600 hover:bg-white dark:bg-zinc-800/50 dark:text-zinc-300 dark:hover:bg-zinc-800"
          }`}
        >
          {MODE_LABELS[mode]}
        </button>
      ))}
    </div>
  );
}
