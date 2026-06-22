const express = require('express');
const router = express.Router();
const { register, login, me, forgotPassword } = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/forgot', forgotPassword);
router.get('/me', auth, me);

module.exports = router;
