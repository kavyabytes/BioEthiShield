const path = require('path');
const fs = require('fs');
const Project = require('../models/Project');
const { extractTextFromBuffer } = require('../utils/fileParser');

exports.uploadFiles = async (req, res) => {
  try {
    const files = req.files || [];
    const projectId = req.body.projectId;

    const savedFiles = [];
    for (const f of files) {
      const buffer = fs.readFileSync(f.path);
      const text = await extractTextFromBuffer(buffer, f.mimetype);
      savedFiles.push({ filename: f.filename, originalname: f.originalname, mimetype: f.mimetype, path: f.path, extractedText: text });
    }

    // attach to project if provided
    if (projectId) {
      const project = await Project.findById(projectId);
      if (project) {
        project.files = project.files.concat(savedFiles.map(s => ({ filename: s.filename, mimetype: s.mimetype, url: '/uploads/' + s.filename })));
        await project.save();
      }
    }

    res.json({ files: savedFiles });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
