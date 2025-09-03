import Groq from "groq-sdk";
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

export async function suggestAnswer({ title, body }) {
  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: "system", content: "You are a helpful expert for a programming Q&A site. Output Markdown. If unsure, say 'unknown'." },
      { role: "user", content: `Question: ${title}\n\nDetails:\n${body}\n\nWrite a concise, high-quality answer with code blocks if needed.` }
    ],
    temperature: 0.3,
    max_tokens: 800
  });
  const text = completion.choices?.[0]?.message?.content?.trim() || "";
  return { answerMd: text, confidence: 0.7 };
}

export async function summarize({ contentMd, length = "short" }) {
  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: "system", content: "Summarize faithfully in Markdown. Do not invent facts." },
      { role: "user", content: `Length: ${length}\n\nContent:\n${contentMd}` }
    ],
    temperature: 0.2,
    max_tokens: 400
  });
  return { summaryMd: completion.choices?.[0]?.message?.content?.trim() || "" };
}
