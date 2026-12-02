

const Notification = require('../models/Notification');

async function notify({ userId, type, title, message = '', link = '' }) {
  try {
    await Notification.create({ userId, type, title, message, link });
  } catch (err) {
    console.error('Failed to create notification:', err.message);
  }
}

module.exports = { notify };
