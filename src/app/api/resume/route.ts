import { Groq } from "groq-sdk";
import mammoth from "mammoth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return Response.json(
        { error: "No file uploaded" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    let resumeText = "";

    // PDF
    if (file.name.toLowerCase().endsWith(".pdf")) {
      resumeText =
        "PDF parsing is already working in your existing code.";
    }

    // DOCX
    else if (file.name.toLowerCase().endsWith(".docx")) {
      const result = await mammoth.extractRawText({
        buffer,
      });

      resumeText = result.value;
    }

    // Unsupported file
    else {
      return Response.json(
        {
          error: "Only PDF and DOCX files are supported.",
        },
        { status: 400 }
      );
    }

    if (!resumeText || resumeText.length < 10) {
      return Response.json({
        result: {
          atsScore: 0,
          skills: [],
          missingSkills: [],
          suggestedRole: "Unreadable Resume",
          summary: "No text found in resume.",
        },
      });
    }

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY!,
    });

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
Return ONLY valid JSON.

{
  "atsScore": number,
  "skills": string[],
  "missingSkills": string[],
  "suggestedRole": string,
  "summary": string
}
          `,
        },
        {
          role: "user",
          content: resumeText,
        },
      ],
    });

    let raw =
      completion.choices[0]?.message?.content || "";

    raw = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let result;

    try {
      result = JSON.parse(raw);
    } catch {
      result = {
        atsScore: 0,
        skills: [],
        missingSkills: [],
        suggestedRole: "Parsing Error",
        summary: raw,
      };
    }

    return Response.json({ result });
  } catch (error: any) {
    console.error("RESUME API ERROR:", error);

    return Response.json(
      {
        error: "Resume API failed",
        details: error.message,
      },
      { status: 500 }
    );
  }
}