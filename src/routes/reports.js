const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { generatePDF } = require('../controllers/reportController');

router.get('/:id/pdf', auth, generatePDF);

module.exports = router;
