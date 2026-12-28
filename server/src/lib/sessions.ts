import { createHash, randomBytes } from "node:crypto";
import { prisma } from "../db.js";

const SESSION_DAYS = 30;

const hashToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");

/**
 * Creates a session
 * @param userId
 * @returns token and expiresAt
 */
export const createSession = async (userId: number) => {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  await prisma.session.create({
    data: { tokenHash: hashToken(token), expiresAt, userId },
  });

  return { token, expiresAt };
};

const readToken = (cookies = "") =>
  cookies.match(/(?:^|; )session=([0-9a-f]+)/)?.[1];

/**
 * Finds a session user
 * @param cookies
 * @returns session user
 */
export const findSessionUser = async (cookies = "") => {
  const token = readToken(cookies);
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) return null;
  return session.user;
};

export const deleteSession = async (cookies?: string) => {
  const token = readToken(cookies);
  if (!token) return;
  await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
};
