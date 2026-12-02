const SKILL_CATEGORIES = {
  Programming: ['Java', 'Python', 'C++', 'C', 'JavaScript', 'TypeScript', 'Go'],
  'Web Development': ['React', 'Node.js', 'HTML', 'CSS', 'Express.js', 'Next.js', 'Angular', 'Vue.js'],
  Database: ['MySQL', 'MongoDB', 'Oracle', 'PostgreSQL', 'Redis'],
  'Data & AI': ['Data Science', 'Machine Learning', 'Deep Learning', 'Data Structures', 'Data Analysis'],
  Mobile: ['Android', 'Flutter', 'React Native', 'Kotlin', 'Swift'],
  'DevOps & Tools': ['Git', 'Docker', 'Kubernetes', 'AWS', 'Linux', 'CI/CD'],
  Design: ['UI/UX', 'Figma', 'Graphic Design'],
  'Soft Skills': ['Communication', 'Public Speaking', 'Resume Writing', 'Interview Preparation']
};

const ROLE_REQUIREMENTS = {
  'Full Stack Developer': ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Git'],
  'Data Scientist': ['Python', 'Data Science', 'Machine Learning', 'Data Analysis', 'Data Structures'],
  'Java Backend Developer': ['Java', 'SQL', 'Data Structures', 'Git', 'MySQL'],
  'Android Developer': ['Kotlin', 'Android', 'Java', 'Git'],
  'DevOps Engineer': ['Linux', 'Docker', 'Kubernetes', 'AWS', 'Git', 'CI/CD']
};

const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const AVAILABILITY_SLOTS = ['Weekday Morning', 'Weekday Afternoon', 'Weekday Evening', 'Weekend Morning', 'Weekend Afternoon', 'Weekend Evening'];

module.exports = { SKILL_CATEGORIES, ROLE_REQUIREMENTS, EXPERIENCE_LEVELS, AVAILABILITY_SLOTS };
