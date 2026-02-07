export type TimerMode = "work" | "shortBreak" | "longBreak";

export const TIMER_SETTINGS: Record<TimerMode, number> = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export const MODE_LABELS: Record<TimerMode, string> = {
  work: "Focus",
  shortBreak: "Short Break",
  longBreak: "Long Break",
};

export const MODE_COLORS: Record<
  TimerMode,
  {
    bg: string;
    button: string;
    text: string;
  }
> = {
  work: {
    bg: "bg-rose-50 dark:bg-rose-950/30",
    button: "bg-rose-500 hover:bg-rose-600",
    text: "text-rose-600 dark:text-rose-400",
  },
  shortBreak: {
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    button: "bg-emerald-500 hover:bg-emerald-600",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  longBreak: {
    bg: "bg-sky-50 dark:bg-sky-950/30",
    button: "bg-sky-500 hover:bg-sky-600",
    text: "text-sky-600 dark:text-sky-400",
  },
};

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function getNextMode(currentMode: TimerMode): TimerMode {
  if (currentMode === "work") return "shortBreak";
  if (currentMode === "shortBreak") return "longBreak";
  return "work";
}
