const User = require('../models/User');
const { levelForPoints, xpIntoCurrentLevel } = require('../utils/gamification');

exports.getMyStats = async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json({
    points: user.points,
    level: levelForPoints(user.points),
    xpIntoLevel: xpIntoCurrentLevel(user.points),
    xpForNextLevel: 100,
    badges: user.badges
  });
};

exports.getLeaderboard = async (req, res) => {
  const users = await User.find({ role: 'student' })
    .select('name username points badges completedSessions')
    .sort('-points')
    .limit(20);

  const leaderboard = users.map((u, idx) => ({
    rank: idx + 1,
    _id: u._id,
    name: u.name,
    username: u.username,
    points: u.points,
    level: levelForPoints(u.points),
    badgeCount: u.badges.length,
    completedSessions: u.completedSessions
  }));

  res.json(leaderboard);
};
