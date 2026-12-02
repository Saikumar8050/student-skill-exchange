const JobApplication = require('../models/JobApplication');
const Job = require('../models/Job');

exports.applyToJob = async (req, res) => {
  try {
    const { jobId, status } = req.body;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    let application = await JobApplication.findOne({ userId: req.user._id, jobId });
    if (application) {
      application.status = status || 'Applied';
      application.appliedDate = new Date();
      await application.save();
    } else {
      application = await JobApplication.create({ userId: req.user._id, jobId, status: status || 'Applied' });
    }
    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.myApplications = async (req, res) => {
  const applications = await JobApplication.find({ userId: req.user._id }).populate('jobId').sort('-appliedDate');
  res.json(applications.filter(a => a.jobId));
};

exports.updateApplication = async (req, res) => {
  const { status, interviewDate, notes } = req.body;
  const application = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
  if (!application) return res.status(404).json({ message: 'Application not found' });

  if (status) application.status = status;
  if (interviewDate !== undefined) application.interviewDate = interviewDate;
  if (notes !== undefined) application.notes = notes;
  await application.save();
  res.json(application);
};

exports.deleteApplication = async (req, res) => {
  await JobApplication.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  res.json({ message: 'Application removed' });
};
