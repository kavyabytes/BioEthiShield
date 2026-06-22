const fs = require('fs');

let pdfParse = null;
let mammoth = null;
try { pdfParse = require('pdf-parse'); } catch (e) { }
try { mammoth = require('mammoth'); } catch (e) { }

exports.extract = async (filePath, mimetype) => {
  const buffer = fs.readFileSync(filePath);
  try {
    if (mimetype === 'application/pdf' && pdfParse) {
      const data = await pdfParse(buffer);
      return data.text;
    }
    if ((mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || filePath.endsWith('.docx')) && mammoth) {
      const res = await mammoth.extractRawText({ buffer });
      return res.value;
    }
    // Add more parsers as needed
  } catch (err) {
    console.warn('Parser error', err.message);
  }
  // fallback stub
  return `(stub extracted text for ${mimetype || filePath})`;
};
