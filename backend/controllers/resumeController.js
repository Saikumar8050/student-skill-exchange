const User = require('../models/User');
const Certificate = require('../models/Certificate');
const Project = require('../models/Project');
const { levelForPoints } = require('../utils/gamification');
const { renderResumePDF } = require('../utils/pdfRenderer');

async function buildResumeData(userId) {
  const user = await User.findById(userId);
  const certificates = await Certificate.find({ userId }).sort('-issuedAt');
  const projects = await Project.find({
    status: 'completed',
    members: { $elemMatch: { user: userId, status: 'accepted' } }
  }).select('title description');

  return {
    name: user.name,
    email: user.email,
    mobileNumber: user.mobileNumber,
    college: user.college,
    course: user.course,
    year: user.year,
    careerGoal: user.careerGoal,
    skillsTeach: user.skillsTeach,
    skillsLearn: user.skillsLearn,
    certificates,
    projects,
    completedSessions: user.completedSessions,
    badges: user.badges,
    points: user.points,
    level: levelForPoints(user.points)
  };
}

exports.getResumeData = async (req, res) => {
  const data = await buildResumeData(req.user._id);
  res.json(data);
};

exports.downloadResume = async (req, res) => {
  const data = await buildResumeData(req.user._id);
  renderResumePDF(res, data);
};
