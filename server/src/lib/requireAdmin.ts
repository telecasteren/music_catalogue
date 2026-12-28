import type { RequestHandler } from "express";
import { HttpError } from "./errors.js";
import { findSessionUser } from "./sessions.js";

export const requireAdmin: RequestHandler = async (req, _res, next) => {
  const user = await findSessionUser(req.headers.cookie);

  if (!user) {
    throw new HttpError(401, "User not found. Log in and try again.");
  }

  if (user.role !== "ADMIN") {
    throw new HttpError(403, "Unauthorized. Admin role is required.");
  }

  next();
};
