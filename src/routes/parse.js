const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../config/multer');
const { parseFile } = require('../controllers/parseController');

router.post('/', auth, upload.array('files', 6), parseFile);

module.exports = router;
