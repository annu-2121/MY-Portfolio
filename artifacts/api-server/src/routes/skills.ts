import { Router } from "express";
import { db, skillsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateSkillBody, DeleteSkillParams } from "@workspace/api-zod";

const router = Router();

router.get("/skills", async (req, res) => {
  const skills = await db.select().from(skillsTable).orderBy(skillsTable.category, skillsTable.name);
  res.json(skills);
});

router.get("/skills/summary", async (req, res) => {
  const skills = await db.select().from(skillsTable).orderBy(skillsTable.category, skillsTable.name);
  const grouped: Record<string, typeof skills> = {};
  for (const skill of skills) {
    if (!grouped[skill.category]) grouped[skill.category] = [];
    grouped[skill.category].push(skill);
  }
  const summary = Object.entries(grouped).map(([category, skills]) => ({
    category,
    skills,
  }));
  res.json(summary);
});

router.post("/skills", async (req, res) => {
  const parsed = CreateSkillBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [skill] = await db
    .insert(skillsTable)
    .values({
      name: parsed.data.name,
      category: parsed.data.category,
      proficiency: parsed.data.proficiency,
    })
    .returning();
  res.status(201).json(skill);
});

router.delete("/skills/:id", async (req, res) => {
  const parsed = DeleteSkillParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  await db.delete(skillsTable).where(eq(skillsTable.id, parsed.data.id));
  res.status(204).send();
});

export default router;
