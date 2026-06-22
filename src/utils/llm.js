const { Configuration, OpenAIApi } = require('openai');

const getClient = () => {
  if (!process.env.OPENAI_API_KEY) return null;
  const conf = new Configuration({ apiKey: process.env.OPENAI_API_KEY });
  return new OpenAIApi(conf);
};

const buildPrompt = (text) => {
  return `You are a bioethics and biosafety assessor. Given the project description below, evaluate these categories: Biosafety Risk, Environmental Risk, Human Safety Risk, Ethical Concerns, Regulatory Compliance. For each, provide a score 0-100, a short explanation, and list detected concerns. Then provide an overall percentage and level (Low, Medium, High, Critical). Output JSON with keys: scores (object with category keys mapping to {score, explanation, concerns}), overall {percentage, level}, summary.` + "\n\n" + text;
};

exports.analyzeWithLLM = async (text) => {
  const client = getClient();
  if (!client) return null;
  const prompt = buildPrompt(text);
  const resp = await client.createChatCompletion({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 800,
    temperature: 0.2,
  });
  const content = resp.data.choices[0].message.content;
  // Try to extract JSON from response
  const jsonStart = content.indexOf('{');
  const jsonStr = jsonStart >= 0 ? content.slice(jsonStart) : content;
  try {
    const parsed = JSON.parse(jsonStr);
    return parsed;
  } catch (err) {
    // fallback: return plain text
    return { text: content };
  }
};
