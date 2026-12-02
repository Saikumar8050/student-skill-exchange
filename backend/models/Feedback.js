const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  session: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', required: true },
  fromUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  toUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  teachingRating: { type: Number, min: 1, max: 5, required: true },
  communicationRating: { type: Number, min: 1, max: 5, required: true },
  knowledgeRating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String, default: '' }
}, { timestamps: true });

feedbackSchema.virtual('overall').get(function () {
  return ((this.teachingRating + this.communicationRating + this.knowledgeRating) / 3).toFixed(1);
});

module.exports = mongoose.model('Feedback', feedbackSchema);
