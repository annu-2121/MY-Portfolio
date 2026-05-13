import { Router } from "express";
import { db, projectsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateProjectBody,
  UpdateProjectBody,
  UpdateProjectParams,
  DeleteProjectParams,
  GetProjectParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/projects", async (req, res) => {
  const projects = await db
    .select()
    .from(projectsTable)
    .orderBy(projectsTable.createdAt);
  res.json(
    projects.map((p) => ({
      ...p,
      createdAt: p.createdAt.toISOString(),
    }))
  );
});

router.get("/projects/featured", async (req, res) => {
  const projects = await db
    .select()
    .from(projectsTable)
    .where(eq(projectsTable.featured, true))
    .orderBy(projectsTable.createdAt);
  res.json(
    projects.map((p) => ({
      ...p,
      createdAt: p.createdAt.toISOString(),
    }))
  );
});

router.get("/projects/:id", async (req, res) => {
  const parsed = GetProjectParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const [project] = await db
    .select()
    .from(projectsTable)
    .where(eq(projectsTable.id, parsed.data.id));
  if (!project) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...project, createdAt: project.createdAt.toISOString() });
});

router.post("/projects", async (req, res) => {
  const parsed = CreateProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [project] = await db
    .insert(projectsTable)
    .values({
      title: parsed.data.title,
      description: parsed.data.description,
      techStack: parsed.data.techStack ?? [],
      imageUrl: parsed.data.imageUrl ?? null,
      demoUrl: parsed.data.demoUrl ?? null,
      githubUrl: parsed.data.githubUrl ?? null,
      featured: parsed.data.featured ?? false,
    })
    .returning();
  res.status(201).json({ ...project, createdAt: project.createdAt.toISOString() });
});

router.patch("/projects/:id", async (req, res) => {
  const paramsParsed = UpdateProjectParams.safeParse({ id: Number(req.params.id) });
  if (!paramsParsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const bodyParsed = UpdateProjectBody.safeParse(req.body);
  if (!bodyParsed.success) {
    res.status(400).json({ error: bodyParsed.error.message });
    return;
  }
  const [project] = await db
    .update(projectsTable)
    .set({
      ...(bodyParsed.data.title !== undefined && { title: bodyParsed.data.title }),
      ...(bodyParsed.data.description !== undefined && { description: bodyParsed.data.description }),
      ...(bodyParsed.data.techStack !== undefined && { techStack: bodyParsed.data.techStack }),
      ...(bodyParsed.data.imageUrl !== undefined && { imageUrl: bodyParsed.data.imageUrl }),
      ...(bodyParsed.data.demoUrl !== undefined && { demoUrl: bodyParsed.data.demoUrl }),
      ...(bodyParsed.data.githubUrl !== undefined && { githubUrl: bodyParsed.data.githubUrl }),
      ...(bodyParsed.data.featured !== undefined && { featured: bodyParsed.data.featured }),
    })
    .where(eq(projectsTable.id, paramsParsed.data.id))
    .returning();
  if (!project) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...project, createdAt: project.createdAt.toISOString() });
});

router.delete("/projects/:id", async (req, res) => {
  const parsed = DeleteProjectParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  await db.delete(projectsTable).where(eq(projectsTable.id, parsed.data.id));
  res.status(204).send();
});

export default router;
