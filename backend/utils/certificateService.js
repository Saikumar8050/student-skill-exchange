const crypto = require('crypto');
const Certificate = require('../models/Certificate');

async function issueCertificate({ userId, learningPath }) {
  const existing = await Certificate.findOne({ userId, learningPathId: learningPath._id });
  if (existing) return existing;

  const year = new Date().getFullYear();
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  const certificateId = `SE-${year}-${randomPart}`;

  const skills = [...new Set(learningPath.modules.map(m => m.skill))];

  return Certificate.create({
    userId,
    learningPathId: learningPath._id,
    title: learningPath.title,
    skills,
    certificateId
  });
}

module.exports = { issueCertificate };
