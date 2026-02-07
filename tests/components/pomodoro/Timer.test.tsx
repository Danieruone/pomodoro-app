import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Timer } from "@/components/pomodoro/Timer";

describe("Timer", () => {
  it("displays formatted time", () => {
    render(<Timer timeLeft={1500} mode="work" progress={0} />);
    expect(screen.getByText("25:00")).toBeInTheDocument();
  });

  it("displays the mode label", () => {
    render(<Timer timeLeft={1500} mode="work" progress={0} />);
    expect(screen.getByText("Focus")).toBeInTheDocument();
  });

  it("displays Short Break label for shortBreak mode", () => {
    render(<Timer timeLeft={300} mode="shortBreak" progress={0} />);
    expect(screen.getByText("Short Break")).toBeInTheDocument();
  });

  it("displays Long Break label for longBreak mode", () => {
    render(<Timer timeLeft={900} mode="longBreak" progress={0} />);
    expect(screen.getByText("Long Break")).toBeInTheDocument();
  });

  it("renders the progress ring SVG", () => {
    const { container } = render(
      <Timer timeLeft={750} mode="work" progress={50} />
    );
    const circles = container.querySelectorAll("circle");
    expect(circles).toHaveLength(2);
  });

  it("updates displayed time when timeLeft changes", () => {
    const { rerender } = render(
      <Timer timeLeft={1500} mode="work" progress={0} />
    );
    expect(screen.getByText("25:00")).toBeInTheDocument();

    rerender(<Timer timeLeft={1234} mode="work" progress={17.7} />);
    expect(screen.getByText("20:34")).toBeInTheDocument();
  });
});
