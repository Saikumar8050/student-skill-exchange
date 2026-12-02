const User = require('../models/User');
const Request = require('../models/Request');
const Session = require('../models/Session');
const Feedback = require('../models/Feedback');
const LearningPath = require('../models/LearningPath');
const LearningProgress = require('../models/LearningProgress');
const Job = require('../models/Job');

exports.getStats = async (req, res) => {
  const [totalStudents, activeRequests, totalSessions, completedSessions, totalFeedback, activeLearningPaths, completedPaths, totalJobs] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    Request.countDocuments({ status: 'ACCEPTED' }),
    Session.countDocuments(),
    Session.countDocuments({ status: 'COMPLETED' }),
    Feedback.countDocuments(),
    LearningPath.countDocuments({ active: true }),
    LearningProgress.countDocuments({ completedAt: { $ne: null } }),
    Job.countDocuments({ active: true })
  ]);
  res.json({ totalStudents, activeRequests, totalSessions, completedSessions, totalFeedback, activeLearningPaths, completedPaths, totalJobs });
};

exports.listUsers = async (req, res) => {
  const users = await User.find({ role: 'student' }).select('-password').sort('-createdAt');
  res.json(users);
};

exports.toggleBlock = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.isBlocked = !user.isBlocked;
  await user.save();
  res.json({ _id: user._id, isBlocked: user.isBlocked });
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User removed' });
};
