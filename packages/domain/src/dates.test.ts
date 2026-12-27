import { formatDisplayDate, parseDateString, toDateString } from "./dates";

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

describe("parseDateString", () => {
  it("returns midnight on that day in the device's time zone", () => {
    expect(parseDateString("2026-12-27")).toEqual(new Date(2026, 11, 27));
  });

  it("gives the same date back when turned into text again", () => {
    expect(toDateString(parseDateString("2026-12-27"))).toBe("2026-12-27");
  });
});

describe("formatDisplayDate", () => {
  it("writes the date the way the given locale does", () => {
    expect(formatDisplayDate("2027-03-12", "en-AU")).toBe("12 Mar 2027");
    expect(formatDisplayDate("2027-03-12", "en-US")).toBe("Mar 12, 2027");
  });

  it("keeps the same calendar day in the device's time zone", () => {
    expect(formatDisplayDate("2027-01-01", "en-AU")).toBe("1 Jan 2027");
  });
});
