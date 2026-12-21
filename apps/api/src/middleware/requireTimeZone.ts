import type { NextFunction, Request, Response } from "express";
import { AppError } from "./errorHandler";
import { toDateString } from "@carly/domain";

export function requireTimeZone(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const timeZone = req.get("Time-Zone");

  if (!timeZone) {
    throw new AppError(
      400,
      "time_zone_required",
      "The Time-Zone header is required",
    );
  }

  try {
    res.locals.today = toDateString(new Date(), timeZone);
  } catch {
    throw new AppError(
      400,
      "invalid_time_zone",
      "The Time-Zone header isn't a valid time zone",
    );
  }
  next();
}
