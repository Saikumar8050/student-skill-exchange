const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/applicationController');

router.post('/', protect, ctrl.applyToJob);
router.get('/', protect, ctrl.myApplications);
router.put('/:id', protect, ctrl.updateApplication);
router.delete('/:id', protect, ctrl.deleteApplication);

module.exports = router;
