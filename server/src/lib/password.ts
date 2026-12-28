import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const deriveTheKey = (password: string, salt: string) =>
  new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, { N: 16384, r: 8, p: 5 }, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });

export const hashPassword = async (password: string) => {
  const salt = randomBytes(16).toString("hex");
  const key = await deriveTheKey(password, salt);
  return `${salt}:${key.toString("hex")}`;
};

export const verifyPassword = async (password: string, stored: string) => {
  const [salt, savedHex] = stored.split(":");
  if (!salt || !savedHex) return false;

  const savedKey = Buffer.from(savedHex, "hex");
  const newKey = await deriveTheKey(password, salt);

  return savedKey.length === newKey.length && timingSafeEqual(savedKey, newKey);
};
