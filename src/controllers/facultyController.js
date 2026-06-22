const FacultyReview = require('../models/FacultyReview');
const Assessment = require('../models/Assessment');

exports.listSubmissions = async (req, res) => {
  // faculty can see all assessments
  const list = await Assessment.find().populate('user').populate('project');
  res.json(list);
};

exports.addComment = async (req, res) => {
  const { assessmentId } = req.params;
  const { comments, status } = req.body;
  try {
    const fr = await FacultyReview.create({ assessment: assessmentId, faculty: req.user.id, comments, status: status || 'pending' });
    res.json(fr);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
