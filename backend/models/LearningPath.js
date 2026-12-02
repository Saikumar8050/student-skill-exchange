const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  skill: { type: String, required: true }, // maps to a skill name, e.g. "React"
  order: { type: Number, required: true },
  estimatedHours: { type: Number, default: 5 },

  objectives: [{ type: String }],
  videoUrl: { type: String, default: '' },
  referenceUrl: { type: String, default: '' },
  practiceTask: { type: String, default: '' },

  content: [{
    heading: { type: String, required: true },
    body: { type: String, default: '' },
    code: { type: String, default: '' }
  }],

  quiz: [{
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctIndex: { type: Number, required: true }
  }],
  passMarkPercent: { type: Number, default: 60 }
}, { _id: true });

const learningPathSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'Web Development' },
  targetRole: { type: String, required: true },
  modules: [moduleSchema],
  active: { type: Boolean, default: true }
}, { timestamps: true });

learningPathSchema.index({ targetRole: 1 });
learningPathSchema.index({ category: 1 });

module.exports = mongoose.model('LearningPath', learningPathSchema);
