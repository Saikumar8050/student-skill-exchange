const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const ctrl = require('../controllers/jobController');

router.get('/recommendations', protect, ctrl.getRecommendations);
router.get('/saved', protect, ctrl.getSavedJobs);
router.get('/', protect, ctrl.listJobs);
router.get('/:id', protect, ctrl.getJob);
router.get('/:id/match', protect, ctrl.getJobMatch);
router.post('/:id/save', protect, ctrl.saveJob);
router.delete('/:id/save', protect, ctrl.unsaveJob);

router.post('/', protect, adminOnly, ctrl.createJob);
router.put('/:id', protect, adminOnly, ctrl.updateJob);
router.put('/:id/toggle-active', protect, adminOnly, ctrl.deactivateJob);

module.exports = router;
