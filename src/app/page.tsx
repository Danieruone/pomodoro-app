"use client";

import { usePomodoro } from "@/hooks/usePomodoro";
import { MODE_COLORS } from "@/lib/pomodoro";
import { Timer, ModeSelector, Controls, SessionCounter } from "@/components/pomodoro";

export default function Pomodoro() {
  const {
    mode,
    timeLeft,
    isRunning,
    sessions,
    progress,
    toggle,
    reset,
    setMode,
    skip,
  } = usePomodoro();

  const colors = MODE_COLORS[mode];

  return (
    <div
      className={`flex min-h-screen flex-col items-center justify-center p-8 transition-colors duration-500 ${colors.bg}`}
    >
      <div className="w-full max-w-md">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-zinc-800 dark:text-zinc-100">
            Pomodoro
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Stay focused, take breaks
          </p>
        </header>

        <ModeSelector currentMode={mode} onModeChange={setMode} />

        <Timer timeLeft={timeLeft} mode={mode} progress={progress} />

        <Controls
          mode={mode}
          isRunning={isRunning}
          onToggle={toggle}
          onReset={reset}
          onSkip={skip}
        />

        <SessionCounter sessions={sessions} mode={mode} />
      </div>
    </div>
  );
}
