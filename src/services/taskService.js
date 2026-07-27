const { randomUUID } = require('crypto');

const tasks = [];

function createTask({ title, description }) {
  const timestamp = new Date().toISOString();
  const task = {
    id: randomUUID(),
    title,
    description,
    status: 'open',
    createdAt: timestamp,
    updatedAt: timestamp
  };

  tasks.push(task);
  return task;
}

function getAllTasks() {
  return tasks;
}

function getTaskById(id) {
  return tasks.find((task) => task.id === id);
}

function updateTask(id, updates) {
  const task = getTaskById(id);

  if (!task) {
    return null;
  }

  if (typeof updates.title === 'string') {
    task.title = updates.title;
  }

  if (typeof updates.description === 'string') {
    task.description = updates.description;
  }

  if (typeof updates.status === 'string') {
    task.status = updates.status;
  }

  task.updatedAt = new Date().toISOString();

  return task;
}

function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);
  return true;
}

function clearTasks() {
  tasks.length = 0;
}

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  clearTasks
};