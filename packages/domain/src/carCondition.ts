import { subMonths } from "date-fns";
import { getDueDate, getLastDone, getMaintenanceItemStatus } from "./status";
import { type CarCondition, type MaintenanceItem } from "./types";
import { parseDateString } from "./dates";

const LONG_OVERDUE_MONTHS = 3;
const MIN_LONG_OVERDUE_COUNT = 3;

export function getCarCondition(
  maintenanceItems: MaintenanceItem[],
  today: string,
): CarCondition {
  if (
    maintenanceItems.every(
      (maintenanceItem) => getLastDone(maintenanceItem) === null,
    )
  ) {
    return "nothing-logged";
  }
  const longOverdueCutOff = subMonths(
    parseDateString(today),
    LONG_OVERDUE_MONTHS,
  );
  const longOverdueMaintenanceItems = maintenanceItems.filter(
    (maintenanceItem) => {
      const dueDate = getDueDate(maintenanceItem);
      if (dueDate) {
        return parseDateString(dueDate) < longOverdueCutOff;
      }
      return false;
    },
  );
  if (longOverdueMaintenanceItems.length >= MIN_LONG_OVERDUE_COUNT) {
    return "critical";
  }
  const statuses = maintenanceItems.map((maintenanceItem) =>
    getMaintenanceItemStatus(maintenanceItem, today),
  );
  if (statuses.includes("overdue")) {
    return "poor";
  }
  if (statuses.includes("due-soon")) {
    return "fair";
  }
  return "good";
}
