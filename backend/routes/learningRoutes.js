const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const ctrl = require('../controllers/learningController');

router.get('/paths', protect, ctrl.listPaths);
router.get('/my-paths', protect, ctrl.getMyPaths);
router.get('/paths/:id', protect, ctrl.getPath);
router.post('/start/:pathId', protect, ctrl.startPath);
router.get('/progress/:pathId', protect, ctrl.getProgress);
router.put('/module/:moduleId/progress', protect, ctrl.updateModuleProgress);
router.post('/module/:moduleId/complete', protect, ctrl.completeModule);

router.post('/paths', protect, adminOnly, ctrl.createPath);
router.put('/paths/:id', protect, adminOnly, ctrl.updatePath);
router.delete('/paths/:id', protect, adminOnly, ctrl.deletePath);

module.exports = router;
