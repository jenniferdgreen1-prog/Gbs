import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { requireAuth, AuthedRequest } from "../middleware/auth";

const router = Router();
router.use(requireAuth);

const childSchema = z.object({
  name: z.string().min(1),
  notes: z.string().optional(),
});

router.get("/", async (req: AuthedRequest, res) => {
  const children = await prisma.child.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: "asc" },
  });
  res.json(children);
});

router.post("/", async (req: AuthedRequest, res) => {
  const parsed = childSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }
  const child = await prisma.child.create({
    data: { userId: req.userId!, name: parsed.data.name, notes: parsed.data.notes },
  });
  res.status(201).json(child);
});

router.patch("/:id", async (req: AuthedRequest, res) => {
  const existing = await prisma.child.findUnique({ where: { id: req.params.id } });
  if (!existing || existing.userId !== req.userId) {
    return res.status(404).json({ error: "Child not found" });
  }
  const parsed = childSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }
  const child = await prisma.child.update({ where: { id: req.params.id }, data: parsed.data });
  res.json(child);
});

router.delete("/:id", async (req: AuthedRequest, res) => {
  const existing = await prisma.child.findUnique({ where: { id: req.params.id } });
  if (!existing || existing.userId !== req.userId) {
    return res.status(404).json({ error: "Child not found" });
  }
  await prisma.child.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

export default router;
