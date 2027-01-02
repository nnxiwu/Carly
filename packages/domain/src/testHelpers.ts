import type { IntervalRule, MaintenanceItem } from "./types";

export function makeMaintenanceItem(
  interval: IntervalRule,
  dates: string[] = [],
): MaintenanceItem {
  return {
    id: "maintenanceItem-1",
    name: "Test maintenanceItem",
    interval,
    history: dates.map((date, i) => ({ id: `record-${i}`, date })),
  };
}

export const every12Months: IntervalRule = { type: "months", value: 12 };
export const every1Month: IntervalRule = { type: "months", value: 1 };
export const trackOnly: IntervalRule = { type: "none" };
