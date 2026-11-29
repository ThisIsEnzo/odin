import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { JourneyProgress } from "../JourneyProgress";

describe("JourneyProgress", () => {
  const labels: [string, string] = ["Your visit", "Review your request"];

  it("marks the visit stage as current before review", () => {
    render(<JourneyProgress ariaLabel="Booking progress" currentStep={0} labels={labels} />);
    const nav = screen.getByRole("navigation", { name: "Booking progress" });
    expect(nav).toBeTruthy();
    expect(screen.getByText("Your visit").closest("li")?.getAttribute("aria-current")).toBe("step");
    expect(screen.getByText("Review your request").closest("li")?.getAttribute("aria-current")).toBeNull();
  });

  it("marks the review stage current and the visit stage complete", () => {
    render(<JourneyProgress ariaLabel="Booking progress" currentStep={1} labels={labels} />);
    expect(screen.getByText("Your visit").closest("li")?.getAttribute("data-state")).toBe("complete");
    expect(screen.getByText("Review your request").closest("li")?.getAttribute("aria-current")).toBe("step");
  });
});
