const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'Taskflow API is running' });
});

app.listen(PORT, () => {
  console.log(`Taskflow API listening on port ${PORT}`);
});