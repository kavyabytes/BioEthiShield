const mongoose = require('mongoose');

const RiskReportSchema = new mongoose.Schema({
  assessment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assessment', required: true },
  scores: { type: Object, default: {} },
  overall: { type: Object, default: {} },
  highlights: { type: [String], default: [] },
  summary: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RiskReport', RiskReportSchema);
