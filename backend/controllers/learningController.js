const LearningPath = require('../models/LearningPath');
const LearningProgress = require('../models/LearningProgress');
const User = require('../models/User');
const { notify } = require('../utils/notify');
const { POINTS } = require('../utils/gamification');
const { issueCertificate } = require('../utils/certificateService');

exports.createPath = async (req, res) => {
  const path = await LearningPath.create(req.body);
  res.status(201).json(path);
};

exports.updatePath = async (req, res) => {
  const path = await LearningPath.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!path) return res.status(404).json({ message: 'Learning path not found' });
  res.json(path);
};

exports.deletePath = async (req, res) => {
  await LearningPath.findByIdAndDelete(req.params.id);
  res.json({ message: 'Learning path removed' });
};

exports.listPaths = async (req, res) => {
  const paths = await LearningPath.find({ active: true }).select('-modules.quiz -modules.content');
  res.json(paths);
};

exports.getPath = async (req, res) => {
  const path = await LearningPath.findById(req.params.id);
  if (!path) return res.status(404).json({ message: 'Learning path not found' });
  res.json(path);
};

exports.getMyPaths = async (req, res) => {
  const progressDocs = await LearningProgress.find({ userId: req.user._id }).populate('learningPathId');
  const result = progressDocs
    .filter(p => p.learningPathId)
    .map(p => ({
      path: p.learningPathId,
      overallProgress: p.overallProgress,
      startedAt: p.startedAt,
      completedAt: p.completedAt,
      lastAccessedAt: p.lastAccessedAt
    }));
  res.json(result);
};

exports.startPath = async (req, res) => {
  const path = await LearningPath.findById(req.params.pathId);
  if (!path) return res.status(404).json({ message: 'Learning path not found' });

  let progress = await LearningProgress.findOne({ userId: req.user._id, learningPathId: path._id });
  if (progress) return res.json(progress);

  const sortedModules = [...path.modules].sort((a, b) => a.order - b.order);
  const modules = sortedModules.map((m, idx) => ({
    moduleId: m._id,
    status: idx === 0 ? 'in_progress' : 'locked',
    progress: 0,
    startedAt: idx === 0 ? new Date() : null
  }));

  progress = await LearningProgress.create({
    userId: req.user._id,
    learningPathId: path._id,
    modules,
    overallProgress: 0
  });

  res.status(201).json(progress);
};

exports.getProgress = async (req, res) => {
  const progress = await LearningProgress.findOne({ userId: req.user._id, learningPathId: req.params.pathId });
  if (!progress) return res.status(404).json({ message: 'You have not started this learning path yet' });
  progress.lastAccessedAt = new Date();
  await progress.save();
  res.json(progress);
};

function recomputeOverallProgress(progressDoc) {
  if (!progressDoc.modules.length) return 0;
  const total = progressDoc.modules.reduce((sum, m) => sum + m.progress, 0);
  return Math.round(total / progressDoc.modules.length);
}

exports.updateModuleProgress = async (req, res) => {
  const { pathId, progress: newProgress } = req.body;
  const progressDoc = await LearningProgress.findOne({ userId: req.user._id, learningPathId: pathId });
  if (!progressDoc) return res.status(404).json({ message: 'Learning path not started' });

  const moduleProgress = progressDoc.modules.find(m => String(m.moduleId) === req.params.moduleId);
  if (!moduleProgress) return res.status(404).json({ message: 'Module not found in this path' });
  if (moduleProgress.status === 'locked') return res.status(400).json({ message: 'Complete the previous module first' });

  moduleProgress.progress = Math.max(0, Math.min(100, newProgress));
  if (moduleProgress.status === 'in_progress' && moduleProgress.progress > 0 && !moduleProgress.startedAt) {
    moduleProgress.startedAt = new Date();
  }

  progressDoc.overallProgress = recomputeOverallProgress(progressDoc);
  progressDoc.lastAccessedAt = new Date();
  await progressDoc.save();

  res.json(progressDoc);
};

exports.completeModule = async (req, res) => {
  const { pathId, quizAnswers } = req.body;

  const path = await LearningPath.findById(pathId);
  if (!path) return res.status(404).json({ message: 'Learning path not found' });

  const progressDoc = await LearningProgress.findOne({ userId: req.user._id, learningPathId: pathId });
  if (!progressDoc) return res.status(404).json({ message: 'Learning path not started' });

  const moduleDef = path.modules.id(req.params.moduleId);
  const moduleProgress = progressDoc.modules.find(m => String(m.moduleId) === req.params.moduleId);
  if (!moduleDef || !moduleProgress) return res.status(404).json({ message: 'Module not found' });
  if (moduleProgress.status === 'locked') return res.status(400).json({ message: 'Complete the previous module first' });


  let score = null;
  if (moduleDef.quiz && moduleDef.quiz.length) {
    const answers = Array.isArray(quizAnswers) ? quizAnswers : [];
    const correct = moduleDef.quiz.filter((q, i) => answers[i] === q.correctIndex).length;
    score = Math.round((correct / moduleDef.quiz.length) * 100);
    if (score < (moduleDef.passMarkPercent || 60)) {
      return res.status(400).json({ message: `You scored ${score}%. You need at least ${moduleDef.passMarkPercent}% to pass — try again.`, score });
    }
  }

  moduleProgress.status = 'completed';
  moduleProgress.progress = 100;
  moduleProgress.score = score;
  moduleProgress.completedAt = new Date();


  const sortedModules = [...path.modules].sort((a, b) => a.order - b.order);
  const currentIndex = sortedModules.findIndex(m => String(m._id) === req.params.moduleId);
  const nextModuleDef = sortedModules[currentIndex + 1];
  if (nextModuleDef) {
    const nextProgress = progressDoc.modules.find(m => String(m.moduleId) === String(nextModuleDef._id));
    if (nextProgress && nextProgress.status === 'locked') {
      nextProgress.status = 'in_progress';
      nextProgress.startedAt = new Date();
    }
  }

  progressDoc.overallProgress = recomputeOverallProgress(progressDoc);
  const allCompleted = progressDoc.modules.every(m => m.status === 'completed');
  if (allCompleted && !progressDoc.completedAt) {
    progressDoc.completedAt = new Date();
  }
  progressDoc.lastAccessedAt = new Date();
  await progressDoc.save();



  const user = await User.findById(req.user._id);
  let learnSkill = user.skillsLearn.find(s => s.name.toLowerCase() === moduleDef.skill.toLowerCase());
  if (!learnSkill) {
    learnSkill = { name: moduleDef.skill, category: path.category, level: 'Beginner' };
    user.skillsLearn.push(learnSkill);
  }
  if (allCompleted || moduleProgress.status === 'completed') {
    const skillEntry = user.skillsLearn.find(s => s.name.toLowerCase() === moduleDef.skill.toLowerCase());
    if (skillEntry) skillEntry.level = 'Intermediate';
  }
  await user.save();


  await User.findByIdAndUpdate(user._id, { $inc: { points: POINTS.COMPLETE_MODULE } });
  await notify({
    userId: user._id,
    type: 'learning',
    title: `Module completed: ${moduleDef.title}`,
    message: `+${POINTS.COMPLETE_MODULE} XP earned.`,
    link: `/learning/${pathId}`
  });

  let certificate = null;
  if (allCompleted) {
    await User.findByIdAndUpdate(user._id, { $addToSet: { badges: `Completed ${path.title}` }, $inc: { points: POINTS.COMPLETE_PATH } });
    certificate = await issueCertificate({ userId: user._id, learningPath: path });
    await notify({
      userId: user._id,
      type: 'certificate',
      title: `🎉 Path completed: ${path.title}`,
      message: `+${POINTS.COMPLETE_PATH} XP, a new badge, and a certificate are ready.`,
      link: '/certificates'
    });
  }

  res.json({ progress: progressDoc, moduleCompleted: true, pathCompleted: allCompleted, score, certificate });
};
