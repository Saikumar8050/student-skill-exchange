const Certificate = require('../models/Certificate');
const { renderCertificatePDF } = require('../utils/pdfRenderer');

exports.myCertificates = async (req, res) => {
  const certs = await Certificate.find({ userId: req.user._id }).sort('-issuedAt');
  res.json(certs);
};

exports.getCertificate = async (req, res) => {
  const cert = await Certificate.findById(req.params.id);
  if (!cert) return res.status(404).json({ message: 'Certificate not found' });
  if (String(cert.userId) !== String(req.user._id)) return res.status(403).json({ message: 'Not authorized' });
  res.json(cert);
};

exports.downloadCertificate = async (req, res) => {
  const cert = await Certificate.findById(req.params.id);
  if (!cert) return res.status(404).json({ message: 'Certificate not found' });
  if (String(cert.userId) !== String(req.user._id)) return res.status(403).json({ message: 'Not authorized' });

  renderCertificatePDF(res, {
    studentName: req.user.name,
    title: cert.title,
    skills: cert.skills,
    certificateId: cert.certificateId,
    issuedAt: cert.issuedAt
  });
};
