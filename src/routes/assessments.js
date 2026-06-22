const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createAssessment, listAssessments, getAssessment } = require('../controllers/assessmentController');

router.post('/', auth, createAssessment);
router.get('/', auth, listAssessments);
router.get('/:id', auth, getAssessment);

module.exports = router;
