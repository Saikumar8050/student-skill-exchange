const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const User = require('../models/User');
const { isValidEmail, isValidMobile, isStrongPassword, passwordStrengthReport } = require('../utils/validators');
const { sendEmail } = require('../utils/email');
const { resetPasswordTemplate, welcomeTemplate } = require('../utils/emailTemplates');

const genToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

const publicUser = (user) => ({
  _id: user._id, name: user.name, username: user.username, email: user.email,
  mobileNumber: user.mobileNumber, role: user.role
});

exports.register = async (req, res) => {
  try {
    const { name, username, email, mobileNumber, password, confirmPassword, college, course, year } = req.body;

    if (!name || !username || !email || !mobileNumber || !password) {
      return res.status(400).json({ message: 'Name, username, email, mobile number and password are required' });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }
    if (!isValidMobile(mobileNumber)) {
      return res.status(400).json({ message: 'Please provide a valid 10-digit mobile number' });
    }
    if (!isStrongPassword(password)) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number and a special character'
      });
    }
    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    const existing = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { username: username.toLowerCase() }, { mobileNumber }]
    });
    if (existing) return res.status(409).json({ message: 'Email, username or mobile number already in use' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = await User.create({
      name, username, email, mobileNumber, password: hashed, college, course, year
    });

    sendEmail({ to: user.email, subject: 'Welcome to Student Skill Exchange', html: welcomeTemplate({ name: user.name }) })
      .catch(err => console.error('Welcome email failed:', err.message));

    res.status(201).json({ ...publicUser(user), token: genToken(user._id) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body;
    if (!emailOrUsername || !password) return res.status(400).json({ message: 'Please provide credentials' });

    const user = await User.findOne({
      $or: [{ email: emailOrUsername.toLowerCase() }, { username: emailOrUsername.toLowerCase() }]
    });

    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    if (user.isBlocked) return res.status(403).json({ message: 'Your account has been blocked by admin' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    res.json({ ...publicUser(user), token: genToken(user._id) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.me = async (req, res) => {
  res.json(req.user);
};

exports.passwordStrength = async (req, res) => {
  res.json(passwordStrengthReport(req.query.password || ''));
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const genericResponse = { message: 'If an account exists for that email, a password reset link has been sent.' };
    if (!email || !isValidEmail(email)) return res.json(genericResponse);

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.json(genericResponse);

    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;
    await user.save();

    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    const resetUrl = `${clientUrl}/reset-password/${rawToken}`;

    await sendEmail({
      to: user.email,
      subject: 'Reset your Student Skill Exchange password',
      html: resetPasswordTemplate({ name: user.name, resetUrl })
    });

    res.json(genericResponse);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password, confirmPassword } = req.body;

    if (!isStrongPassword(password)) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number and a special character'
      });
    }
    if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match' });

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }
    });
    if (!user) return res.status(400).json({ message: 'This reset link is invalid or has expired. Please request a new one.' });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    res.json({ message: 'Password reset successfully. You can now log in with your new password.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
