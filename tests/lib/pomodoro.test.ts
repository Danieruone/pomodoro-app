import { describe, it, expect } from "vitest";
import {
  formatTime,
  getNextMode,
  TIMER_SETTINGS,
  MODE_LABELS,
  MODE_COLORS,
} from "@/lib/pomodoro";

describe("formatTime", () => {
  it("formats 0 seconds as 00:00", () => {
    expect(formatTime(0)).toBe("00:00");
  });

  it("formats seconds less than a minute", () => {
    expect(formatTime(45)).toBe("00:45");
  });

  it("formats exact minutes", () => {
    expect(formatTime(300)).toBe("05:00");
  });

  it("formats minutes and seconds", () => {
    expect(formatTime(754)).toBe("12:34");
  });

  it("formats 25 minutes (work session)", () => {
    expect(formatTime(25 * 60)).toBe("25:00");
  });

  it("pads single-digit minutes", () => {
    expect(formatTime(65)).toBe("01:05");
  });

  it("pads single-digit seconds", () => {
    expect(formatTime(601)).toBe("10:01");
  });
});

describe("getNextMode", () => {
  it("returns shortBreak after work", () => {
    expect(getNextMode("work")).toBe("shortBreak");
  });

  it("returns longBreak after shortBreak", () => {
    expect(getNextMode("shortBreak")).toBe("longBreak");
  });

  it("returns work after longBreak", () => {
    expect(getNextMode("longBreak")).toBe("work");
  });
});

describe("TIMER_SETTINGS", () => {
  it("has work set to 25 minutes", () => {
    expect(TIMER_SETTINGS.work).toBe(25 * 60);
  });

  it("has shortBreak set to 5 minutes", () => {
    expect(TIMER_SETTINGS.shortBreak).toBe(5 * 60);
  });

  it("has longBreak set to 15 minutes", () => {
    expect(TIMER_SETTINGS.longBreak).toBe(15 * 60);
  });
});

describe("MODE_LABELS", () => {
  it("has correct labels for all modes", () => {
    expect(MODE_LABELS.work).toBe("Focus");
    expect(MODE_LABELS.shortBreak).toBe("Short Break");
    expect(MODE_LABELS.longBreak).toBe("Long Break");
  });
});

describe("MODE_COLORS", () => {
  it("has bg, button, and text for each mode", () => {
    for (const mode of ["work", "shortBreak", "longBreak"] as const) {
      expect(MODE_COLORS[mode]).toHaveProperty("bg");
      expect(MODE_COLORS[mode]).toHaveProperty("button");
      expect(MODE_COLORS[mode]).toHaveProperty("text");
    }
  });
});
