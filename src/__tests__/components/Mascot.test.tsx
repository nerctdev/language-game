import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Mascot } from "../../components/Mascot/Mascot";

describe("Mascot", () => {
  it("renders with neutral mood by default", () => {
    render(<Mascot />);
    const mascot = screen.getByRole("img");
    expect(mascot.className).toContain("mascot--medium");
  });

  it("has accessible aria-label based on mood", () => {
    render(<Mascot mood="happy" />);
    expect(screen.getByRole("img")).toHaveAttribute(
      "aria-label",
      "Mascot is feeling happy",
    );
  });

  it("applies correct size class", () => {
    render(<Mascot size="small" />);
    expect(screen.getByRole("img").className).toContain("mascot--small");
  });

  it("applies mood animation class", () => {
    render(<Mascot mood="celebrate" />);
    expect(screen.getByRole("img").className).toContain("mascot--celebrate");
  });

  it("renders SVG", () => {
    render(<Mascot />);
    const svg = document.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });
});
