const mongoose = require('mongoose');

const skillEntrySchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: 'Other' },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  verified: { type: Boolean, default: false },
  assessmentScore: { type: Number, default: null }
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  username: { type: String, required: true, unique: true, trim: true, lowercase: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  mobileNumber: { type: String, required: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },

  college: { type: String, default: '' },
  course: { type: String, default: '' },
  year: { type: String, default: '' },
  bio: { type: String, default: '' },
  profileImage: { type: String, default: '' },

  skillsTeach: [skillEntrySchema],
  skillsLearn: [skillEntrySchema],

  availability: [{ type: String }],

  careerGoal: { type: String, default: '' },

  points: { type: Number, default: 0 },
  badges: [{ type: String }],

  ratingAvg: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  completedSessions: { type: Number, default: 0 },

  isBlocked: { type: Boolean, default: false },
  isVerified: { type: Boolean, default: true }, // simplified email verification (see auth notes)

  profileCompletion: { type: Number, default: 20 },

  resetPasswordToken: { type: String, default: null },
  resetPasswordExpires: { type: Date, default: null }
}, { timestamps: true });

userSchema.methods.computeProfileCompletion = function () {
  let score = 0;
  if (this.name) score += 10;
  if (this.college) score += 10;
  if (this.course) score += 10;
  if (this.bio) score += 10;
  if (this.skillsTeach && this.skillsTeach.length) score += 25;
  if (this.skillsLearn && this.skillsLearn.length) score += 25;
  if (this.availability && this.availability.length) score += 10;
  return Math.min(score, 100);
};

module.exports = mongoose.model('User', userSchema);
