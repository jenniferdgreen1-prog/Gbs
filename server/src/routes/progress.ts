import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { requireAuth, AuthedRequest } from "../middleware/auth";

const router = Router();
router.use(requireAuth);

const logSchema = z.object({
  childId: z.string().min(1),
  behavior: z.string().min(1),
  antecedent: z.string().optional(),
  consequence: z.string().optional(),
  rating: z.number().int().min(1).max(5).optional(),
  notes: z.string().optional(),
  routineId: z.string().optional(),
  loggedAt: z.string().datetime().optional(),
});

router.get("/", async (req: AuthedRequest, res) => {
  const childId = typeof req.query.childId === "string" ? req.query.childId : undefined;
  const logs = await prisma.progressLog.findMany({
    where: { userId: req.userId, ...(childId ? { childId } : {}) },
    orderBy: { loggedAt: "desc" },
    include: {
      routine: { select: { title: true, slug: true } },
      child: { select: { id: true, name: true } },
    },
  });
  res.json(logs);
});

router.post("/", async (req: AuthedRequest, res) => {
  const parsed = logSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }
  const data = parsed.data;

  const child = await prisma.child.findUnique({ where: { id: data.childId } });
  if (!child || child.userId !== req.userId) {
    return res.status(404).json({ error: "Child not found" });
  }

  const log = await prisma.progressLog.create({
    data: {
      userId: req.userId!,
      childId: data.childId,
      behavior: data.behavior,
      antecedent: data.antecedent,
      consequence: data.consequence,
      rating: data.rating,
      notes: data.notes,
      routineId: data.routineId,
      ...(data.loggedAt ? { loggedAt: new Date(data.loggedAt) } : {}),
    },
    include: {
      routine: { select: { title: true, slug: true } },
      child: { select: { id: true, name: true } },
    },
  });
  res.status(201).json(log);
});

router.delete("/:id", async (req: AuthedRequest, res) => {
  const log = await prisma.progressLog.findUnique({ where: { id: req.params.id } });
  if (!log || log.userId !== req.userId) {
    return res.status(404).json({ error: "Log not found" });
  }
  await prisma.progressLog.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

export default router;
