const Request = require('../models/Request');
const User = require('../models/User');
const { computeMatchScore } = require('../utils/matching');
const { notify } = require('../utils/notify');

exports.sendRequest = async (req, res) => {
  try {
    const { receiverId, teachSkill, learnSkill, message } = req.body;
    if (receiverId === String(req.user._id)) return res.status(400).json({ message: "You can't send a request to yourself" });

    const receiver = await User.findById(receiverId);
    if (!receiver) return res.status(404).json({ message: 'Receiver not found' });

    const { score } = computeMatchScore(req.user, receiver);

    const request = await Request.create({
      sender: req.user._id, receiver: receiverId, teachSkill, learnSkill, message, matchScore: score
    });
    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyRequests = async (req, res) => {
  const sent = await Request.find({ sender: req.user._id }).populate('receiver', 'name username ratingAvg').sort('-createdAt');
  const received = await Request.find({ receiver: req.user._id }).populate('sender', 'name username ratingAvg').sort('-createdAt');
  res.json({ sent, received });
};

exports.respondToRequest = async (req, res) => {
  const { action } = req.body;
  const request = await Request.findById(req.params.id);
  if (!request) return res.status(404).json({ message: 'Request not found' });
  if (String(request.receiver) !== String(req.user._id)) {
    return res.status(403).json({ message: 'Not authorized to respond to this request' });
  }
  if (request.status !== 'PENDING') return res.status(400).json({ message: 'Request already handled' });

  request.status = action === 'accept' ? 'ACCEPTED' : 'REJECTED';
  await request.save();

  await notify({
    userId: request.sender,
    type: 'request',
    title: action === 'accept' ? `${req.user.name} accepted your request` : `${req.user.name} declined your request`,
    message: action === 'accept'
      ? `You can now schedule a ${request.learnSkill} session with ${req.user.name}.`
      : `Your request to learn ${request.learnSkill} was declined.`,
    link: '/requests'
  });

  res.json(request);
};

exports.cancelRequest = async (req, res) => {
  const request = await Request.findById(req.params.id);
  if (!request) return res.status(404).json({ message: 'Request not found' });
  if (String(request.sender) !== String(req.user._id)) return res.status(403).json({ message: 'Not authorized' });
  request.status = 'CANCELLED';
  await request.save();
  res.json(request);
};

exports.getCollaborations = async (req, res) => {
  const collabs = await Request.find({
    status: 'ACCEPTED',
    $or: [{ sender: req.user._id }, { receiver: req.user._id }]
  }).populate('sender', 'name username').populate('receiver', 'name username').sort('-updatedAt');
  res.json(collabs);
};
