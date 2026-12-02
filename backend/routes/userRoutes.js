const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/userController');

router.get('/meta', ctrl.getMeta);
router.get('/search', protect, ctrl.searchStudents);
router.get('/skill-gap', protect, ctrl.skillGap);
router.put('/profile', protect, ctrl.updateProfile);
router.put('/password', protect, ctrl.changePassword);
router.put('/skills/teach', protect, ctrl.updateSkillsTeach);
router.put('/skills/learn', protect, ctrl.updateSkillsLearn);
router.post('/skills/assessment', protect, ctrl.submitAssessment);
router.get('/:id', protect, ctrl.getProfile);

module.exports = router;
