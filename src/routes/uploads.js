const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const auth = require('../middleware/auth');
const { uploadFiles } = require('../controllers/uploadController');

router.post('/', auth, upload.array('files', 12), uploadFiles);

module.exports = router;
