

const LEVEL_RANK = { Beginner: 1, Intermediate: 2, Advanced: 3 };

function computeMatchScore(userA, userB) {
  const aTeach = userA.skillsTeach.map(s => s.name.toLowerCase());
  const aLearn = userA.skillsLearn.map(s => s.name.toLowerCase());
  const bTeach = userB.skillsTeach.map(s => s.name.toLowerCase());
  const bLearn = userB.skillsLearn.map(s => s.name.toLowerCase());


  const directMatches = aLearn.filter(s => bTeach.includes(s));
  const skillMatchScore = aLearn.length ? (directMatches.length / aLearn.length) * 40 : 0;


  const reciprocalMatches = bLearn.filter(s => aTeach.includes(s));
  const reciprocityScore = bLearn.length ? (reciprocalMatches.length / bLearn.length) * 25 : (reciprocalMatches.length ? 25 : 0);


  let expScore = 0;
  if (directMatches.length) {
    const diffs = directMatches.map(skillName => {
      const bSkill = userB.skillsTeach.find(s => s.name.toLowerCase() === skillName);
      const aSkill = userA.skillsLearn.find(s => s.name.toLowerCase() === skillName);
      const bRank = LEVEL_RANK[bSkill?.level] || 1;
      const aRank = LEVEL_RANK[aSkill?.level] || 1;

      return bRank >= aRank ? 1 : 0.5;
    });
    expScore = (diffs.reduce((a, b) => a + b, 0) / diffs.length) * 15;
  }


  const aAvail = userA.availability || [];
  const bAvail = userB.availability || [];
  const overlap = aAvail.filter(a => bAvail.includes(a));
  const availScore = aAvail.length && bAvail.length ? (overlap.length / Math.max(aAvail.length, 1)) * 10 : 0;


  const ratingScore = userB.ratingCount > 0 ? (userB.ratingAvg / 5) * 5 : 2.5;


  const aLearnCats = new Set(userA.skillsLearn.map(s => s.category));
  const bTeachCats = new Set(userB.skillsTeach.map(s => s.category));
  const sharedCats = [...aLearnCats].filter(c => bTeachCats.has(c));
  const interestScore = aLearnCats.size ? (sharedCats.length / aLearnCats.size) * 5 : 0;

  const total = skillMatchScore + reciprocityScore + expScore + availScore + ratingScore + interestScore;

  return {
    score: Math.round(Math.min(total, 100)),
    directMatches,
    reciprocalMatches
  };
}

module.exports = { computeMatchScore };
