const mongoose = require('mongoose');

const requiredSkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' }
}, { _id: false });

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, default: 'Remote' },
  jobType: { type: String, enum: ['Full Time', 'Part Time', 'Internship', 'Contract'], default: 'Full Time' },
  experience: { type: String, default: '0-1 Years' },

  requiredSkills: [requiredSkillSchema],
  preferredSkills: [{ type: String }],
  education: [{ type: String }],

  relatedRole: { type: String, default: '' }, // maps loosely to ROLE_REQUIREMENTS / LearningPath.targetRole
  description: { type: String, default: '' },
  applicationUrl: { type: String, default: '' },

  active: { type: Boolean, default: true }
}, { timestamps: true });

jobSchema.index({ 'requiredSkills.name': 1 });
jobSchema.index({ location: 1 });
jobSchema.index({ active: 1 });

module.exports = mongoose.model('Job', jobSchema);
