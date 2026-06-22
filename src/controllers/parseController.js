const { extract } = require('../utils/parserService');

exports.parseFile = async (req, res) => {
  try {
    const files = req.files || [];
    const outputs = [];
    for (const f of files) {
      const text = await extract(f.path, f.mimetype);
      outputs.push({ originalname: f.originalname, mimetype: f.mimetype, text });
    }
    res.json({ results: outputs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
