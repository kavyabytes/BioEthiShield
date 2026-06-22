const PDFDocument = require('pdfkit');
const Assessment = require('../models/Assessment');
const RiskReport = require('../models/RiskReport');

exports.generatePDF = async (req, res) => {
  try {
    const assessment = await Assessment.findById(req.params.id).populate('user').populate('project');
    if (!assessment) return res.status(404).json({ error: 'Not found' });
    const report = await RiskReport.findOne({ assessment: assessment._id });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=assessment-${assessment._id}.pdf`);

    const doc = new PDFDocument();
    doc.pipe(res);
    doc.fontSize(18).text('BioEthiShield Assessment Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Title: ${assessment.title || 'Untitled'}`);
    doc.text(`Owner: ${assessment.user?.name || 'Unknown'}`);
    doc.text(`Project: ${assessment.project?.title || 'N/A'}`);
    doc.moveDown();
    doc.text('Overall:');
    doc.text(JSON.stringify(report?.overall || assessment.results?.overall || {}, null, 2));
    doc.moveDown();
    doc.text('Scores:');
    doc.text(JSON.stringify(report?.scores || assessment.results?.scores || {}, null, 2));
    doc.moveDown();
    doc.text('Highlights:');
    (report?.highlights || assessment.results?.highlights || []).forEach(h => doc.list([h]));
    doc.end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
