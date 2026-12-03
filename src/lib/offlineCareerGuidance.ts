import type { ResumeAnalysis } from "@/lib/aiSchemas";

/** Static learning targets for the careers currently supported by CareerDNA. */
export const CAREER_SKILL_REQUIREMENTS: Record<string, Record<string, number>> = {
  "AI / ML Engineer": { Python: 95, "Linear Algebra": 90, "Deep Learning": 88, Statistics: 85, "Data Structures": 80, MLOps: 75, Research: 70, Communication: 60 },
  "Data Scientist": { Python: 90, Statistics: 95, SQL: 88, Visualization: 85, "ML Basics": 80, "Business Sense": 75, Communication: 70, "Domain Knowledge": 65 },
  "Full-Stack Developer": { JavaScript: 95, "React/Vue": 90, "Node.js": 85, Databases: 85, APIs: 88, Git: 80, "CSS/Design": 75, DevOps: 65 },
  "Cloud Engineer": { "AWS/Azure/GCP": 95, Networking: 90, Linux: 88, Containers: 85, IaC: 82, Security: 80, Scripting: 75, Monitoring: 70 },
  "Cybersecurity Analyst": { Networking: 95, Linux: 90, "Security Tools": 88, Scripting: 82, "Incident Response": 85, Compliance: 78, Forensics: 72, Communication: 65 },
  "Product Manager": { Strategy: 95, Communication: 92, Analytics: 85, "UX Sense": 80, "Technical Literacy": 75, Leadership: 88, "Market Research": 82, Agile: 78 },
  "UX/UI Designer": { "Figma/Sketch": 95, "User Research": 90, Prototyping: 88, "Visual Design": 92, "Interaction Design": 85, "CSS/HTML": 72, Accessibility: 78, Communication: 70 },
  "Doctor (MBBS)": { Biology: 95, Chemistry: 90, Communication: 85, "Problem Solving": 88, Empathy: 90, Research: 75 },
  "Pharmacist / Biotech Researcher": { Biology: 92, Chemistry: 90, "Lab Techniques": 88, "Data Analysis": 80, "Attention to Detail": 85, Communication: 72 },
  "Biomedical Engineer": { Physics: 90, Maths: 88, Programming: 82, Electronics: 85, Biology: 78, "Problem Solving": 88 },
  "Chartered Accountant": { Accounting: 95, Taxation: 88, Audit: 85, Excel: 90, "Attention to Detail": 92, Communication: 75 },
  "Financial Analyst": { "Excel/Modelling": 92, Statistics: 88, Accounting: 85, Markets: 82, Communication: 78, Research: 80 },
  "Business Manager / Entrepreneur": { Leadership: 90, Communication: 88, Marketing: 82, Finance: 80, "Problem Solving": 85, Creativity: 78 },
  Lawyer: { "Legal Reasoning": 92, Writing: 90, Speaking: 88, Research: 85, "Attention to Detail": 86, Ethics: 80 },
  "Journalist / Content Creator": { Writing: 92, Communication: 90, Research: 85, Creativity: 88, "Digital Tools": 80, "Fact-checking": 84 },
  "Psychologist / Counsellor": { Listening: 92, Communication: 90, Empathy: 90, "Research Methods": 80, Ethics: 85, Patience: 88 },
  "Civil Services (IAS/IPS)": { "General Knowledge": 90, Writing: 88, Communication: 85, Leadership: 86, "Problem Solving": 84, "Current Affairs": 90 },
};

const SCHOOL_PROJECTS: Record<string, string[]> = {
  "AI / ML Engineer": ["Use a small, public dataset to make a simple chart or classifier; explain its limits.", "Learn Python basics and keep a notebook of what each program does."],
  "Data Scientist": ["Collect a small survey with permission, chart the results, and write what they can and cannot show.", "Practise spreadsheets with a school, sports, weather, or public dataset."],
  "Full-Stack Developer": ["Build a simple website for a school club using HTML, CSS, and JavaScript.", "Ask a classmate to try it and record what was confusing."],
  "Cloud Engineer": ["Draw how a website request travels from a device to a server.", "Try a beginner command-line lesson in a safe, guided environment."],
  "Cybersecurity Analyst": ["Make a password safety guide for classmates using official cyber-safety advice.", "Practise identifying suspicious messages without opening links or attachments."],
  "Product Manager": ["Pick a school routine that could be improved and interview classmates about it.", "Sketch a simple solution, list trade-offs, and ask users for feedback."],
  "UX/UI Designer": ["Redesign a school notice or timetable for readability, then ask students to compare versions.", "Create a paper prototype and watch someone try it."],
  "Doctor (MBBS)": ["Explore human biology through textbooks and supervised science activities.", "Practise explaining a health topic using trusted public-health sources."],
  "Pharmacist / Biotech Researcher": ["Make a supervised science poster about how medicines are tested and labelled.", "Compare plant-growth observations while changing one variable at a time."],
  "Biomedical Engineer": ["Sketch a device that could make a daily task more accessible.", "Build a safe, low-voltage classroom prototype with teacher supervision."],
  "Chartered Accountant": ["Plan a small event budget in a spreadsheet and explain each assumption.", "Compare a few sample expense categories and check that totals reconcile."],
  "Financial Analyst": ["Chart a public data series and write a short, cautious explanation of the trend.", "Build a mock monthly budget using fictional numbers."],
  "Business Manager / Entrepreneur": ["Ask potential users what problem they face before proposing a product.", "Plan a small school fundraiser budget with adult approval."],
  Lawyer: ["Compare two sides of a classroom debate and cite reliable sources for each claim.", "Summarise a public rule in plain language without giving legal advice."],
  "Journalist / Content Creator": ["Write a short school story, verify names and facts, and ask permission before publishing.", "Compare two reports of the same event and identify what is confirmed."],
  "Psychologist / Counsellor": ["Practise active listening in a group activity and reflect on what helped people feel heard.", "Read an introductory, age-appropriate source about emotions and wellbeing."],
  "Civil Services (IAS/IPS)": ["Choose a local public-service issue and compare reliable sources about it.", "Practise writing a balanced one-page brief with facts, options, and trade-offs."],
};

const INTERVIEW_QUESTIONS: Record<string, string[]> = {
  "AI / ML Engineer": ["How could a computer learn to sort photos into two groups, and what mistakes might it make?", "What would you check before trusting a prediction made from a dataset?", "Tell me about a time you used maths or coding to solve a problem."],
  "Data Scientist": ["How would you find out whether students prefer two different study spaces?", "What could make a survey result misleading?", "Describe how you would explain a chart to someone who has not seen the data."],
  "Full-Stack Developer": ["Describe a simple website you would build for a school club and how you would test it.", "What would you do if a page looked wrong on a phone but fine on a laptop?", "Tell me about something you built, made, or improved."],
  "Cloud Engineer": ["What do you think happens between typing a website address and seeing a page?", "How would you explain a server to a younger student?", "What steps would you take to investigate a service that suddenly stopped responding?"],
  "Cybersecurity Analyst": ["How would you help a classmate recognise a suspicious message?", "Why should security checks be repeated after software changes?", "What would you do first if you noticed an account behaving unexpectedly?"],
  "Product Manager": ["How would you decide which of several student problems to solve first?", "How would you learn whether a proposed change actually helped users?", "Describe a time you helped a group agree on a plan."],
  "UX/UI Designer": ["How would you redesign a confusing school form for easier use?", "How would you test whether your design works for students with different needs?", "Tell me about a design choice you changed after receiving feedback."],
  "Doctor (MBBS)": ["What interests you about learning how the human body works?", "How might you explain a complicated science idea in simple, calm language?", "Why are careful listening and teamwork important in healthcare?"],
  "Pharmacist / Biotech Researcher": ["Why is it important to record every step in a science experiment?", "How would you explain why medicines should only be taken as directed by a qualified adult or clinician?", "Describe a question about biology or chemistry you would like to investigate."],
  "Biomedical Engineer": ["How could you design a simple tool to make a daily task easier for someone?", "What would you test before deciding that a prototype is safe and useful?", "Tell me about a time you combined ideas from different subjects."],
  "Chartered Accountant": ["How would you check whether a simple event budget adds up correctly?", "Why should someone keep clear records of money decisions?", "Describe how you would explain a calculation to someone who finds maths difficult."],
  "Financial Analyst": ["What information would you want before comparing two project budgets?", "How could a chart make a trend look more certain than it is?", "Tell me about a time you used evidence to make a choice."],
  "Business Manager / Entrepreneur": ["How would you find out whether people really need a product idea?", "What would you do if your first plan did not work as expected?", "Describe a time you organised people or resources to reach a goal."],
  Lawyer: ["How would you make a fair decision when two people describe the same disagreement differently?", "How do you decide whether a source is reliable?", "Tell me about a time you explained your point while listening to another view."],
  "Journalist / Content Creator": ["How would you verify a claim before sharing it with others?", "What would you do if a source asked you not to publish something?", "Tell me about a story or topic you would like to explain clearly to students."],
  "Psychologist / Counsellor": ["What does careful listening look like when someone is sharing a problem?", "How would you respect another person's privacy when they ask for help?", "What can you do if a problem is beyond your knowledge or role?"],
  "Civil Services (IAS/IPS)": ["How would you compare different solutions to a local community problem?", "Why should a public decision be explained clearly to the people it affects?", "Describe a time you worked with people who had different opinions."],
};

const SKILL_ACTIONS: Record<string, string> = {
  Python: "Work through a beginner Python lesson and adapt one example to answer a question you chose.",
  Statistics: "Practise averages and simple charts with a small dataset; write one limitation of your conclusion.",
  Communication: "Explain a project in one minute, then ask a classmate what was clear and what needs context.",
  Research: "Start with a focused question, compare two reliable sources, and keep notes on where each claim came from.",
  Writing: "Write a short explanation, revise it for clarity, and ask someone else to point out confusing parts.",
  Biology: "Choose one biology concept from your current syllabus and make a labelled diagram or teaching card.",
  Chemistry: "Review a chemistry idea from class and connect it to a safe, teacher-supervised demonstration.",
  Leadership: "Take responsibility for one small team task and reflect on how you shared decisions and credit.",
  Empathy: "Practise listening without interrupting; ask what kind of help the other person wants.",
  Creativity: "Generate three different ways to solve one everyday problem, then compare their trade-offs.",
  Networking: "Draw a simple map of how devices connect; use a supervised beginner lesson to learn the terms.",
  Accounting: "Use fictional numbers to record a few transactions and check that your totals balance.",
  Accessibility: "Review a school poster or page for readable text, contrast, keyboard use, and clear instructions.",
};

const actionForSkill = (skill: string) => {
  if (SKILL_ACTIONS[skill]) return SKILL_ACTIONS[skill];
  const lower = skill.toLowerCase();
  if (/design|figma|prototype|visual|interaction|css|html/.test(lower)) return "Sketch a small interface, test it with a classmate, and revise one confusing part.";
  if (/finance|market|tax|audit|excel|business|strategy|analytics/.test(lower)) return "Use a fictional school-event example to make a small spreadsheet, state your assumptions, and check the totals.";
  if (/security|forensics|incident|compliance|linux|scripting/.test(lower)) return "Use a reputable beginner lesson in a safe practice environment; never test systems you do not own or have permission to use.";
  if (/biology|chemistry|lab|medical|pharmacy/.test(lower)) return "Review a related school science topic and discuss a safe, supervised activity with your teacher.";
  if (/programming|javascript|react|node|database|api|devops|cloud|ml|data|sql|math|linear/.test(lower)) return "Build a tiny beginner project related to this skill, then write down what worked and what you would improve.";
  return "Choose a small school or community task where you can practise this skill, then ask for specific feedback.";
};

export interface SkillGapItem {
  skill: string;
  yours: number;
  required: number;
  gap: number;
}

export function getOfflineSkillTips(career: string, gaps: SkillGapItem[]): string {
  const biggest = gaps.filter((item) => item.gap > 0).slice(0, 4);
  if (biggest.length === 0) return `Your self-ratings meet the indicative targets for ${career}. Try another career or choose one skill to deepen through a project.`;
  return [
    `Offline starting ideas for ${career} (self-check guidance, not a hiring score):`,
    ...biggest.map((item, index) => `${index + 1}. ${item.skill} — ${actionForSkill(item.skill)}`),
    "Keep projects age-appropriate, use trusted learning materials, and ask a teacher or guardian before sharing personal information online.",
  ].join("\n\n");
}

export function getInterviewQuestion(career: string, index: number): string {
  const questions = INTERVIEW_QUESTIONS[career] ?? [];
  if (index < questions.length) return questions[index];
  return index === 3
    ? `Describe a challenge you faced while learning about ${career} and how you worked through it.`
    : `What is one small project you could try in school to explore ${career}?`;
}

function answerChecklist(answer: string): string {
  const words = answer.trim().split(/\s+/).filter(Boolean);
  const hasExample = /for example|for instance|I built|I made|I tried|when I|during/i.test(answer);
  const hasReflection = /learned|changed|improved|because|result|next time/i.test(answer);
  const notes = [
    words.length < 25
      ? "Try adding context and one concrete example; a few connected sentences can make your thinking easier to follow."
      : "Your answer has enough detail to review; check that each sentence helps answer the question.",
    hasExample ? "You included an example." : "Add a real example from class, a project, or an activity.",
    hasReflection ? "You included a reflection or outcome." : "Finish with what you learned or what you would try next.",
  ];
  return `**Practice checklist**\n\n${notes.map((note) => `- ${note}`).join("\n")}\n\nThis is a simple offline checklist, not an AI assessment of your answer.`;
}

export function getInterviewTurn(career: string, questionNumber: number, history: Array<{ question: string; answer?: string }>): string {
  if (questionNumber === 1) {
    return `Let's practise for **${career}**. There is no single perfect answer.\n\n**Question 1 of 5**\n\n${getInterviewQuestion(career, 0)}`;
  }
  const lastAnswer = history.at(-1)?.answer ?? "";
  if (questionNumber > 5) {
    const answered = history.filter((entry) => entry.answer?.trim()).length;
    return `**Practice complete**\n\nYou answered ${answered} of 5 questions. Review your answers and notice where you gave a specific example, explained your thinking, and reflected on what you learned.\n\nYou can practise again with a different career or improve one answer and try it again. This offline checklist does not judge your suitability for a profession.`;
  }
  return `${answerChecklist(lastAnswer)}\n\n---\n\n**Question ${questionNumber} of 5**\n\n${getInterviewQuestion(career, questionNumber - 1)}`;
}

const SKILL_ALIASES: Record<string, string[]> = {
  "AWS/Azure/GCP": ["aws", "azure", "gcp", "cloud"],
  "Figma/Sketch": ["figma", "sketch"],
  "Excel/Modelling": ["excel", "spreadsheet", "financial model", "modelling", "modeling"],
  "React/Vue": ["react", "vue"],
  "CSS/HTML": ["css", "html"],
  "Node.js": ["node.js", "nodejs"],
  "ML Basics": ["machine learning", " ml "],
  "Data Analysis": ["data analysis", "analyzed data", "analysed data"],
  "Problem Solving": ["problem solving", "problem-solving", "debugged", "troubleshoot"],
  "Business Sense": ["business", "customer", "budget", "market"],
  "Attention to Detail": ["detail", "checked", "accuracy", "proofread"],
  "Lab Techniques": ["laboratory", "lab", "experiment"],
  "User Research": ["user research", "interviewed users", "survey"],
  Prototyping: ["prototype", "wireframe", "mock-up", "mockup"],
  "Visual Design": ["visual design", "graphic design", "poster", "layout"],
  "Current Affairs": ["current affairs", "news", "public policy"],
};

function includesSkill(text: string, skill: string): boolean {
  const aliases = SKILL_ALIASES[skill] ?? [skill];
  return aliases.some((alias) => text.includes(alias.toLowerCase()));
}

export function analyseOfflineProfile(resumeText: string, career: string): ResumeAnalysis {
  const requirements = CAREER_SKILL_REQUIREMENTS[career] ?? CAREER_SKILL_REQUIREMENTS["AI / ML Engineer"];
  const normalized = ` ${resumeText.toLowerCase().replace(/[^a-z0-9+#./ -]/g, " ").replace(/\s+/g, " ")} `;
  const skills = Object.keys(requirements);
  const skillsFound = skills.filter((skill) => includesSkill(normalized, skill));
  const missing = skills.filter((skill) => !skillsFound.includes(skill));
  const coverage = skills.length ? Math.round((skillsFound.length / skills.length) * 100) : 0;
  const wordCount = resumeText.trim().split(/\s+/).filter(Boolean).length;
  const improvement: ResumeAnalysis["improvements"] = [
    {
      before: "I am interested in this career.",
      after: `I explored ${career} by [school project or activity], where I practised [skill] and learned [what changed or improved].`,
    },
    {
      before: "I worked on a project.",
      after: "I helped [team or role] make [specific thing], used [skill/tool], and learned [specific lesson].",
    },
  ];
  return {
    skills_found: skillsFound,
    skill_scores: [
      { name: "Keyword checklist coverage", score: coverage },
      { name: "Profile detail", score: Math.min(100, Math.round((wordCount / 120) * 100)) },
    ],
    missing_skills: missing,
    strengths: skillsFound,
    improvements: improvement,
    overall_score: coverage,
    summary: `This offline checklist found ${skillsFound.length} of ${skills.length} suggested skill terms for ${career}. It checks wording only and may miss equivalent experience or phrasing.`,
    career_fit: `This tool cannot determine career fit or ability. Use the missing terms as ideas for subjects, projects, and questions to explore with a teacher or guardian.`,
  };
}
