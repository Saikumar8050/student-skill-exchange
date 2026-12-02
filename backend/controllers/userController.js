const bcrypt = require('bcryptjs');
const User = require('../models/User');
const LearningPath = require('../models/LearningPath');
const { SKILL_CATEGORIES, ROLE_REQUIREMENTS, EXPERIENCE_LEVELS, AVAILABILITY_SLOTS } = require('../config/constants');
const { notify } = require('../utils/notify');
const { POINTS } = require('../utils/gamification');

exports.getMeta = async (req, res) => {
  res.json({ SKILL_CATEGORIES, ROLE_REQUIREMENTS, EXPERIENCE_LEVELS, AVAILABILITY_SLOTS });
};

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.params.id || req.user._id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  try {
    const allowed = ['name', 'college', 'course', 'year', 'bio', 'availability', 'profileImage', 'careerGoal'];
    const updates = {};
    allowed.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });
    const user = await User.findById(req.user._id);
    Object.assign(user, updates);
    user.profileCompletion = user.computeProfileCompletion();
    await user.save();
    const safeUser = await User.findById(user._id).select('-password');
    res.json(safeUser);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);
    const match = await bcrypt.compare(currentPassword, user.password);
    if (!match) return res.status(400).json({ message: 'Current password is incorrect' });
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();
    res.json({ message: 'Password updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSkillsTeach = async (req, res) => {
  const user = await User.findById(req.user._id);
  user.skillsTeach = req.body.skills || [];
  user.profileCompletion = user.computeProfileCompletion();
  await user.save();
  res.json(user.skillsTeach);
};

exports.updateSkillsLearn = async (req, res) => {
  const user = await User.findById(req.user._id);
  user.skillsLearn = req.body.skills || [];
  user.profileCompletion = user.computeProfileCompletion();
  await user.save();
  res.json(user.skillsLearn);
};

exports.submitAssessment = async (req, res) => {
  const { skillName, correctAnswers, totalQuestions } = req.body;
  const user = await User.findById(req.user._id);
  const skill = user.skillsTeach.find(s => s.name.toLowerCase() === skillName.toLowerCase());
  if (!skill) return res.status(404).json({ message: 'Add this skill to "Skills I Can Teach" first' });

  const pct = correctAnswers / totalQuestions;
  skill.assessmentScore = Math.round(pct * 10);
  skill.level = pct >= 0.8 ? 'Advanced' : pct >= 0.5 ? 'Intermediate' : 'Beginner';
  skill.verified = pct >= 0.6;
  await user.save();

  if (skill.verified) {
    await User.findByIdAndUpdate(user._id, { $inc: { points: POINTS.PASS_ASSESSMENT } });
    await notify({
      userId: user._id,
      type: 'assessment',
      title: `${skillName} skill verified ✓`,
      message: `+${POINTS.PASS_ASSESSMENT} XP earned. Your ${skillName} skill is now marked as verified.`,
      link: '/skills'
    });
  }

  res.json(skill);
};

exports.skillGap = async (req, res) => {
  const { role } = req.query;
  const required = ROLE_REQUIREMENTS[role];
  if (!required) return res.status(400).json({ message: 'Unknown role', availableRoles: Object.keys(ROLE_REQUIREMENTS) });

  const user = await User.findById(req.user._id);

  const canDo = new Set(user.skillsTeach.map(s => s.name.toLowerCase()));

  const breakdown = required.map(skill => ({ skill, have: canDo.has(skill.toLowerCase()) }));
  const gaps = breakdown.filter(b => !b.have).map(b => b.skill);

  const matchingPath = await LearningPath.findOne({ targetRole: role, active: true }).select('-modules.quiz -modules.content');

  res.json({ role, required, breakdown, gaps, matchingPath });
};

exports.searchStudents = async (req, res) => {
  const { skill, category, level, availability } = req.query;

  const query = { _id: { $ne: req.user._id }, isBlocked: false, role: 'student' };

  const skillFilter = {};
  if (skill) skillFilter.name = { $regex: skill, $options: 'i' };
  if (category) skillFilter.category = category;
  if (level) skillFilter.level = level;

  if (Object.keys(skillFilter).length) {
    query.skillsTeach = { $elemMatch: skillFilter };
  }
  if (availability) query.availability = availability;

  const results = await User.find(query).select('-password').limit(50);
  res.json(results);
};
