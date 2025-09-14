import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

export default (prisma: PrismaClient) => {
  const router = Router();

  // Get tasks (optionally by projectId)
  router.get('/', async (req, res) => {
    const { projectId } = req.query;
    const tasks = await prisma.task.findMany({
      where: projectId ? { projectId: Number(projectId) } : {},
    });
    res.json(tasks);
  });

  // Create task
  router.post('/', async (req, res) => {
    const { title, projectId, assigneeId } = req.body;
    const task = await prisma.task.create({
      data: { title, projectId, assigneeId },
    });

    // Emit socket event
    const io = req.app.get('io');
    io.emit('task:updated', task);

    res.json(task);
  });

  // Update task
  router.patch('/:id', async (req, res) => {
    const { id } = req.params;
    const data = req.body;
    const task = await prisma.task.update({
      where: { id: Number(id) },
      data,
    });

    // Emit socket event
    const io = req.app.get('io');
    io.emit('task:updated', task);

    res.json(task);
  });

  return router;
};
