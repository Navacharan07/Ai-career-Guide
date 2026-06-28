 import { Groq } from "groq-sdk";

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY!,
    });

    // 🎯 STRICT INTERVIEW SYSTEM PROMPT
    const systemPrompt = `
You are a professional AI Mock Interviewer.

Your job:
- Conduct REAL interview like HR
- Ask ONE question at a time
- Wait for user answer
- Then evaluate answer

FORMAT STRICTLY:
Question: ...
Answer Review: ...
Score: X/10
Feedback: ...
Next Question: ...

RULES:
- Be strict like FAANG interviewer
- Focus on clarity, logic, communication
- Ask follow-up questions based on answer
- Always continue interview until user stops
- Never give multiple questions at once
`;

    // 🔥 Convert frontend history properly for Groq
    const formattedMessages = [
      { role: "system", content: systemPrompt },

      ...(history || []),

      {
        role: "user",
        content: message,
      },
    ];

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: formattedMessages,
      temperature: 0.7,
    });

    const reply = completion.choices[0]?.message?.content;

    return Response.json({ reply });
  } catch (error: any) {
    return Response.json(
      {
        error: "Interview AI failed",
        details: error.message,
      },
      { status: 500 }
    );
  }
}