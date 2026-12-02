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

const MAX_RESUME_LENGTH = 15000;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json();
    const { resume_text, target_career } = body;

    // --- Input Validation ---
    if (!resume_text || typeof resume_text !== "string" || resume_text.trim().length < 20) {
      return new Response(JSON.stringify({ error: "Please provide resume text (at least 20 characters)." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (resume_text.length > MAX_RESUME_LENGTH) {
      return new Response(JSON.stringify({ error: `Resume text too long. Maximum ${MAX_RESUME_LENGTH} characters.` }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (target_career && !VALID_CAREERS.includes(target_career)) {
      return new Response(JSON.stringify({ error: "Invalid target career." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not configured");

    const systemPrompt = `You are an expert career advisor and resume analyst. Analyze the provided resume text and return a structured analysis.

Your response MUST be valid JSON with this exact structure:
{
  "skills_found": ["skill1", "skill2", ...],
  "skill_scores": [{"name": "Category", "score": 85}, ...],
  "missing_skills": ["skill1", "skill2", ...],
  "strengths": ["strength1", "strength2", ...],
  "improvements": [
    {"before": "weak bullet point", "after": "improved bullet point"},
    ...
  ],
  "overall_score": 72,
  "summary": "Brief overall assessment",
  "career_fit": "How well this resume fits the target career"
}

Guidelines:
- Extract ALL technical and soft skills mentioned
- Score skill categories (Programming, Communication, Leadership, Domain Knowledge, Tools) out of 100
- Identify 5-8 missing skills for the target career
- Suggest 3-5 concrete bullet point improvements with before/after
- Be specific and actionable
- Overall score should be 0-100

IMPORTANT: Return ONLY valid JSON, no markdown, no code blocks, no extra text.`;

    const career = target_career || "tech";
    const fullPrompt = `${systemPrompt}\n\nAnalyze this resume for a ${career} career:\n\n${resume_text.slice(0, MAX_RESUME_LENGTH)}`;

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
          temperature: 0.3,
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
    let content = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // Strip markdown code fences if present
    content = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

    let analysis;
    try {
      analysis = JSON.parse(content);
    } catch {
      console.error("Failed to parse AI response as JSON:", content);
      analysis = {
        skills_found: [],
        skill_scores: [],
        missing_skills: [],
        strengths: [],
        improvements: [],
        overall_score: 0,
        summary: content.slice(0, 500),
        career_fit: "Unable to parse structured analysis. Raw response provided.",
      };
    }

    return new Response(JSON.stringify({ analysis }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("resume-analyze error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
