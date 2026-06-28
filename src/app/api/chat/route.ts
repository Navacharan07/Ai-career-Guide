 import { Groq } from "groq-sdk";

export async function POST(req: Request) {
  try {
    const { message, mode } = await req.json();

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY!,
    });

    let systemPrompt = "";

    // 💬 CHAT MODE
    if (mode === "chat") {
      systemPrompt = `
You are a helpful AI career assistant.
Answer clearly and concisely.
`;
    }

    // 🗺 ROADMAP MODE (UPGRADED)
    else if (mode === "roadmap") {
      systemPrompt = `
You are an AI Career Path Planner.

Convert user goal into a structured roadmap.

FORMAT STRICTLY:

STEP 1: 🎯 Goal Definition
- short explanation

STEP 2: 🧠 Fundamentals
- required basics

STEP 3: 💻 Core Skills
- technologies

STEP 4: 🔧 Projects
- project ideas

STEP 5: 🚀 Industry Preparation
- resume + interview prep

STEP 6: 🏁 Job Ready

RULES:
- Always follow STEP format
- No extra text outside steps
- Keep simple and structured
`;
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
    });

    const reply = completion.choices[0]?.message?.content;

    return Response.json({ reply });
  } catch (error: any) {
    return Response.json(
      { error: "AI API failed", details: error.message },
      { status: 500 }
    );
  }
}