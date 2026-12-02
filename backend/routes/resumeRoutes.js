const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/resumeController');

router.get('/', protect, ctrl.getResumeData);
router.get('/pdf', protect, ctrl.downloadResume);

module.exports = router;
