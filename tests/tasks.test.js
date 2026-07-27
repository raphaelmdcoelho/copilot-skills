const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  clearTasks
} = require('../src/services/taskService');

describe('taskService', () => {
  beforeEach(() => {
    clearTasks();
  });

  test('creates a task with default status open', () => {
    const task = createTask({ title: 'Test task', description: 'Description' });

    expect(task.id).toBeDefined();
    expect(task.status).toBe('open');
    expect(task.createdAt).toBeDefined();
    expect(getAllTasks()).toHaveLength(1);
  });

  test('gets a task by id', () => {
    const created = createTask({ title: 'Lookup', description: '' });
    const found = getTaskById(created.id);

    expect(found).not.toBeUndefined();
    expect(found.title).toBe('Lookup');
  });

  test('updates a task partially', () => {
    const created = createTask({ title: 'Old', description: 'Old description' });

    const updated = updateTask(created.id, { status: 'done' });

    expect(updated.status).toBe('done');
    expect(updated.title).toBe('Old');
  });

  test('deletes a task', () => {
    const created = createTask({ title: 'To delete', description: '' });

    const deleted = deleteTask(created.id);

    expect(deleted).toBe(true);
    expect(getTaskById(created.id)).toBeUndefined();
  });
});