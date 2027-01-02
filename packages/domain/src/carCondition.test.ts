import { getCarCondition } from "./carCondition";
import { every12Months, makeMaintenanceItem, trackOnly } from "./testHelpers";

const today = "2027-01-02";

const neverLogged = makeMaintenanceItem(every12Months);
const fuel = makeMaintenanceItem(trackOnly, ["2026-12-22"]);
const ok = makeMaintenanceItem(every12Months, ["2026-12-01"]);
const dueSoon = makeMaintenanceItem(every12Months, ["2026-01-10"]);
const oneDayOverdue = makeMaintenanceItem(every12Months, ["2026-01-01"]);
const threeMonthsOverdue = makeMaintenanceItem(every12Months, ["2025-10-02"]);
const overThreeMonthsOverdue = makeMaintenanceItem(every12Months, [
  "2025-10-01",
]);

describe("getCarCondition", () => {
  it("is nothing-logged when there are no maintenance items", () => {
    expect(getCarCondition([], today)).toBe("nothing-logged");
  });

  it("is nothing-logged when no maintenance item has ever been logged", () => {
    expect(getCarCondition([neverLogged, neverLogged], today)).toBe(
      "nothing-logged",
    );
  });

  it("is good when nothing is overdue or due soon", () => {
    expect(getCarCondition([ok, neverLogged], today)).toBe("good");
  });

  it("is good when only a track-only maintenance item has been logged", () => {
    expect(getCarCondition([fuel, neverLogged], today)).toBe("good");
  });

  it("is fair when something is due soon and nothing is overdue", () => {
    expect(getCarCondition([ok, dueSoon], today)).toBe("fair");
  });

  it("is poor when something is overdue, even if something due soon comes first", () => {
    expect(getCarCondition([dueSoon, oneDayOverdue], today)).toBe("poor");
  });

  it("is poor when 3 maintenance items are only a day overdue", () => {
    expect(
      getCarCondition([oneDayOverdue, oneDayOverdue, oneDayOverdue], today),
    ).toBe("poor");
  });

  it("is poor when only 2 maintenance items are more than 3 months overdue", () => {
    expect(
      getCarCondition(
        [overThreeMonthsOverdue, overThreeMonthsOverdue, oneDayOverdue],
        today,
      ),
    ).toBe("poor");
  });

  it("is poor when 3 maintenance items are exactly 3 months overdue", () => {
    expect(
      getCarCondition(
        [threeMonthsOverdue, threeMonthsOverdue, threeMonthsOverdue],
        today,
      ),
    ).toBe("poor");
  });

  it("is critical when 3 maintenance items are more than 3 months overdue", () => {
    expect(
      getCarCondition(
        [
          overThreeMonthsOverdue,
          overThreeMonthsOverdue,
          overThreeMonthsOverdue,
        ],
        today,
      ),
    ).toBe("critical");
  });
});
