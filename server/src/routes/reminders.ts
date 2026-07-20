import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { requireAuth, AuthedRequest } from "../middleware/auth";

const router = Router();
router.use(requireAuth);

const reminderSchema = z.object({
  title: z.string().min(1),
  notes: z.string().optional(),
  routineId: z.string().optional(),
  childId: z.string().optional(),
  scheduleType: z.enum(["once", "daily", "weekly"]).default("once"),
  scheduledAt: z.string().datetime(),
  daysOfWeek: z.string().optional(),
});

router.get("/", async (req: AuthedRequest, res) => {
  const reminders = await prisma.reminder.findMany({
    where: { userId: req.userId, isActive: true },
    orderBy: { scheduledAt: "asc" },
    include: {
      routine: { select: { title: true, slug: true } },
      child: { select: { id: true, name: true } },
    },
  });
  res.json(reminders);
});

router.post("/", async (req: AuthedRequest, res) => {
  const parsed = reminderSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }
  const data = parsed.data;

  if (data.childId) {
    const child = await prisma.child.findUnique({ where: { id: data.childId } });
    if (!child || child.userId !== req.userId) {
      return res.status(404).json({ error: "Child not found" });
    }
  }

  const reminder = await prisma.reminder.create({
    data: {
      userId: req.userId!,
      title: data.title,
      notes: data.notes,
      routineId: data.routineId,
      childId: data.childId,
      scheduleType: data.scheduleType,
      scheduledAt: new Date(data.scheduledAt),
      daysOfWeek: data.daysOfWeek,
    },
    include: {
      routine: { select: { title: true, slug: true } },
      child: { select: { id: true, name: true } },
    },
  });
  res.status(201).json(reminder);
});

router.post("/:id/complete", async (req: AuthedRequest, res) => {
  const reminder = await prisma.reminder.findUnique({ where: { id: req.params.id } });
  if (!reminder || reminder.userId !== req.userId) {
    return res.status(404).json({ error: "Reminder not found" });
  }
  const updated = await prisma.reminder.update({
    where: { id: req.params.id },
    data: {
      lastCompletedAt: new Date(),
      isActive: reminder.scheduleType === "once" ? false : true,
    },
  });
  res.json(updated);
});

router.delete("/:id", async (req: AuthedRequest, res) => {
  const reminder = await prisma.reminder.findUnique({ where: { id: req.params.id } });
  if (!reminder || reminder.userId !== req.userId) {
    return res.status(404).json({ error: "Reminder not found" });
  }
  await prisma.reminder.update({ where: { id: req.params.id }, data: { isActive: false } });
  res.status(204).send();
});

export default router;
