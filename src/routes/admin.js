const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { listUsers, updateUserRole } = require('../controllers/adminController');
const roles = require('../middleware/roles');

router.get('/users', auth, roles(['admin']), listUsers);
router.put('/users/:id/role', auth, roles(['admin']), updateUserRole);

module.exports = router;
