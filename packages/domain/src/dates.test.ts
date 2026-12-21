import { toDateString } from "./dates";

describe("toDateString", () => {
  // 22:00 UTC on 20 Dec is 9am on 21 Dec in Melbourne (UTC+11 in summer).
  const now = new Date("2026-12-20T22:00:00Z");

  it("uses the given time zone when one is passed", () => {
    expect(toDateString(now, "Australia/Melbourne")).toBe("2026-12-21");
    expect(toDateString(now, "UTC")).toBe("2026-12-20");
  });

  it("uses the device's local time when no time zone is passed", () => {
    // Built from local date parts, so it's midday on 21 Dec wherever the tests run.
    const localMidday = new Date(2026, 11, 21, 12, 0);
    expect(toDateString(localMidday)).toBe("2026-12-21");
  });

  it("throws for an unknown time zone", () => {
    expect(() => toDateString(now, "Mars/Base")).toThrow();
  });
});
