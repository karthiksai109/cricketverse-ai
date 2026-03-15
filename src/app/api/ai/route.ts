import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { prompt, systemPrompt } = await request.json();

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { content: await generateLocalResponse(prompt) },
        { status: 200 }
      );
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: prompt },
        ],
        temperature: 0.9,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("OpenAI API error:", errorData);
      return NextResponse.json(
        { content: await generateLocalResponse(prompt) },
        { status: 200 }
      );
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ content });
  } catch (error) {
    console.error("AI Route Error:", error);
    return NextResponse.json(
      { content: "An error occurred while generating AI content. Please try again." },
      { status: 500 }
    );
  }
}

async function generateLocalResponse(prompt: string): Promise<string> {
  // Fallback responses when no API key is configured
  // The actual fallback logic is handled client-side in ai-service.ts
  return "AI response will be generated with rich fallback content.";
}
