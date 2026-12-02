import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const VALID_CAREERS = [
  "AI / ML Engineer", "Data Scientist", "Full-Stack Developer",
  "Cloud Engineer", "Cybersecurity Analyst", "Product Manager", "UX/UI Designer",
  "Doctor (MBBS)", "Pharmacist / Biotech Researcher", "Biomedical Engineer",
  "Chartered Accountant", "Financial Analyst", "Business Manager / Entrepreneur",
  "Lawyer", "Journalist / Content Creator", "Psychologist / Counsellor",
  "Civil Services (IAS/IPS)",
];

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json();
    const { career, gaps } = body;

    // --- Input Validation ---
    if (!career || typeof career !== "string" || !VALID_CAREERS.includes(career)) {
      return new Response(JSON.stringify({ error: "Invalid career selection." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!gaps || !Array.isArray(gaps) || gaps.length === 0 || gaps.length > 20) {
      return new Response(JSON.stringify({ error: "Invalid skill gaps data." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Validate each gap entry
    for (const gap of gaps) {
      if (typeof gap.skill !== "string" || gap.skill.length > 50 ||
          typeof gap.yours !== "number" || typeof gap.required !== "number" ||
          typeof gap.gap !== "number") {
        return new Response(JSON.stringify({ error: "Invalid gap entry format." }), {
          status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not configured");

    const gapSummary = gaps
      .filter((g: { gap: number }) => g.gap > 0)
      .map((g: { skill: string; yours: number; required: number; gap: number }) =>
        `${g.skill}: yours=${g.yours}, required=${g.required}, gap=${g.gap}`
      )
      .join("\n");

    const systemPrompt = `You are an expert career advisor specializing in helping students close skill gaps for their dream career.

Given the skill gap analysis below for someone wanting to become a ${career}, provide:
1. 5 specific, actionable tips to close the biggest gaps
2. Recommended free/affordable resources (courses, projects, tools)
3. A realistic timeline for each tip

Format as a numbered list with emoji. Be concise, practical, and encouraging.
Focus on the skills with the LARGEST gaps first.`;

    const fullPrompt = `${systemPrompt}\n\nHere are my skill gaps for becoming a ${career}:\n\n${gapSummary}\n\nPlease give me actionable tips to close these gaps.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: fullPrompt }],
          },
        ],
        generationConfig: {
          temperature: 0.5,
        },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI error:", response.status, t);
      throw new Error("AI service error");
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text || "Unable to generate tips at this time.";

    return new Response(JSON.stringify({ content }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("skill-gap-tips error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
