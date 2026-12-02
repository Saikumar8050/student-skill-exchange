const Session = require('../models/Session');
const Request = require('../models/Request');
const User = require('../models/User');
const { notify } = require('../utils/notify');
const { POINTS } = require('../utils/gamification');

exports.scheduleSession = async (req, res) => {
  try {
    const { requestId, date, time, duration, meetingLink } = req.body;
    const request = await Request.findById(requestId);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.status !== 'ACCEPTED') return res.status(400).json({ message: 'Request must be accepted before scheduling' });

    const isSender = String(request.sender) === String(req.user._id);


    const mentor = isSender ? request.receiver : request.sender;
    const learner = isSender ? request.sender : request.receiver;
    const skill = isSender ? request.learnSkill : request.teachSkill;

    const session = await Session.create({
      request: requestId, mentor, learner, skill, date, time,
      duration: duration || 60, meetingLink: meetingLink || ''
    });

    const otherPartyId = String(mentor) === String(req.user._id) ? learner : mentor;
    await notify({
      userId: otherPartyId,
      type: 'session',
      title: `New ${skill} session scheduled`,
      message: `${req.user.name} scheduled a ${skill} session on ${date} at ${time}.`,
      link: '/sessions'
    });

    res.status(201).json(session);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMySessions = async (req, res) => {
  const sessions = await Session.find({
    $or: [{ mentor: req.user._id }, { learner: req.user._id }]
  }).populate('mentor', 'name username').populate('learner', 'name username').sort('-date');
  res.json(sessions);
};

exports.completeSession = async (req, res) => {
  const { topicsCovered } = req.body;
  const session = await Session.findById(req.params.id);
  if (!session) return res.status(404).json({ message: 'Session not found' });
  const isParticipant = [String(session.mentor), String(session.learner)].includes(String(req.user._id));
  if (!isParticipant) return res.status(403).json({ message: 'Not authorized' });

  session.status = 'COMPLETED';
  if (topicsCovered) session.topicsCovered = topicsCovered;
  await session.save();

  await User.findByIdAndUpdate(session.mentor, { $inc: { completedSessions: 1, points: POINTS.TEACH_SESSION } });
  await User.findByIdAndUpdate(session.learner, { $inc: { completedSessions: 1, points: POINTS.COMPLETE_SESSION } });


  const learner = await User.findById(session.learner);
  const learnSkill = learner.skillsLearn.find(s => s.name.toLowerCase() === session.skill.toLowerCase());
  if (learnSkill) {
    const sessionsForSkill = await Session.countDocuments({ learner: learner._id, skill: session.skill, status: 'COMPLETED' });
    if (sessionsForSkill >= 6) learnSkill.level = 'Advanced';
    else if (sessionsForSkill >= 3) learnSkill.level = 'Intermediate';
    await learner.save();
  }

  await notify({ userId: session.mentor, type: 'session', title: `${session.skill} session completed`, message: `+${POINTS.TEACH_SESSION} XP for teaching.`, link: '/sessions' });
  await notify({ userId: session.learner, type: 'session', title: `${session.skill} session completed`, message: `+${POINTS.COMPLETE_SESSION} XP for learning.`, link: '/sessions' });

  res.json(session);
};

exports.cancelSession = async (req, res) => {
  const session = await Session.findById(req.params.id);
  if (!session) return res.status(404).json({ message: 'Session not found' });
  const isParticipant = [String(session.mentor), String(session.learner)].includes(String(req.user._id));
  if (!isParticipant) return res.status(403).json({ message: 'Not authorized' });
  session.status = 'CANCELLED';
  await session.save();
  res.json(session);
};
