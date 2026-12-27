import type { ErrorRequestHandler } from "express";
import { Prisma } from "../../generated/prisma/client";

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

// Express only treats a middleware as an error handler if it declares all 4 params.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  if (
    err instanceof Prisma.PrismaClientKnownRequestError &&
    err.code === "P2025"
  ) {
    res.status(404).json({ error: "Entry not found" });
    return;
  }
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
};
