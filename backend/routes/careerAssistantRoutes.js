const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/careerAssistantController');

router.get('/summary', protect, ctrl.getSummary);
router.post('/ask', protect, ctrl.ask);

module.exports = router;
