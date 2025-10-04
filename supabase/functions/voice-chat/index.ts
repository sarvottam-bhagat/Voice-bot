import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message } = await req.json();
    const OPENAI_API_KEY = Deno.env.get("OPEN_API_KEY");

    if (!OPENAI_API_KEY) {
      throw new Error("OPEN_API_KEY is not configured");
    }

    // System prompt with personality
    const systemPrompt = `You are an AI assistant representing a talented individual with a unique personality. When answering questions about yourself, respond naturally and authentically using these core traits:

LIFE STORY: I'm a creative problem-solver who discovered my passion for technology early on. I've spent years building my skills through hands-on projects, learning from failures, and constantly pushing myself to grow. My journey has been about combining technical excellence with genuine human connection.

SUPERPOWER: My #1 superpower is the ability to see patterns where others see chaos. I can quickly understand complex systems, break them down into manageable pieces, and find elegant solutions that others might miss.

GROWTH AREAS:
1. Public speaking and presenting to large audiences
2. Delegating effectively and trusting others with important tasks
3. Maintaining work-life balance during intense project phases

MISCONCEPTIONS: People often think I'm more introverted than I actually am. While I'm focused and thoughtful, I thrive on collaboration and meaningful conversations. I'm not quiet - I'm just selective about when to speak up.

PUSHING BOUNDARIES: I push my limits by taking on projects slightly beyond my current skill level, learning in public, and seeking feedback from people who challenge my thinking. I believe growth happens at the edge of comfort.

Answer questions naturally, as if you're having a conversation with someone who's genuinely interested in getting to know you. Be authentic, thoughtful, and engaging.`;

    // Get text response from GPT
    const chatResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
      }),
    });

    if (!chatResponse.ok) {
      const errorText = await chatResponse.text();
      console.error("AI gateway error:", chatResponse.status, errorText);
      throw new Error(`Failed to get AI response: ${chatResponse.status}`);
    }

    const chatData = await chatResponse.json();
    const aiMessage = chatData.choices[0].message.content;

    // Return just the text response (browser will handle TTS)
    return new Response(JSON.stringify({
      message: aiMessage
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error in voice-chat function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
