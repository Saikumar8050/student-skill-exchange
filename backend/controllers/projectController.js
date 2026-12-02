const Project = require('../models/Project');
const User = require('../models/User');
const { notify } = require('../utils/notify');
const { POINTS } = require('../utils/gamification');

exports.createProject = async (req, res) => {
  try {
    const { title, description, requiredSkills, teamSize } = req.body;
    if (!title) return res.status(400).json({ message: 'Project title is required' });

    const project = await Project.create({
      title, description, requiredSkills: requiredSkills || [], teamSize: teamSize || 4,
      creator: req.user._id,
      members: [{ user: req.user._id, role: 'Creator', status: 'accepted', joinedAt: new Date() }]
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listProjects = async (req, res) => {
  const { skill, status } = req.query;
  const query = {};
  if (skill) query.requiredSkills = { $regex: skill, $options: 'i' };
  if (status) query.status = status;
  const projects = await Project.find(query).populate('creator', 'name username').sort('-createdAt').limit(50);
  res.json(projects);
};

exports.myProjects = async (req, res) => {
  const projects = await Project.find({
    $or: [{ creator: req.user._id }, { members: { $elemMatch: { user: req.user._id, status: 'accepted' } } }]
  }).populate('creator', 'name username').populate('members.user', 'name username').sort('-createdAt');
  res.json(projects);
};

exports.getProject = async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('creator', 'name username')
    .populate('members.user', 'name username skillsTeach')
    .populate('tasks.assignedTo', 'name username');
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

const acceptedCount = (project) => project.members.filter(m => m.status === 'accepted').length;

exports.requestToJoin = async (req, res) => {
  const { role } = req.body;
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (project.status !== 'open') return res.status(400).json({ message: 'This project is not accepting new members' });
  if (acceptedCount(project) >= project.teamSize) return res.status(400).json({ message: 'Team is already full' });

  const already = project.members.find(m => String(m.user) === String(req.user._id));
  if (already) return res.status(409).json({ message: `You already have a ${already.status} request for this project` });

  project.members.push({ user: req.user._id, role: role || 'Member', status: 'pending' });
  await project.save();

  await notify({
    userId: project.creator,
    type: 'project',
    title: `${req.user.name} wants to join ${project.title}`,
    message: `Requested role: ${role || 'Member'}`,
    link: `/projects/${project._id}`
  });

  res.status(201).json(project);
};

exports.respondToJoinRequest = async (req, res) => {
  const { action } = req.body;
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (String(project.creator) !== String(req.user._id)) return res.status(403).json({ message: 'Only the project creator can manage members' });

  const member = project.members.find(m => String(m.user) === String(req.params.userId));
  if (!member) return res.status(404).json({ message: 'Membership request not found' });
  if (member.status !== 'pending') return res.status(400).json({ message: 'This request was already handled' });

  if (action === 'accept') {
    if (acceptedCount(project) >= project.teamSize) return res.status(400).json({ message: 'Team is already full' });
    member.status = 'accepted';
    member.joinedAt = new Date();
    if (acceptedCount(project) >= project.teamSize) project.status = 'in_progress';
  } else {
    member.status = 'rejected';
  }
  await project.save();

  await notify({
    userId: req.params.userId,
    type: 'project',
    title: action === 'accept' ? `You joined ${project.title}!` : `Your request to join ${project.title} was declined`,
    link: `/projects/${project._id}`
  });

  res.json(project);
};

exports.addTask = async (req, res) => {
  const { title, assignedTo } = req.body;
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  const isMember = project.members.some(m => String(m.user) === String(req.user._id) && m.status === 'accepted');
  if (!isMember) return res.status(403).json({ message: 'Only team members can add tasks' });

  project.tasks.push({ title, assignedTo: assignedTo || null });
  await project.save();

  if (assignedTo) {
    await notify({ userId: assignedTo, type: 'project', title: `New task assigned in ${project.title}`, message: title, link: `/projects/${project._id}` });
  }

  res.status(201).json(project);
};

exports.updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  const isMember = project.members.some(m => String(m.user) === String(req.user._id) && m.status === 'accepted');
  if (!isMember) return res.status(403).json({ message: 'Only team members can update tasks' });

  const task = project.tasks.id(req.params.taskId);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  task.status = status;
  await project.save();
  res.json(project);
};

exports.completeProject = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (String(project.creator) !== String(req.user._id)) return res.status(403).json({ message: 'Only the project creator can complete the project' });

  project.status = 'completed';
  await project.save();

  const acceptedMembers = project.members.filter(m => m.status === 'accepted');
  await Promise.all(acceptedMembers.map(async (m) => {
    await User.findByIdAndUpdate(m.user, { $inc: { points: POINTS.COMPLETE_PROJECT }, $addToSet: { badges: `Completed project: ${project.title}` } });
    await notify({ userId: m.user, type: 'project', title: `🎉 Project completed: ${project.title}`, message: `+${POINTS.COMPLETE_PROJECT} XP earned.`, link: `/projects/${project._id}` });
  }));

  res.json(project);
};
