import { describe, expect, it } from "vitest";
import { MAX_SALARY, MIN_SALARY, normalizeSalary, passwordsMatch } from "@/lib/signup-validation";

describe("Demo sign-up validation", () => {
  it("requires both password entries to match", () => {
    expect(passwordsMatch("DemoPass1!", "DemoPass1!")).toBe(true);
    expect(passwordsMatch("DemoPass1!", "Different1!")).toBe(false);
    expect(passwordsMatch("", "")).toBe(false);
  });

  it("keeps salary values inside the requested range", () => {
    expect(normalizeSalary(100000)).toBe(MIN_SALARY);
    expect(normalizeSalary(500000)).toBe(500000);
    expect(normalizeSalary(1200000)).toBe(MAX_SALARY);
  });
});
