const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../config/multer');
const { transcribe } = require('../controllers/sttController');

router.post('/', auth, upload.single('file'), transcribe);

module.exports = router;
