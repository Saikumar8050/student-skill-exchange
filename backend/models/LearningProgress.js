const mongoose = require('mongoose');

const moduleProgressSchema = new mongoose.Schema({
  moduleId: { type: mongoose.Schema.Types.ObjectId, required: true },
  status: { type: String, enum: ['locked', 'in_progress', 'completed'], default: 'locked' },
  progress: { type: Number, default: 0 },
  score: { type: Number, default: null },
  startedAt: { type: Date, default: null },
  completedAt: { type: Date, default: null }
}, { _id: false });

const learningProgressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  learningPathId: { type: mongoose.Schema.Types.ObjectId, ref: 'LearningPath', required: true },
  modules: [moduleProgressSchema],
  overallProgress: { type: Number, default: 0 },
  startedAt: { type: Date, default: Date.now },
  lastAccessedAt: { type: Date, default: Date.now },
  completedAt: { type: Date, default: null }
}, { timestamps: true });

learningProgressSchema.index({ userId: 1, learningPathId: 1 }, { unique: true });

module.exports = mongoose.model('LearningProgress', learningProgressSchema);
