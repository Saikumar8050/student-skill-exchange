const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/gamificationController');

router.get('/me', protect, ctrl.getMyStats);
router.get('/leaderboard', protect, ctrl.getLeaderboard);

module.exports = router;
