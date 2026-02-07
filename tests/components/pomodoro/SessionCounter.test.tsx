import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SessionCounter } from "@/components/pomodoro/SessionCounter";

describe("SessionCounter", () => {
  it("displays session count", () => {
    render(<SessionCounter sessions={3} mode="work" />);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("displays zero sessions initially", () => {
    render(<SessionCounter sessions={0} mode="work" />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  it("displays the label text", () => {
    render(<SessionCounter sessions={0} mode="work" />);
    expect(screen.getByText("Sessions completed:")).toBeInTheDocument();
  });

  it("updates when session count changes", () => {
    const { rerender } = render(
      <SessionCounter sessions={2} mode="work" />
    );
    expect(screen.getByText("2")).toBeInTheDocument();

    rerender(<SessionCounter sessions={5} mode="work" />);
    expect(screen.getByText("5")).toBeInTheDocument();
  });
});
