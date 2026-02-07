"use client";

import { useState, useEffect, useRef } from "react";
import { TimerMode, TIMER_SETTINGS } from "@/lib/pomodoro";

export interface PomodoroState {
  mode: TimerMode;
  timeLeft: number;
  isRunning: boolean;
  sessions: number;
  progress: number;
}

export interface PomodoroActions {
  start: () => void;
  pause: () => void;
  toggle: () => void;
  reset: () => void;
  setMode: (mode: TimerMode) => void;
  skip: () => void;
}

export function usePomodoro(): PomodoroState & PomodoroActions {
  const [mode, setModeState] = useState<TimerMode>("work");
  const [timeLeft, setTimeLeft] = useState(TIMER_SETTINGS.work);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  // Use refs to access current values in the interval callback
  const modeRef = useRef(mode);
  const sessionsRef = useRef(sessions);

  useEffect(() => {
    modeRef.current = mode;
    sessionsRef.current = sessions;
  }, [mode, sessions]);

  const progress = ((TIMER_SETTINGS[mode] - timeLeft) / TIMER_SETTINGS[mode]) * 100;

  // Timer countdown effect
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Timer complete - handle transition
          setIsRunning(false);
          const currentMode = modeRef.current;
          const currentSessions = sessionsRef.current;

          if (currentMode === "work") {
            const newSessions = currentSessions + 1;
            setSessions(newSessions);
            const nextMode = newSessions % 4 === 0 ? "longBreak" : "shortBreak";
            setModeState(nextMode);
            return TIMER_SETTINGS[nextMode];
          } else {
            setModeState("work");
            return TIMER_SETTINGS.work;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  function setMode(newMode: TimerMode) {
    setModeState(newMode);
    setTimeLeft(TIMER_SETTINGS[newMode]);
    setIsRunning(false);
  }

  function start() {
    setIsRunning(true);
  }

  function pause() {
    setIsRunning(false);
  }

  function toggle() {
    setIsRunning((prev) => !prev);
  }

  function reset() {
    setTimeLeft(TIMER_SETTINGS[mode]);
    setIsRunning(false);
  }

  function skip() {
    if (mode === "work") {
      const newSessions = sessions + 1;
      setSessions(newSessions);
      const nextMode = newSessions % 4 === 0 ? "longBreak" : "shortBreak";
      setMode(nextMode);
    } else {
      setMode("work");
    }
  }

  return {
    mode,
    timeLeft,
    isRunning,
    sessions,
    progress,
    start,
    pause,
    toggle,
    reset,
    setMode,
    skip,
  };
}
