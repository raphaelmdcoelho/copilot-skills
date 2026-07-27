const express = require('express');
const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require('../services/taskService');

const router = express.Router();

router.get('/', (req, res) => {
  const { status } = req.query;

  if (status) {
    const normalizedStatus = String(status).toLowerCase();
    const filteredTasks = getAllTasks().filter(
      (task) => task.status.toLowerCase() === normalizedStatus
    );
    return res.json(filteredTasks);
  }

  return res.json(getAllTasks());
});

router.post('/', (req, res) => {
  const { title, description = '' } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'title is required' });
  }

  if (typeof description !== 'string') {
    return res.status(400).json({ error: 'description must be a string' });
  }

  const task = createTask({
    title: title.trim(),
    description: description.trim()
  });

  return res.status(201).json(task);
});

router.get('/:id', (req, res) => {
  const task = getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({ error: 'task not found' });
  }

  return res.json(task);
});

router.patch('/:id', (req, res) => {
  const { title, description, status } = req.body;

  if (
    title === undefined &&
    description === undefined &&
    status === undefined
  ) {
    return res.status(400).json({ error: 'at least one field is required' });
  }

  if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
    return res.status(400).json({ error: 'title must be a non-empty string' });
  }

  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({ error: 'description must be a string' });
  }

  if (status !== undefined && !['open', 'done'].includes(status)) {
    return res.status(400).json({ error: 'status must be open or done' });
  }

  const updatedTask = updateTask(req.params.id, {
    title: typeof title === 'string' ? title.trim() : title,
    description: typeof description === 'string' ? description.trim() : description,
    status
  });

  if (!updatedTask) {
    return res.status(404).json({ error: 'task not found' });
  }

  return res.json(updatedTask);
});

router.delete('/:id', (req, res) => {
  const deleted = deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: 'task not found' });
  }

  return res.status(204).send();
});

module.exports = router;