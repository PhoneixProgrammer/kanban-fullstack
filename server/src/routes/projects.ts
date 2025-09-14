import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

export default (prisma: PrismaClient) => {
  const router = Router();

  // Get all projects
  router.get('/', async (req, res) => {
    const projects = await prisma.project.findMany({ include: { tasks: true } });
    res.json(projects);
  });

  // Create project
  router.post('/', async (req, res) => {
    const { title, ownerId } = req.body;
    const project = await prisma.project.create({
      data: { title, ownerId },
    });
    res.json(project);
  });

  return router;
};
