const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/projectController');

router.post('/', protect, ctrl.createProject);
router.get('/', protect, ctrl.listProjects);
router.get('/mine', protect, ctrl.myProjects);
router.get('/:id', protect, ctrl.getProject);
router.post('/:id/join', protect, ctrl.requestToJoin);
router.put('/:id/members/:userId/respond', protect, ctrl.respondToJoinRequest);
router.post('/:id/tasks', protect, ctrl.addTask);
router.put('/:id/tasks/:taskId', protect, ctrl.updateTaskStatus);
router.put('/:id/complete', protect, ctrl.completeProject);

module.exports = router;
