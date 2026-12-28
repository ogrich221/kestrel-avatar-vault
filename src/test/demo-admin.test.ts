import { describe, expect, it } from "vitest";
import {
  createDemoUsers,
  filterDemoUsers,
  updateDemoUserFeature,
  updateDemoUserStatus,
} from "@/lib/demo-admin";

describe("Demo administrator controls", () => {
  it("filters fictional profiles by search text and status", () => {
    const users = createDemoUsers();

    expect(filterDemoUsers(users, "maya", "all").map((user) => user.id)).toEqual(["demo-maya"]);
    expect(filterDemoUsers(users, "", "suspended").map((user) => user.id)).toEqual(["demo-priya"]);
  });

  it("changes only the selected profile status", () => {
    const users = createDemoUsers();
    const updated = updateDemoUserStatus(users, "demo-sofia", "active");

    expect(updated.find((user) => user.id === "demo-sofia")?.status).toBe("active");
    expect(updated.find((user) => user.id === "demo-maya")?.status).toBe("active");
    expect(users.find((user) => user.id === "demo-sofia")?.status).toBe("pending");
  });

  it("updates one feature without changing the original profile", () => {
    const users = createDemoUsers();
    const updated = updateDemoUserFeature(users, "demo-julian", "treasury", true);

    expect(updated.find((user) => user.id === "demo-julian")?.features.treasury).toBe(true);
    expect(updated.find((user) => user.id === "demo-julian")?.features.cards).toBe(true);
    expect(users.find((user) => user.id === "demo-julian")?.features.treasury).toBe(false);
  });
});
