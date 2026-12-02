const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/sessionController');

router.post('/', protect, ctrl.scheduleSession);
router.get('/', protect, ctrl.getMySessions);
router.put('/:id/complete', protect, ctrl.completeSession);
router.put('/:id/cancel', protect, ctrl.cancelSession);

module.exports = router;
