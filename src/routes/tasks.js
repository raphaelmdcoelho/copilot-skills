const express = require('express');
const { getAllTasks } = require('../services/taskService');

const router = express.Router();

router.get('/', (req, res) => {
  const { status } = req.query;

  if (status) {
    const filteredTasks = getAllTasks().filter((task) => task.status === status);
    return res.json(filteredTasks);
  }

  return res.json(getAllTasks());
});

module.exports = router;