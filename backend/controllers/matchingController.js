const User = require('../models/User');
const { computeMatchScore } = require('../utils/matching');

exports.getRecommendations = async (req, res) => {
  const me = await User.findById(req.user._id);

  const candidates = await User.find({ _id: { $ne: me._id }, isBlocked: false, role: 'student' });

  const scored = candidates
    .map(c => {
      const { score, directMatches, reciprocalMatches } = computeMatchScore(me, c);
      return {
        user: {
          _id: c._id, name: c.name, username: c.username, college: c.college,
          skillsTeach: c.skillsTeach, ratingAvg: c.ratingAvg, ratingCount: c.ratingCount,
          completedSessions: c.completedSessions
        },
        matchScore: score,
        theyTeachYouWant: directMatches,
        youTeachTheyWant: reciprocalMatches
      };
    })
    .filter(r => r.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 20);

  res.json(scored);
};

exports.getMatchWith = async (req, res) => {
  const me = await User.findById(req.user._id);
  const other = await User.findById(req.params.userId);
  if (!other) return res.status(404).json({ message: 'User not found' });
  const result = computeMatchScore(me, other);
  res.json(result);
};
