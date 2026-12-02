

const User = require('../models/User');
const Job = require('../models/Job');
const LearningPath = require('../models/LearningPath');
const LearningProgress = require('../models/LearningProgress');
const { ROLE_REQUIREMENTS } = require('../config/constants');
const { computeJobMatch } = require('../utils/jobRecommendation');
const { computeMatchScore } = require('../utils/matching');

async function buildCareerSummary(user, role) {
  const required = ROLE_REQUIREMENTS[role];
  if (!required) return null;

  const canDo = new Set(user.skillsTeach.map(s => s.name.toLowerCase()));
  const missingSkills = required.filter(s => !canDo.has(s.toLowerCase()));
  const matchPercent = Math.round(((required.length - missingSkills.length) / required.length) * 100);

  const matchingPath = await LearningPath.findOne({ targetRole: role, active: true }).select('-modules.quiz -modules.content');

  const jobs = await Job.find({ active: true });
  const learningProgressDocs = await LearningProgress.find({ userId: user._id }).populate('learningPathId');
  const scoredJobs = jobs
    .map(job => ({ job, ...computeJobMatch(user, job, learningProgressDocs) }))
    .sort((a, b) => b.score - a.score);
  const relevantJobs = scoredJobs.filter(j => j.job.relatedRole === role || j.score >= 50);


  const candidates = await User.find({ _id: { $ne: user._id }, isBlocked: false, role: 'student' });
  const scoredMentors = candidates
    .map(c => ({ user: c, ...computeMatchScore(user, c) }))
    .filter(m => m.score > 0 && m.directMatches.some(skill => missingSkills.map(s => s.toLowerCase()).includes(skill)))
    .sort((a, b) => b.score - a.score);

  return {
    role,
    matchPercent,
    missingSkills,
    matchingPath,
    recommendedJobs: relevantJobs.slice(0, 5).map(j => ({ _id: j.job._id, title: j.job.title, company: j.job.company, score: j.score })),
    recommendedJobsCount: relevantJobs.length,
    recommendedMentors: scoredMentors.slice(0, 5).map(m => ({ _id: m.user._id, name: m.user.name, score: m.score, teaches: m.directMatches })),
    recommendedMentorsCount: scoredMentors.length
  };
}

exports.getSummary = async (req, res) => {
  const user = await User.findById(req.user._id);
  const role = req.query.role || user.careerGoal;
  if (!role) return res.status(400).json({ message: 'Set a career goal on your profile, or pass ?role=', availableRoles: Object.keys(ROLE_REQUIREMENTS) });

  const summary = await buildCareerSummary(user, role);
  if (!summary) return res.status(400).json({ message: 'Unknown role', availableRoles: Object.keys(ROLE_REQUIREMENTS) });

  res.json(summary);
};

function detectIntent(message) {
  const m = message.toLowerCase();
  if (/what.*(skill|learn)|missing/.test(m)) return 'missing_skills';
  if (/why.*(no|not).*job|job.*recommend/.test(m)) return 'why_no_jobs';
  if (/what.*learn next|next.*(skill|module|step)/.test(m)) return 'next_step';
  if (/which (career|role)|suit/.test(m)) return 'suggest_role';
  if (/which jobs?.*(apply|should)/.test(m)) return 'which_jobs';
  if (/mentor|peer|who.*teach/.test(m)) return 'mentors';
  return 'summary';
}

exports.ask = async (req, res) => {
  const { message, role: roleOverride } = req.body;
  if (!message || !message.trim()) return res.status(400).json({ message: 'Please type a question.' });

  const user = await User.findById(req.user._id);
  const role = roleOverride || user.careerGoal;

  if (!role) {
    return res.json({
      reply: "I don't see a career goal on your profile yet. Head to your Profile page and choose a target role — then I can analyze your skill gap, suggest a learning path, and recommend jobs and mentors.",
      intent: 'needs_role'
    });
  }

  const summary = await buildCareerSummary(user, role);
  if (!summary) {
    return res.json({ reply: `I don't have data for "${role}" yet. Available roles: ${Object.keys(ROLE_REQUIREMENTS).join(', ')}.`, intent: 'unknown_role' });
  }

  const intent = detectIntent(message);
  let reply = '';

  switch (intent) {
    case 'missing_skills':
      reply = summary.missingSkills.length
        ? `For ${role}, you're missing: ${summary.missingSkills.join(', ')}. Your current profile matches about ${summary.matchPercent}% of the requirements.`
        : `You already have all the core skills listed for ${role}! Consider polishing preferred/bonus skills on individual job postings to push your match score even higher.`;
      break;
    case 'next_step':
      reply = summary.matchingPath
        ? `Based on your skill gap, I'd start with the "${summary.matchingPath.title}" learning path — it's built specifically around the skills you're missing for ${role}.`
        : `There isn't a structured learning path for ${role} yet, but focus on: ${summary.missingSkills.slice(0, 3).join(', ') || 'polishing your existing skills'}.`;
      break;
    case 'why_no_jobs':
      reply = summary.recommendedJobsCount > 0
        ? `You actually have ${summary.recommendedJobsCount} job(s) matching ${role} right now — check the Job Recommendations page. If the scores feel low, it's usually because of missing skills: ${summary.missingSkills.join(', ') || 'none — your profile looks complete!'}`
        : `I don't see strong job matches for ${role} yet. That's usually because ${summary.missingSkills.length ? `you're missing: ${summary.missingSkills.join(', ')}` : 'there simply aren\'t matching jobs posted yet — check back soon'}.`;
      break;
    case 'suggest_role':
      reply = `Based on your career goal, ${role} is your target with a ${summary.matchPercent}% skill match. If you'd like to compare against a different role, tell me which one, or update your Career Goal on the Profile page.`;
      break;
    case 'which_jobs':
      reply = summary.recommendedJobs.length
        ? `Here are your top matches for ${role}: ${summary.recommendedJobs.map(j => `${j.title} at ${j.company} (${j.score}%)`).join('; ')}.`
        : `No strong job matches yet for ${role}. Closing your skill gap (${summary.missingSkills.join(', ') || 'none left!'}) should unlock more.`;
      break;
    case 'mentors':
      reply = summary.recommendedMentors.length
        ? `These peers can teach you skills you're missing for ${role}: ${summary.recommendedMentors.map(m => `${m.name} (${m.score}% match, teaches ${m.teaches.join(', ')})`).join('; ')}.`
        : `I couldn't find a peer who teaches your missing skills (${summary.missingSkills.join(', ') || 'none left!'}) right now — try the Search page directly.`;
      break;
    default:
      reply = `Your profile currently matches about ${summary.matchPercent}% of ${role} requirements.` +
        (summary.missingSkills.length ? ` Missing: ${summary.missingSkills.join(', ')}.` : ' You have all the core required skills!') +
        (summary.matchingPath ? ` I recommend the "${summary.matchingPath.title}" learning path.` : '') +
        ` I found ${summary.recommendedJobsCount} matching job(s) and ${summary.recommendedMentorsCount} peer mentor(s) who can help.`;
  }

  res.json({ reply, intent, summary });
};
