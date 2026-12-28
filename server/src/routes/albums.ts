import { Router } from "express";
import { prisma } from "../db.js";
import { HttpError } from "../lib/errors.js";
import { parseEntry, parseId, sameEntry } from "../lib/entries.js";

const router = Router();

router.get("/", async (_req, res) => {
  const albums = await prisma.album.findMany({
    orderBy: { releaseYear: "desc" },
  });
  res.json(albums);
});

router.post("/", async (req, res) => {
  const entry = parseEntry(req.body);
  const { genre, releaseYear } = req.body;
  if (typeof genre !== "string" || !Number.isInteger(releaseYear)) {
    throw new HttpError(400, "Genre and release year are required");
  }

  if (await prisma.album.findFirst({ where: sameEntry(entry) })) {
    throw new HttpError(409, "Album already exists");
  }

  const album = await prisma.album.create({
    data: { ...entry, genre, releaseYear },
  });
  res.status(201).json(album);
});

router.delete("/:id", async (req, res) => {
  await prisma.album.delete({ where: { id: parseId(req.params.id) } });
  res.json({ message: "Album deleted" });
});

export default router;
