import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Controls } from "@/components/pomodoro/Controls";

describe("Controls", () => {
  const defaultProps = {
    mode: "work" as const,
    isRunning: false,
    onToggle: vi.fn(),
    onReset: vi.fn(),
    onSkip: vi.fn(),
  };

  it("renders Reset, Start, and Skip buttons", () => {
    render(<Controls {...defaultProps} />);

    expect(screen.getByLabelText("Reset")).toBeInTheDocument();
    expect(screen.getByLabelText("Start")).toBeInTheDocument();
    expect(screen.getByLabelText("Skip")).toBeInTheDocument();
  });

  it("shows Pause button when running", () => {
    render(<Controls {...defaultProps} isRunning={true} />);

    expect(screen.getByLabelText("Pause")).toBeInTheDocument();
    expect(screen.queryByLabelText("Start")).not.toBeInTheDocument();
  });

  it("calls onToggle when play/pause is clicked", async () => {
    const onToggle = vi.fn();
    render(<Controls {...defaultProps} onToggle={onToggle} />);

    await userEvent.click(screen.getByLabelText("Start"));
    expect(onToggle).toHaveBeenCalledOnce();
  });

  it("calls onReset when reset is clicked", async () => {
    const onReset = vi.fn();
    render(<Controls {...defaultProps} onReset={onReset} />);

    await userEvent.click(screen.getByLabelText("Reset"));
    expect(onReset).toHaveBeenCalledOnce();
  });

  it("calls onSkip when skip is clicked", async () => {
    const onSkip = vi.fn();
    render(<Controls {...defaultProps} onSkip={onSkip} />);

    await userEvent.click(screen.getByLabelText("Skip"));
    expect(onSkip).toHaveBeenCalledOnce();
  });
});
