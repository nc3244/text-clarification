import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { text } = (await request.json()) as { text: string };
    if (!text || typeof text !== "string") {
      return NextResponse.json(
        { error: "Missing or invalid 'text' in request body." },
        { status: 400 }
      );
    }

    const key = process.env.OPENAI_API_KEY;
    if (!key) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not set. Add it to .env.local." },
        { status: 500 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You rewrite the user's text to be clearer and more concise. Preserve the original meaning and tone. Output only the rewritten text, no preamble or explanation.",
        },
        { role: "user", content: text },
      ],
      max_tokens: 1024,
    });

    const result = completion.choices[0]?.message?.content?.trim();
    if (!result) {
      return NextResponse.json(
        { error: "No clarification returned from the model." },
        { status: 500 }
      );
    }

    return NextResponse.json({ result });
  } catch (err) {
    console.error("Clarify API error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
