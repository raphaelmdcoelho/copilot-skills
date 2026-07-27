const { randomUUID } = require('crypto');

const tasks = [];

function createTask({ title, description }) {
  const timestamp = new Date().toISOString();
  const task = {
    id: randomUUID(),
    title,
    description,
    status: 'open',
    createdAt: timestamp
  };

  tasks.push(task);
  return task;
}

function getAllTasks() {
  return tasks;
}

module.exports = {
  createTask,
  getAllTasks
};