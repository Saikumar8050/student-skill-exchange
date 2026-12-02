const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/feedbackController');

router.post('/', protect, ctrl.submitFeedback);
router.get('/:userId', protect, ctrl.getFeedbackForUser);

module.exports = router;
