const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { listSubmissions, addComment } = require('../controllers/facultyController');
const roles = require('../middleware/roles');

router.get('/submissions', auth, roles(['faculty','admin']), listSubmissions);
router.post('/assessments/:assessmentId/comment', auth, roles(['faculty','admin']), addComment);

module.exports = router;
