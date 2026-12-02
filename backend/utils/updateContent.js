require('dotenv').config();
const connectDB = require('../config/db');
const LearningPath = require('../models/LearningPath');
const learningPaths = require('../data/learningPaths');

function applyPathData(existing, data) {
  existing.title = data.title;
  existing.description = data.description;
  existing.category = data.category;
  data.modules.forEach(m => {
    const found = existing.modules.find(x => x.skill === m.skill);
    if (found) found.set(m);
    else existing.modules.push(m);
  });
  return existing;
}

async function run() {
  await connectDB();
  let created = 0;
  let updated = 0;
  for (const data of learningPaths) {
    const existing = await LearningPath.findOne({ targetRole: data.targetRole });
    if (!existing) {
      await LearningPath.create(data);
      created++;
      continue;
    }
    await applyPathData(existing, data).save();
    updated++;
  }
  console.log(`Learning content updated. ${updated} path(s) updated, ${created} created.`);
  process.exit(0);
}

if (require.main === module) {
  run().catch(err => { console.error(err); process.exit(1); });
}

module.exports = { applyPathData };
