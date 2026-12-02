const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/requestController');

router.post('/', protect, ctrl.sendRequest);
router.get('/', protect, ctrl.getMyRequests);
router.get('/collaborations', protect, ctrl.getCollaborations);
router.put('/:id/respond', protect, ctrl.respondToRequest);
router.put('/:id/cancel', protect, ctrl.cancelRequest);

module.exports = router;
