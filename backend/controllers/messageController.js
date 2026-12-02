const Message = require('../models/Message');
const { notify } = require('../utils/notify');

exports.sendMessage = async (req, res) => {
  const { receiverId, text } = req.body;
  if (!text || !text.trim()) return res.status(400).json({ message: 'Message text required' });
  const message = await Message.create({ sender: req.user._id, receiver: receiverId, text: text.trim() });

  notify({
    userId: receiverId,
    type: 'message',
    title: `New message from ${req.user.name}`,
    message: text.trim().slice(0, 80),
    link: '/chat'
  });

  res.status(201).json(message);
};

exports.getConversation = async (req, res) => {
  const otherId = req.params.userId;
  const messages = await Message.find({
    $or: [
      { sender: req.user._id, receiver: otherId },
      { sender: otherId, receiver: req.user._id }
    ]
  }).sort('createdAt');

  await Message.updateMany({ sender: otherId, receiver: req.user._id, read: false }, { read: true });

  res.json(messages);
};

exports.getInbox = async (req, res) => {

  const messages = await Message.find({
    $or: [{ sender: req.user._id }, { receiver: req.user._id }]
  }).sort('-createdAt').populate('sender', 'name username').populate('receiver', 'name username');

  const seen = new Map();
  for (const m of messages) {
    const otherUser = String(m.sender._id) === String(req.user._id) ? m.receiver : m.sender;
    const key = String(otherUser._id);
    if (!seen.has(key)) {
      seen.set(key, {
        user: otherUser,
        lastMessage: m.text,
        lastMessageAt: m.createdAt,
        unread: String(m.receiver._id) === String(req.user._id) && !m.read
      });
    }
  }
  res.json([...seen.values()]);
};
