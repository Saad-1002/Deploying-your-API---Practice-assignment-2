const express = require('express');
const router = express.Router();
const fs = require('fs-extra');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'tasks.json');

async function readTasks() {
  try {
    await fs.ensureFile(DATA_PATH);
    const content = await fs.readFile(DATA_PATH, 'utf8');
    return content.trim() ? JSON.parse(content) : [];
  } catch (err) {
    throw new Error('Failed to read tasks file: ' + err.message);
  }
}

async function writeTasks(tasks) {
  try {
    await fs.writeFile(DATA_PATH, JSON.stringify(tasks, null, 2), 'utf8');
  } catch (err) {
    throw new Error('Failed to write tasks file: ' + err.message);
  }
}

// GET /api/tasks
router.get('/', async (req, res) => {
  try {
    const tasks = await readTasks();
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not read tasks' });
  }
});

// POST /api/tasks
router.post('/', async (req, res) => {
  try {
    const { title, description, priority } = req.body || {};

    // Validate
    if (!title || !priority || typeof title !== 'string' || typeof priority !== 'string') {
      return res.status(400).json({ error: 'title and priority are required and must be strings' });
    }
    const allowed = ['low', 'medium', 'high', 'urgent'];
    if (!allowed.includes(priority)) {
      return res.status(400).json({ error: `priority must be one of: ${allowed.join(', ')}` });
    }

    const tasks = await readTasks();

    const newTask = {
      taskId: 'TASK-' + Date.now(),
      title: title.trim(),
      description: description ? description.trim() : '',
      priority,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    tasks.unshift(newTask); // newest first
    await writeTasks(tasks);

    res.status(201).json(newTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not create task' });
  }
});

module.exports = router;
