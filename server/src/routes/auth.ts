import { Router } from "express";
import { prisma } from "../db.js";
import { rateLimit } from "express-rate-limit";
import { HttpError } from "../lib/errors.js";
import { verifyPassword } from "../lib/password.js";
import {
  createSession,
  findSessionUser,
  deleteSession,
} from "../lib/sessions.js";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 900k ms
  limit: 5,
  skipSuccessfulRequests: true,
  keyGenerator: () => "login",
  message: {
    error: "Too many failed login attempts. Try again in 15 minutes.",
  },
});

router.post("/login", loginLimiter, async (req, res) => {
  const { username, password } = req.body ?? {};

  if (typeof username !== "string" || typeof password !== "string") {
    throw new HttpError(400, "Username and password are required.");
  }

  const user = await prisma.user.findUnique({ where: { username } });

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    throw new HttpError(401, "Wrong username or password.");
  }

  const { token, expiresAt } = await createSession(user.id);
  res.cookie("session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
  });
  res.json({ username: user.username, role: user.role });
});

router.get("/me", async (req, res) => {
  const user = await findSessionUser(req.headers.cookie);
  if (!user) return res.json(null);

  res.json({ username: user.username, role: user.role });
});

router.post("/logout", async (req, res) => {
  await deleteSession(req.headers.cookie);
  res.clearCookie("session");
  res.json({ message: "Logged out" });
});

export default router;
