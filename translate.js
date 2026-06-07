export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text, from, to } = req.body;

  if (!text || !from || !to) {
    return res.status(400).json({ error: 'Missing required fields: text, from, to' });
  }

  if (text.length > 2000) {
    return res.status(400).json({ error: 'Text too long. Maximum 2000 characters.' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured on server.' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: `You are a professional translator for the GIP Rwanda Community, supporting Rwandan students and remote team members. Translate accurately and naturally from ${from} to ${to}. Preserve tone (formal/informal). Return ONLY the translation — no preamble, no quotes, no notes.`,
        messages: [{ role: 'user', content: text }],
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return res.status(502).json({ error: err.error?.message || 'Translation service error.' });
    }

    const data = await response.json();
    const translation = data.content?.[0]?.text || '';
    return res.status(200).json({ translation });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error.' });
  }
}
