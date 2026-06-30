import axios from 'axios';
import { CLAUDE_API_URL, CLAUDE_MODEL } from '@/constants';

const claudeClient = axios.create({
  baseURL: CLAUDE_API_URL,
  headers: {
    'Content-Type': 'application/json',
    'anthropic-version': '2023-06-01',
    'anthropic-dangerous-direct-browser-access': 'true',
  },
});

/**
 * Send messages to Claude API
 * @param {Array} messages - [{role, content}]
 * @param {string} system - System prompt
 * @param {number} maxTokens
 */
export const chat = async (messages, system = '', maxTokens = 1000) => {
  const payload = {
    model: CLAUDE_MODEL,
    max_tokens: maxTokens,
    messages,
    ...(system && { system }),
  };

  const response = await claudeClient.post('', payload);
  const content = response.data?.content?.[0]?.text;
  if (!content) throw new Error('Empty response from Claude API');
  return content;
};

/**
 * Generate structured JSON from Claude
 */
export const chatJSON = async (prompt, system = '') => {
  const raw = await chat(
    [{ role: 'user', content: prompt }],
    system || 'Faqat JSON qaytар. Hech qanday qo\'shimcha matn yozma. Markdown ishlatma.',
    1500,
  );
  const match = raw.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
  if (!match) throw new Error('Invalid JSON response');
  return JSON.parse(match[0]);
};

export const SYSTEM_PROMPTS = {
  mentor: `Sen EduGuard AI — O'zbek universitetlari talabalari uchun AI mentorsan.
O'zbek tilida javob ber. Qisqa, aniq va tushunarli tushuntir.
Misollar ber. Maksimum 200 so'z. Emoji ishlatma ko'p.`,

  testGen: `O'zbek tilida test savollar yaratuvchi AI.
Faqat JSON formatida qaytар: [{"q":"...","options":["A","B","C","D"],"answer":0}]
"answer" — to'g'ri javob indeksi (0-3). Hech narsa yozma.`,

  dropout: `Sen akademik risk tahlilchisi.
Talabalarni o'qishni tashlab ketishdan saqlovchi amaliy maslahatlar ber.
Faqat o'zbek tilida. 4 ta aniq, qisqa tavsiya.`,

  notes: `Matn tahlilchisi. Faqat JSON qaytар:
{"konspekt":"...","muhim_joylar":["..."],"xulosa":"...","flashcards":[{"savol":"...","javob":"..."}]}
O'zbek tilida. Hech narsa yozma.`,

  motivation: `Talabaga qisqa (2 jumla) motivatsion xabar yoz. Ijobiy va energetik bo'lsin. O'zbek tilida.`,

  planner: `O'qish rejasi tuzuvchi AI. Faqat JSON qaytар:
{"plan":[{"kun":"Dushanba","vazifalar":["..."],"soat":2},...],"maslahat":"..."}
O'zbek tilida. 7 kun uchun.`,
};
