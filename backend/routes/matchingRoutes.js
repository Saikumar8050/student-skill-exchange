const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { getRecommendations, getMatchWith } = require('../controllers/matchingController');

router.get('/recommendations', protect, getRecommendations);
router.get('/with/:userId', protect, getMatchWith);

module.exports = router;
