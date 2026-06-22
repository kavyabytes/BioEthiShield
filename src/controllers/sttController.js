const fs = require('fs');
const fetch = require('node-fetch');
const FormData = require('form-data');

exports.transcribe = async (req, res) => {
  try {
    const file = req.files && req.files[0];
    if (!file) return res.status(400).json({ error: 'No file' });
    if (!process.env.OPENAI_API_KEY) {
      // stub
      return res.json({ text: '(stub transcription) Transcribed audio content.' });
    }
    const form = new FormData();
    form.append('file', fs.createReadStream(file.path));
    form.append('model', 'whisper-1');
    const resp = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: form
    });
    const data = await resp.json();
    res.json({ text: data.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
