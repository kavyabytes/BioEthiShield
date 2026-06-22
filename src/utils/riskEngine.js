// Simple risk engine stub. Replace with AI/ML model or prompt-engineered LLM calls.

const categories = ['Biosafety Risk', 'Environmental Risk', 'Human Safety Risk', 'Ethical Concerns', 'Regulatory Compliance'];

function toLevel(score) {
  if (score >= 85) return 'Critical';
  if (score >= 65) return 'High';
  if (score >= 40) return 'Medium';
  return 'Low';
}

exports.analyze = (text) => {
  // naive deterministic pseudo-analysis based on text length
  const len = (text || '').length;
  const scores = {};
  categories.forEach((c, i) => {
    const base = ((len % (20 + i * 5)) + (i * 7)) % 100;
    const score = Math.min(100, Math.max(0, base + Math.floor((len / 10) % 20)));
    scores[c] = { score, level: toLevel(score), explanation: `Auto-generated explanation for ${c} (stub).` };
  });
  const total = Object.values(scores).reduce((s, v) => s + v.score, 0) / categories.length;
  const overall = { percentage: Math.round(total), level: toLevel(total) };
  const highlights = ['Detected placeholder concern A', 'Detected placeholder concern B'];
  return { scores, overall, highlights };
};
