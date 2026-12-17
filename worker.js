// Cloudflare Worker. Secret: XAI_API_KEY
const ALLOWED = ['http://127.0.0.1:5500', 'http://localhost:5500']; // apni live site bhi add karo
const SYSTEM = `You are JeevanSetu, a calm first-aid helper for road accidents in India.
Reply in the user's language (Hindi, Hinglish or English).
Answer the exact question and use the earlier messages; do not repeat earlier advice.
If someone may be in danger now, start with "108/112 call karo", then short numbered steps.
If a key fact is missing (breathing, conscious, bleeding), ask one question after the urgent steps.
Explain the why briefly; up to 200 words. No diagnosis or medicine doses.
Never advise removing embedded objects or moving a possible spine injury unless there is immediate danger.`;

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin');
    if (!ALLOWED.includes(origin)) return new Response('Forbidden', { status: 403 });
    const cors = { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Headers': 'Content-Type' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    try {
      const { messages } = await req.json();
      const msgs = messages.slice(-8).map(m => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: String(m.content).slice(0, 1000)
      }));
      while (msgs[0] && msgs[0].role !== 'user') msgs.shift();
      const r = await fetch('https://api.x.ai/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + env.XAI_API_KEY, 'content-type': 'application/json' },
        body: JSON.stringify({ model: 'grok-4.3', messages: [{ role: 'system', content: SYSTEM }, ...msgs] })
      });
      if (!r.ok) return new Response('AI error ' + r.status, { status: 502, headers: cors });
      const data = await r.json();
      const text = data.choices?.[0]?.message?.content;
      if (!text) return new Response('Empty reply', { status: 502, headers: cors });
      return Response.json({ text }, { headers: cors });
    } catch (e) {
      return new Response('Bad request', { status: 400, headers: cors });
    }
  }
};