import { Router } from "express";
import { prisma } from "../db";

const router = Router();

router.get("/", async (_req, res) => {
  const routines = await prisma.routine.findMany({
    orderBy: { order: "asc" },
    select: {
      id: true,
      slug: true,
      title: true,
      category: true,
      summary: true,
      whenToUse: true,
    },
  });
  res.json(routines);
});

router.get("/:slug", async (req, res) => {
  const routine = await prisma.routine.findUnique({
    where: { slug: req.params.slug },
    include: { steps: { orderBy: { order: "asc" } } },
  });
  if (!routine) {
    return res.status(404).json({ error: "Routine not found" });
  }
  res.json(routine);
});

export default router;
