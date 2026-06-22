const Assessment = require('../models/Assessment');
const RiskReport = require('../models/RiskReport');
const riskEngine = require('../utils/riskEngine');
const llm = require('../utils/llm');

exports.createAssessment = async (req, res) => {
  const { projectId, title, inputText } = req.body;
  try {
    const assessment = await Assessment.create({ project: projectId, user: req.user.id, title, inputText });
    // Try LLM-based analysis first, fall back to local risk engine
    let report = null;
    if (process.env.OPENAI_API_KEY) {
      const llmRes = await llm.analyzeWithLLM(inputText || '');
      if (llmRes) {
        // if LLM returned structured JSON, convert to expected shape
        if (llmRes.scores && llmRes.overall) {
          report = { scores: llmRes.scores, overall: llmRes.overall, highlights: llmRes.highlights || [], summary: llmRes.summary || '' };
        } else {
          report = { scores: {}, overall: { percentage: 0, level: 'Unknown' }, highlights: [], summary: llmRes.text || '' };
        }
      }
    }
    if (!report) {
      report = riskEngine.analyze(inputText || '');
    }
    const rr = await RiskReport.create({ assessment: assessment._id, scores: report.scores, overall: report.overall, highlights: report.highlights });
    assessment.results = { reportId: rr._id, ...report };
    await assessment.save();
    res.json({ assessment, report: report });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listAssessments = async (req, res) => {
  const list = await Assessment.find({ user: req.user.id }).populate('project');
  res.json(list);
};

exports.getAssessment = async (req, res) => {
  const a = await Assessment.findById(req.params.id).populate('project');
  if (!a) return res.status(404).json({ error: 'Not found' });
  res.json(a);
};
