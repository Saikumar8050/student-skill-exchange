

const LEVEL_RANK = { Beginner: 1, Intermediate: 2, Advanced: 3 };

function computeJobMatch(user, job, learningProgressDocs = []) {
  const userSkillMap = new Map();
  [...user.skillsTeach, ...user.skillsLearn].forEach(s => {

    if (!userSkillMap.has(s.name.toLowerCase())) userSkillMap.set(s.name.toLowerCase(), s.level);
  });

  const required = job.requiredSkills || [];
  let matchedSkills = [];
  let missingSkills = [];
  let skillPoints = 0;

  required.forEach(reqSkill => {
    const userLevel = userSkillMap.get(reqSkill.name.toLowerCase());
    if (userLevel) {
      matchedSkills.push(reqSkill.name);
      const userRank = LEVEL_RANK[userLevel] || 1;
      const reqRank = LEVEL_RANK[reqSkill.level] || 1;
      skillPoints += userRank >= reqRank ? 1 : 0.6;
    } else {
      missingSkills.push(reqSkill.name);
    }
  });
  const skillScore = required.length ? (skillPoints / required.length) * 50 : 25;

  let progressScore = 0;
  if (missingSkills.length && learningProgressDocs.length) {
    const relevantProgressValues = [];
    missingSkills.forEach(skillName => {
      learningProgressDocs.forEach(progressDoc => {
        const path = progressDoc.learningPathId;
        if (!path) return;
        const moduleForSkill = path.modules?.find(m => m.skill.toLowerCase() === skillName.toLowerCase());
        if (moduleForSkill) {
          const moduleProgress = progressDoc.modules.find(m => String(m.moduleId) === String(moduleForSkill._id));
          if (moduleProgress) relevantProgressValues.push(moduleProgress.progress);
        }
      });
    });
    if (relevantProgressValues.length) {
      const avgProgress = relevantProgressValues.reduce((a, b) => a + b, 0) / relevantProgressValues.length;
      progressScore = (avgProgress / 100) * 20;
    }
  } else if (!missingSkills.length) {
    progressScore = 20;
  }

  const experienceScore = /0-1|fresher|entry|intern/i.test(job.experience || '') ? 10 : 6;

  const educationScore = !job.education?.length || job.education.some(e => (user.course || '').toLowerCase().includes(e.toLowerCase()))
    ? 10 : 4;

  const interestScore = user.careerGoal && job.relatedRole && user.careerGoal.toLowerCase() === job.relatedRole.toLowerCase()
    ? 10 : (job.preferredSkills || []).some(s => userSkillMap.has(s.toLowerCase())) ? 6 : 3;

  const total = skillScore + progressScore + experienceScore + educationScore + interestScore;

  let reason = '';
  if (matchedSkills.length) reason = `Strong match on ${matchedSkills.slice(0, 3).join(', ')}`;
  else reason = 'General profile fit based on your course and interests';

  return {
    score: Math.round(Math.min(total, 100)),
    matchedSkills,
    missingSkills,
    reason,
    breakdown: {
      skillScore: Math.round(skillScore),
      progressScore: Math.round(progressScore),
      experienceScore: Math.round(experienceScore),
      educationScore: Math.round(educationScore),
      interestScore: Math.round(interestScore)
    }
  };
}

module.exports = { computeJobMatch };
