const Notification = require('../models/Notification');

exports.list = async (req, res) => {
  const { unreadOnly } = req.query;
  const query = { userId: req.user._id };
  if (unreadOnly === 'true') query.read = false;
  const notifications = await Notification.find(query).sort('-createdAt').limit(50);
  const unreadCount = await Notification.countDocuments({ userId: req.user._id, read: false });
  res.json({ notifications, unreadCount });
};

exports.markRead = async (req, res) => {
  const notif = await Notification.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { read: true },
    { new: true }
  );
  if (!notif) return res.status(404).json({ message: 'Notification not found' });
  res.json(notif);
};

exports.markAllRead = async (req, res) => {
  await Notification.updateMany({ userId: req.user._id, read: false }, { read: true });
  res.json({ message: 'All notifications marked as read' });
};

exports.remove = async (req, res) => {
  await Notification.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  res.json({ message: 'Notification removed' });
};
