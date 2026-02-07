import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ModeSelector } from "@/components/pomodoro/ModeSelector";

describe("ModeSelector", () => {
  it("renders all three mode buttons", () => {
    render(<ModeSelector currentMode="work" onModeChange={() => {}} />);

    expect(screen.getByText("Focus")).toBeInTheDocument();
    expect(screen.getByText("Short Break")).toBeInTheDocument();
    expect(screen.getByText("Long Break")).toBeInTheDocument();
  });

  it("calls onModeChange when a mode button is clicked", async () => {
    const onModeChange = vi.fn();
    render(<ModeSelector currentMode="work" onModeChange={onModeChange} />);

    await userEvent.click(screen.getByText("Short Break"));
    expect(onModeChange).toHaveBeenCalledWith("shortBreak");
  });

  it("calls onModeChange with longBreak when Long Break is clicked", async () => {
    const onModeChange = vi.fn();
    render(<ModeSelector currentMode="work" onModeChange={onModeChange} />);

    await userEvent.click(screen.getByText("Long Break"));
    expect(onModeChange).toHaveBeenCalledWith("longBreak");
  });

  it("applies active styling to the current mode button", () => {
    const { container } = render(
      <ModeSelector currentMode="work" onModeChange={() => {}} />
    );

    const buttons = container.querySelectorAll("button");
    // The active button should have the colored button class (text-white)
    expect(buttons[0].className).toContain("text-white");
    // Inactive buttons should not
    expect(buttons[1].className).not.toContain("text-white");
    expect(buttons[2].className).not.toContain("text-white");
  });
});
