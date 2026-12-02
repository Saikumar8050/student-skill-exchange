const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, default: 'Member' },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  joinedAt: { type: Date, default: null }
}, { _id: false });

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  status: { type: String, enum: ['todo', 'in_progress', 'done'], default: 'todo' },
  createdAt: { type: Date, default: Date.now }
});

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  requiredSkills: [{ type: String }],
  teamSize: { type: Number, default: 4 },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [memberSchema],
  tasks: [taskSchema],
  status: { type: String, enum: ['open', 'in_progress', 'completed'], default: 'open' }
}, { timestamps: true });

projectSchema.index({ requiredSkills: 1 });
projectSchema.index({ status: 1 });

module.exports = mongoose.model('Project', projectSchema);
