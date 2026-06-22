const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Project = require('../models/Project');

router.post('/', auth, async (req, res) => {
  const { title, description } = req.body;
  try {
    const project = await Project.create({ owner: req.user.id, title, description });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  const projects = await Project.find({ owner: req.user.id });
  res.json(projects);
});

module.exports = router;
