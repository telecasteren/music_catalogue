import { Router } from "express";
import { prisma } from "../db.js";
import { HttpError } from "../lib/errors.js";
import { parseEntry, parseId, sameEntry } from "../lib/entries.js";
import { requireAdmin } from "../lib/requireAdmin.js";

const router = Router();

router.get("/", async (_req, res) => {
  const wishlist = await prisma.wishList.findMany({
    orderBy: { artist: "asc" },
  });
  res.json(wishlist);
});

router.post("/", requireAdmin, async (req, res) => {
  const entry = parseEntry(req.body);

  if (await prisma.wishList.findFirst({ where: sameEntry(entry) })) {
    throw new HttpError(409, "Album already exists in wishlist");
  }

  const item = await prisma.wishList.create({ data: entry });
  res.status(201).json(item);
});

router.delete<{ id: string }>("/:id", requireAdmin, async (req, res) => {
  await prisma.wishList.delete({ where: { id: parseId(req.params.id) } });
  res.json({ message: "Album deleted from wishlist" });
});

export default router;
