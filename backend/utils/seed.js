require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const LearningPath = require('../models/LearningPath');
const LearningProgress = require('../models/LearningProgress');
const Job = require('../models/Job');
const learningPaths = require('../data/learningPaths');
const Project = require('../models/Project');
const Certificate = require('../models/Certificate');

async function seed() {
  await connectDB();

  await Promise.all([
    User.deleteMany({ email: { $in: ['admin@skillexchange.com', 'rahul@example.com', 'amit@example.com'] } }),
    LearningPath.deleteMany({}),
    Job.deleteMany({}),
    Project.deleteMany({}),
    Certificate.deleteMany({})
  ]);

  const passwordHash = await bcrypt.hash('Password123', 10);

  const admin = await User.create({
    name: 'Admin', username: 'admin', email: 'admin@skillexchange.com', mobileNumber: '9000000000',
    password: passwordHash, role: 'admin'
  });

  const rahul = await User.create({
    name: 'Rahul Kumar', username: 'rahul', email: 'rahul@example.com', mobileNumber: '9876543210', password: passwordHash,
    college: 'ABC College', course: 'MCA', year: '2', careerGoal: 'Full Stack Developer',
    points: 180, badges: ['First Skill Exchange'],
    skillsTeach: [{ name: 'Java', category: 'Programming', level: 'Intermediate' }, { name: 'SQL', category: 'Database', level: 'Advanced' }, { name: 'HTML', category: 'Web Development', level: 'Advanced' }, { name: 'CSS', category: 'Web Development', level: 'Intermediate' }],
    skillsLearn: [{ name: 'Python', category: 'Programming', level: 'Beginner' }, { name: 'Data Science', category: 'Data & AI', level: 'Beginner' }, { name: 'JavaScript', category: 'Programming', level: 'Beginner' }],
    availability: ['Weekday Evening', 'Weekend Morning']
  });

  const amit = await User.create({
    name: 'Amit Sharma', username: 'amit', email: 'amit@example.com', mobileNumber: '9123456780', password: passwordHash,
    college: 'XYZ College', course: 'BTech', year: '3', careerGoal: 'Data Scientist', points: 90,
    skillsTeach: [{ name: 'Python', category: 'Programming', level: 'Advanced' }, { name: 'Data Science', category: 'Data & AI', level: 'Advanced' }],
    skillsLearn: [{ name: 'Java', category: 'Programming', level: 'Beginner' }],
    availability: ['Weekday Evening']
  });

  const createdPaths = {};
  for (const data of learningPaths) {
    createdPaths[data.targetRole] = await LearningPath.create(data);
  }
  const fullStackPath = createdPaths['Full Stack Developer'];
  const dataSciPath = createdPaths['Data Scientist'];

  const rahulProgress = await LearningProgress.create({
    userId: rahul._id,
    learningPathId: fullStackPath._id,
    modules: fullStackPath.modules
      .sort((a, b) => a.order - b.order)
      .map((m, idx) => ({
        moduleId: m._id,
        status: idx === 0 ? 'completed' : idx === 1 ? 'in_progress' : 'locked',
        progress: idx === 0 ? 100 : idx === 1 ? 55 : 0,
        completedAt: idx === 0 ? new Date() : null
      })),
    overallProgress: 26
  });

  await Job.create([
    {
      title: 'Junior Java Developer', company: 'ABC Technologies', location: 'Hyderabad', jobType: 'Full Time', experience: '0-1 Years',
      requiredSkills: [{ name: 'Java', level: 'Intermediate' }, { name: 'SQL', level: 'Intermediate' }, { name: 'Git', level: 'Beginner' }],
      preferredSkills: ['Spring Boot', 'REST API'], education: ['MCA', 'BCA', 'B.Tech'],
      relatedRole: 'Java Backend Developer',
      description: 'Work on backend services for enterprise applications using Java and SQL.',
      applicationUrl: 'https://example.com/careers/junior-java-developer'
    },
    {
      title: 'Frontend Developer', company: 'PixelCraft Studios', location: 'Remote', jobType: 'Full Time', experience: '0-1 Years',
      requiredSkills: [{ name: 'HTML', level: 'Intermediate' }, { name: 'CSS', level: 'Intermediate' }, { name: 'JavaScript', level: 'Intermediate' }],
      preferredSkills: ['React', 'TypeScript'], education: ['MCA', 'BCA', 'B.Tech'],
      relatedRole: 'Full Stack Developer',
      description: 'Build responsive, accessible web interfaces for client products.',
      applicationUrl: 'https://example.com/careers/frontend-developer'
    },
    {
      title: 'Junior Full Stack Developer', company: 'CodeNova Labs', location: 'Bengaluru', jobType: 'Full Time', experience: '0-1 Years',
      requiredSkills: [{ name: 'JavaScript', level: 'Intermediate' }, { name: 'React', level: 'Beginner' }, { name: 'Node.js', level: 'Beginner' }, { name: 'MongoDB', level: 'Beginner' }],
      preferredSkills: ['Git', 'Express.js'], education: ['MCA', 'B.Tech'],
      relatedRole: 'Full Stack Developer',
      description: 'Join our small product team building full stack MERN applications end-to-end.',
      applicationUrl: 'https://example.com/careers/junior-full-stack-developer'
    },
    {
      title: 'Junior Data Analyst', company: 'InsightWorks', location: 'Pune', jobType: 'Full Time', experience: '0-1 Years',
      requiredSkills: [{ name: 'Python', level: 'Intermediate' }, { name: 'Data Analysis', level: 'Intermediate' }],
      preferredSkills: ['Data Science', 'SQL'], education: ['MCA', 'BSc', 'B.Tech'],
      relatedRole: 'Data Scientist',
      description: 'Analyze business datasets and build reporting dashboards.',
      applicationUrl: 'https://example.com/careers/junior-data-analyst'
    },
    {
      title: 'DevOps Trainee', company: 'CloudBridge Systems', location: 'Remote', jobType: 'Internship', experience: '0-1 Years',
      requiredSkills: [{ name: 'Linux', level: 'Beginner' }, { name: 'Git', level: 'Beginner' }],
      preferredSkills: ['Docker', 'AWS', 'CI/CD'], education: ['MCA', 'B.Tech'],
      relatedRole: 'DevOps Engineer',
      description: 'Learn and assist with CI/CD pipelines and cloud infrastructure.',
      applicationUrl: 'https://example.com/careers/devops-trainee'
    }
  ]);

  await Project.create({
    title: 'Smart Campus Platform',
    description: 'A campus-wide portal for events, attendance, and announcements.',
    requiredSkills: ['React', 'Node.js', 'MongoDB', 'UI/UX'],
    teamSize: 5,
    creator: amit._id,
    members: [
      { user: amit._id, role: 'Creator', status: 'accepted', joinedAt: new Date() },
      { user: rahul._id, role: 'Backend Developer', status: 'pending' }
    ],
    tasks: [
      { title: 'Design database schema', assignedTo: amit._id, status: 'in_progress' },
      { title: 'Build login page UI', status: 'todo' }
    ],
    status: 'open'
  });

  await Certificate.create({
    userId: amit._id,
    learningPathId: dataSciPath._id,
    title: dataSciPath.title,
    skills: [...new Set(dataSciPath.modules.map(m => m.skill))],
    certificateId: 'SE-2026-DEMO01'
  });

  console.log('Seed data created:');
  console.log('  admin@skillexchange.com / Password123 (admin)');
  console.log('  rahul@example.com / Password123 (student — has a Full Stack Developer learning path in progress, pending request to join Amit\'s project)');
  console.log('  amit@example.com / Password123 (student — created "Smart Campus Platform" project, already has a Data Scientist certificate)');
  console.log('  3 learning paths, 5 sample jobs, 1 sample project, and 1 sample certificate created.');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
