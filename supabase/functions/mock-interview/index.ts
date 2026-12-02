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
    const { career, question_number, previous_qa } = body;

    // --- Input Validation ---
    if (!career || typeof career !== "string" || !VALID_CAREERS.includes(career)) {
      return new Response(JSON.stringify({ error: "Invalid career selection." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (typeof question_number !== "number" || question_number < 1 || question_number > 6) {
      return new Response(JSON.stringify({ error: "Invalid question number (1-6)." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (previous_qa && (!Array.isArray(previous_qa) || previous_qa.length > 6)) {
      return new Response(JSON.stringify({ error: "Invalid Q&A history." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Validate each QA entry and enforce length limits
    if (previous_qa) {
      for (const qa of previous_qa) {
        if (typeof qa.question !== "string" || qa.question.length > 5000) {
          return new Response(JSON.stringify({ error: "Invalid Q&A entry." }), {
            status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
        if (qa.answer !== undefined && qa.answer !== null && (typeof qa.answer !== "string" || qa.answer.length > 3000)) {
          return new Response(JSON.stringify({ error: "Answer too long (max 3000 chars)." }), {
            status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
      }
    }

    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not configured");

    const systemPrompt = `You are an expert technical interviewer conducting a mock interview for a ${career} position. 

Rules:
- Ask ONE focused interview question at a time
- Mix technical and behavioral questions
- After the candidate answers, provide detailed feedback with:
  1. A score out of 10
  2. What was good about the answer
  3. What could be improved
  4. A model answer
- Keep feedback constructive and encouraging
- Format your response in markdown

If this is question_number 1 and there's no previous Q&A, start with an introductory message and ask the first question.
If previous Q&A is provided, first give feedback on the last answer, then ask the next question.
If question_number > 5, give a final summary with overall score and tips.`;

    let userPrompt = "";
    if (question_number === 1) {
      userPrompt = `Start the mock interview for ${career}. Ask the first question.`;
    } else if (question_number > 5) {
      userPrompt = "The interview is complete. Please provide a final summary with overall score, strengths, areas for improvement, and tips.";
    } else {
      userPrompt = "Please give feedback on my last answer, then ask the next question.";
    }

    // Build conversation history for context
    let contextText = "";
    if (previous_qa && previous_qa.length > 0) {
      for (const qa of previous_qa) {
        contextText += `\nInterviewer: ${qa.question}`;
        if (qa.answer) {
          contextText += `\nCandidate: ${qa.answer}`;
        }
      }
    }

    const fullPrompt = contextText + `\n\nCandidate: ${userPrompt}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: fullPrompt }],
          },
        ],
        generationConfig: {
          temperature: 0.7,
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
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't generate a response.";

    return new Response(JSON.stringify({ content }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("mock-interview error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
