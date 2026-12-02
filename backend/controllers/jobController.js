const Job = require('../models/Job');
const SavedJob = require('../models/SavedJob');
const LearningProgress = require('../models/LearningProgress');
const User = require('../models/User');
const { computeJobMatch } = require('../utils/jobRecommendation');

exports.listJobs = async (req, res) => {
  const { skill, location, all } = req.query;
  const query = {};
  if (!(all === 'true' && req.user.role === 'admin')) query.active = true;
  if (skill) query['requiredSkills.name'] = { $regex: skill, $options: 'i' };
  if (location) query.location = { $regex: location, $options: 'i' };
  const jobs = await Job.find(query).sort('-createdAt').limit(50);
  res.json(jobs);
};

exports.getJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.json(job);
};

exports.getRecommendations = async (req, res) => {
  const user = await User.findById(req.user._id);
  const jobs = await Job.find({ active: true });
  const learningProgressDocs = await LearningProgress.find({ userId: user._id }).populate('learningPathId');

  const scored = jobs
    .map(job => {
      const match = computeJobMatch(user, job, learningProgressDocs);
      return { job, ...match };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);

  res.json(scored);
};

exports.getJobMatch = async (req, res) => {
  const user = await User.findById(req.user._id);
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  const learningProgressDocs = await LearningProgress.find({ userId: user._id }).populate('learningPathId');
  const match = computeJobMatch(user, job, learningProgressDocs);
  res.json(match);
};

exports.saveJob = async (req, res) => {
  try {
    const saved = await SavedJob.create({ userId: req.user._id, jobId: req.params.id });
    res.status(201).json(saved);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Job already saved' });
    res.status(500).json({ message: err.message });
  }
};

exports.unsaveJob = async (req, res) => {
  await SavedJob.findOneAndDelete({ userId: req.user._id, jobId: req.params.id });
  res.json({ message: 'Removed from saved jobs' });
};

exports.getSavedJobs = async (req, res) => {
  const saved = await SavedJob.find({ userId: req.user._id }).populate('jobId');
  res.json(saved.filter(s => s.jobId).map(s => s.jobId));
};

exports.createJob = async (req, res) => {
  const job = await Job.create(req.body);
  res.status(201).json(job);
};

exports.updateJob = async (req, res) => {
  const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.json(job);
};

exports.deactivateJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  job.active = !job.active;
  await job.save();
  res.json(job);
};
