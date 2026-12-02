const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const ctrl = require('../controllers/adminController');

router.use(protect, adminOnly);
router.get('/stats', ctrl.getStats);
router.get('/users', ctrl.listUsers);
router.put('/users/:id/toggle-block', ctrl.toggleBlock);
router.delete('/users/:id', ctrl.deleteUser);

module.exports = router;
