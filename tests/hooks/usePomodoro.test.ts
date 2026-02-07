import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { usePomodoro } from "@/hooks/usePomodoro";
import { TIMER_SETTINGS } from "@/lib/pomodoro";

describe("usePomodoro", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("initializes with work mode defaults", () => {
    const { result } = renderHook(() => usePomodoro());

    expect(result.current.mode).toBe("work");
    expect(result.current.timeLeft).toBe(TIMER_SETTINGS.work);
    expect(result.current.isRunning).toBe(false);
    expect(result.current.sessions).toBe(0);
    expect(result.current.progress).toBe(0);
  });

  describe("toggle", () => {
    it("starts the timer", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.toggle());
      expect(result.current.isRunning).toBe(true);
    });

    it("pauses the timer when running", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.toggle());
      expect(result.current.isRunning).toBe(true);

      act(() => result.current.toggle());
      expect(result.current.isRunning).toBe(false);
    });
  });

  describe("start / pause", () => {
    it("start sets isRunning to true", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.start());
      expect(result.current.isRunning).toBe(true);
    });

    it("pause sets isRunning to false", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.start());
      act(() => result.current.pause());
      expect(result.current.isRunning).toBe(false);
    });
  });

  describe("countdown", () => {
    it("decrements timeLeft every second when running", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.start());
      act(() => vi.advanceTimersByTime(3000));

      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.work - 3);
    });

    it("does not decrement when paused", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => vi.advanceTimersByTime(5000));

      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.work);
    });
  });

  describe("progress", () => {
    it("calculates progress as percentage of elapsed time", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.start());
      act(() => vi.advanceTimersByTime(TIMER_SETTINGS.work * 500)); // 50% of time

      const expectedProgress =
        ((TIMER_SETTINGS.work - result.current.timeLeft) / TIMER_SETTINGS.work) * 100;
      expect(result.current.progress).toBeCloseTo(expectedProgress, 1);
    });
  });

  describe("reset", () => {
    it("resets timeLeft to the current mode duration", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.start());
      act(() => vi.advanceTimersByTime(5000));
      act(() => result.current.reset());

      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.work);
      expect(result.current.isRunning).toBe(false);
    });

    it("stops the timer", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.start());
      act(() => result.current.reset());

      expect(result.current.isRunning).toBe(false);
    });
  });

  describe("setMode", () => {
    it("switches to short break mode", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.setMode("shortBreak"));

      expect(result.current.mode).toBe("shortBreak");
      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.shortBreak);
      expect(result.current.isRunning).toBe(false);
    });

    it("switches to long break mode", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.setMode("longBreak"));

      expect(result.current.mode).toBe("longBreak");
      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.longBreak);
    });

    it("stops the timer when switching modes", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.start());
      act(() => result.current.setMode("shortBreak"));

      expect(result.current.isRunning).toBe(false);
    });
  });

  describe("skip", () => {
    it("skips from work to shortBreak and increments sessions", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.skip());

      expect(result.current.mode).toBe("shortBreak");
      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.shortBreak);
      expect(result.current.sessions).toBe(1);
    });

    it("skips from shortBreak to work", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.setMode("shortBreak"));
      act(() => result.current.skip());

      expect(result.current.mode).toBe("work");
      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.work);
    });

    it("skips from 4th work session to longBreak", () => {
      const { result } = renderHook(() => usePomodoro());

      // Simulate 3 sessions done
      // We can manipulate internal state by skipping 3 times (work->break->work...)
      // actually purely via skip calls:
      // 1. work -> shortBreak (sessions=1)
      act(() => result.current.skip());
      // 2. shortBreak -> work
      act(() => result.current.skip());
      // 3. work -> shortBreak (sessions=2)
      act(() => result.current.skip());
      // 4. shortBreak -> work
      act(() => result.current.skip());
      // 5. work -> shortBreak (sessions=3)
      act(() => result.current.skip());
      // 6. shortBreak -> work
      act(() => result.current.skip());

      // Now at start of 4th work session
      expect(result.current.mode).toBe("work");
      expect(result.current.sessions).toBe(3);

      // Skip 4th work session
      act(() => result.current.skip());

      expect(result.current.mode).toBe("longBreak");
      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.longBreak);
      expect(result.current.sessions).toBe(4);
    });
  });

  describe("auto-transition on timer complete", () => {
    it("transitions from work to shortBreak and increments sessions", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.start());
      act(() => vi.advanceTimersByTime(TIMER_SETTINGS.work * 1000));

      expect(result.current.mode).toBe("shortBreak");
      expect(result.current.sessions).toBe(1);
      expect(result.current.isRunning).toBe(false);
      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.shortBreak);
    });

    it("transitions to longBreak after 4 work sessions", () => {
      const { result } = renderHook(() => usePomodoro());

      // Complete 3 work sessions + breaks
      for (let i = 0; i < 3; i++) {
        act(() => result.current.setMode("work"));
        act(() => result.current.start());
        act(() => vi.advanceTimersByTime(TIMER_SETTINGS.work * 1000));
        // Now in break mode, go back to work
      }

      // 4th work session
      act(() => result.current.setMode("work"));
      act(() => result.current.start());
      act(() => vi.advanceTimersByTime(TIMER_SETTINGS.work * 1000));

      expect(result.current.sessions).toBe(4);
      expect(result.current.mode).toBe("longBreak");
    });

    it("transitions from break to work", () => {
      const { result } = renderHook(() => usePomodoro());

      act(() => result.current.setMode("shortBreak"));
      act(() => result.current.start());
      act(() => vi.advanceTimersByTime(TIMER_SETTINGS.shortBreak * 1000));

      expect(result.current.mode).toBe("work");
      expect(result.current.timeLeft).toBe(TIMER_SETTINGS.work);
    });
  });
});
