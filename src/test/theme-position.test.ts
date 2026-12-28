import { describe, expect, it } from "vitest";
import { boundThemePosition } from "../components/theme-position";

describe("movable theme selector", () => {
  it("allows placement inside the screen", () => {
    expect(boundThemePosition(100, 200, 150, 56, 390, 844)).toEqual({ x: 100, y: 200 });
  });
  it("keeps the selector reachable at every screen edge", () => {
    expect(boundThemePosition(-50, -20, 150, 56, 390, 844)).toEqual({ x: 8, y: 8 });
    expect(boundThemePosition(1000, 1000, 150, 56, 390, 844)).toEqual({ x: 232, y: 780 });
  });
});
