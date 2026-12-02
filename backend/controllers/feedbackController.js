const Feedback = require('../models/Feedback');
const Session = require('../models/Session');
const User = require('../models/User');

exports.submitFeedback = async (req, res) => {
  try {
    const { sessionId, toUserId, teachingRating, communicationRating, knowledgeRating, comment } = req.body;
    const session = await Session.findById(sessionId);
    if (!session) return res.status(404).json({ message: 'Session not found' });
    if (session.status !== 'COMPLETED') return res.status(400).json({ message: 'Session is not completed yet' });

    const already = await Feedback.findOne({ session: sessionId, fromUser: req.user._id });
    if (already) return res.status(409).json({ message: 'Feedback already submitted for this session' });

    const feedback = await Feedback.create({
      session: sessionId, fromUser: req.user._id, toUser: toUserId,
      teachingRating, communicationRating, knowledgeRating, comment
    });


    const allFeedback = await Feedback.find({ toUser: toUserId });
    const avg = allFeedback.reduce((sum, f) => sum + (f.teachingRating + f.communicationRating + f.knowledgeRating) / 3, 0) / allFeedback.length;
    await User.findByIdAndUpdate(toUserId, { ratingAvg: Math.round(avg * 10) / 10, ratingCount: allFeedback.length });

    res.status(201).json(feedback);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getFeedbackForUser = async (req, res) => {
  const feedback = await Feedback.find({ toUser: req.params.userId }).populate('fromUser', 'name username').sort('-createdAt');
  res.json(feedback);
};
