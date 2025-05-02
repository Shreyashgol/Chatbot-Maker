import { createPrompt } from "../../helper";

export async function POST(request) {
  try {
    const { text, context } = await request.json();
    const prompt = createPrompt({
      context,
      text,
    });
    const Gemini_Api_Key = process.env.Gemini_Api_Key;
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${Gemini_Api_Key}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );
    const data = await response.json();
    console.log(data);

    return new Response(JSON.stringify({ response: data }), {
      status: 201,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.log(error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
