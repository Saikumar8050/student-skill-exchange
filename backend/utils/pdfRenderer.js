const PDFDocument = require('pdfkit');

function renderCertificatePDF(res, { studentName, title, skills, certificateId, issuedAt }) {
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${certificateId}.pdf"`);

  const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 40 });
  doc.pipe(res);

  const pageWidth = doc.page.width;
  const pageHeight = doc.page.height;


  doc.rect(20, 20, pageWidth - 40, pageHeight - 40).lineWidth(3).stroke('#4f46e5');
  doc.rect(30, 30, pageWidth - 60, pageHeight - 60).lineWidth(1).stroke('#a5b4fc');

  doc.fontSize(12).fillColor('#6b7280').text('STUDENT SKILL EXCHANGE', 0, 70, { align: 'center' });
  doc.moveDown(0.5);
  doc.fontSize(30).fillColor('#111827').font('Helvetica-Bold').text('Certificate of Completion', { align: 'center' });
  doc.moveDown(1.2);
  doc.fontSize(14).fillColor('#374151').font('Helvetica').text('This certifies that', { align: 'center' });
  doc.moveDown(0.4);
  doc.fontSize(26).fillColor('#4f46e5').font('Helvetica-Bold').text(studentName, { align: 'center' });
  doc.moveDown(0.4);
  doc.fontSize(14).fillColor('#374151').font('Helvetica').text('has successfully completed the learning path', { align: 'center' });
  doc.moveDown(0.4);
  doc.fontSize(20).fillColor('#111827').font('Helvetica-Bold').text(title, { align: 'center' });
  doc.moveDown(0.8);

  doc.fontSize(12).fillColor('#6b7280').font('Helvetica').text(`Skills covered: ${skills.join(', ')}`, { align: 'center' });

  doc.moveDown(2);
  const bottomY = pageHeight - 100;
  doc.fontSize(11).fillColor('#6b7280');
  doc.text(`Certificate ID: ${certificateId}`, 60, bottomY, { align: 'left' });
  doc.text(`Issued: ${new Date(issuedAt).toLocaleDateString()}`, pageWidth - 260, bottomY, { width: 200, align: 'right' });

  doc.end();
}

function renderResumePDF(res, resume) {
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${resume.name.replace(/\s+/g, '_')}_Resume.pdf"`);

  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  doc.pipe(res);

  doc.fontSize(24).fillColor('#111827').font('Helvetica-Bold').text(resume.name.toUpperCase());
  doc.fontSize(11).fillColor('#6b7280').font('Helvetica').text(
    [resume.email, resume.mobileNumber, resume.college].filter(Boolean).join('  |  ')
  );
  doc.moveDown(1);

  const section = (heading) => {
    doc.moveDown(0.6);
    doc.fontSize(13).fillColor('#4f46e5').font('Helvetica-Bold').text(heading.toUpperCase());
    doc.moveTo(50, doc.y + 2).lineTo(doc.page.width - 50, doc.y + 2).strokeColor('#e5e7eb').stroke();
    doc.moveDown(0.4);
    doc.fillColor('#111827').font('Helvetica').fontSize(11);
  };

  if (resume.careerGoal) {
    section('Career Objective');
    doc.text(`Aspiring ${resume.careerGoal} with hands-on experience gained through the Student Skill Exchange platform.`);
  }

  section('Education');
  doc.text(`${resume.course || 'N/A'}${resume.year ? ', Year ' + resume.year : ''}`);
  doc.text(resume.college || '');

  section('Technical Skills');
  doc.text(resume.skillsTeach.map(s => `${s.name} (${s.level})`).join('  |  ') || 'No skills added yet');

  if (resume.skillsLearn?.length) {
    section('Currently Learning');
    doc.text(resume.skillsLearn.map(s => `${s.name} (${s.level})`).join('  |  '));
  }

  if (resume.certificates?.length) {
    section('Certifications');
    resume.certificates.forEach(c => doc.text(`• ${c.title} — Certificate ID: ${c.certificateId}`));
  }

  if (resume.projects?.length) {
    section('Projects');
    resume.projects.forEach(p => doc.text(`• ${p.title} — ${p.description || ''}`));
  }

  section('Achievements');
  doc.text(`${resume.completedSessions} peer sessions completed  |  ${resume.badges.length} badges earned  |  Level ${resume.level} (${resume.points} XP)`);

  doc.end();
}

module.exports = { renderCertificatePDF, renderResumePDF };
