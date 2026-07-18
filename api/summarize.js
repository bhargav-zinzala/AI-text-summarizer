// Vercel serverless function: POST /api/summarize
// Body: { text: string, lenKey: "1" | "2" | "3" }
// Keeps ANTHROPIC_API_KEY on the server — never sent to the browser.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text, lenKey } = req.body || {};
  if (!text || typeof text !== 'string' || text.trim().length < 20) {
    return res.status(400).json({ error: 'Please provide at least ~20 words of text.' });
  }

  const lenInstruction = {
    1: 'in 2-3 short sentences',
    2: 'in one concise paragraph',
    3: 'in 2-3 well-developed paragraphs'
  }[lenKey] || 'in one concise paragraph';

  const prompt = `Summarize the following text ${lenInstruction}. Preserve the key facts and meaning. Return only the summary text, no preamble.\n\nTEXT:\n${text}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Anthropic API error:', errText);
      return res.status(502).json({ error: 'AI service request failed.' });
    }

    const data = await response.json();
    const textBlock = (data.content || []).find((c) => c.type === 'text');
    if (!textBlock) {
      return res.status(502).json({ error: 'No summary returned by the model.' });
    }

    return res.status(200).json({ summary: textBlock.text });
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
}
