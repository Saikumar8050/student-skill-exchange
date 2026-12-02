const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: {
    type: String,
    enum: ['request', 'session', 'message', 'job', 'learning', 'assessment', 'project', 'certificate', 'system'],
    default: 'system'
  },
  title: { type: String, required: true },
  message: { type: String, default: '' },
  link: { type: String, default: '' }, // frontend route to navigate to on click
  read: { type: Boolean, default: false }
}, { timestamps: true });

notificationSchema.index({ userId: 1, read: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);
