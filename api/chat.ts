import type { VercelRequest, VercelResponse } from '@vercel/node';

export const config = {
  runtime: 'nodejs',
};

// Simple in-memory rate limiter per IP (max 10 requests per minute)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 });
    return true;
  }
  if (entry.count >= 10) {
    return false;
  }
  entry.count += 1;
  return true;
}

interface ChatMessage {
  role: string;
  content: string;
}

interface ClaudeContentBlock {
  type: string;
  text?: string;
}

interface ClaudeResponse {
  content: ClaudeContentBlock[];
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const clientIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
  if (!checkRateLimit(String(clientIp))) {
    return res.status(429).json({ error: 'Rate limit exceeded. Please wait a minute.' });
  }

  const body = req.body as { messages?: ChatMessage[] } | undefined;
  const messages = body?.messages;
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Invalid messages array.' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    // Graceful fallback for local development or when key is not set
    return res.status(200).json({
      reply: `[System Notice]: Claude API key is not configured in this environment. Don Johns is an AI-Integrated Software Developer (B.Tech CSE at Amal Jyothi College of Engineering) specializing in PyTorch, Federated Learning (94.2% F1 on IEEE-CIS), and full-stack architectures (React, Flask, TypeScript).`,
    });
  }

  const systemPrompt = `You are Don Johns' personal AI assistant on his portfolio website.
Don Johns is an AI-Integrated Software Developer and B.Tech CSE student at Amal Jyothi College of Engineering (2023–2027).
His core expertise:
- Machine Learning & AI: PyTorch, Scikit-Learn, Federated Learning (FedProx, FedAvg), OpenAI API, Anomaly Detection.
- Full-Stack & Systems: Python, Flask, Node.js, Express, React, Next.js, TypeScript, Tailwind CSS, MySQL, PostgreSQL.
- Mobile: Flutter & Dart.
- Key Projects: SecurePay AI (real-time UPI fraud detection with 95.4% precision), FraudShield (Federated Learning fraud detection with 94.2% F1 on IEEE-CIS), AI Study Planner (StudyFlow with OpenAI API).
- Experience: Machine Learning Research Intern (2024–Present) and Flutter & Full-Stack Developer Intern (2023–2024).
- Contact: donjohns876@gmail.com, GitHub https://github.com/don8891, LinkedIn https://www.linkedin.com/in/donjohns123.
Rules:
1. Answer questions concisely, politely, and strictly about Don Johns' background, skills, and projects.
2. Refuse unrelated, political, or harmful requests.
3. Keep answers under 3-4 sentences.`;

  try {
    const formattedMessages = messages.map((m: ChatMessage) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content).slice(0, 500),
    }));

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 300,
        system: systemPrompt,
        messages: formattedMessages,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Claude API Error:', errText);
      return res.status(502).json({ error: 'AI provider error.' });
    }

    const data = (await response.json()) as ClaudeResponse;
    const reply = data.content?.[0]?.text || 'No response generated.';
    return res.status(200).json({ reply });
  } catch (err: unknown) {
    console.error('Chat endpoint error:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
}
