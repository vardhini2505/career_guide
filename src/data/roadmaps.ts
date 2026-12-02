export interface RoadmapStep {
  year: string;
  title: string;
  items: string[];
}

export interface Roadmap {
  summary: string;
  /** What a Class 10 student can start doing right now, before choosing a degree. */
  schoolPrep: string[];
  steps: RoadmapStep[];
}

const DEFAULT_ROADMAP: Roadmap = {
  summary: "A four-year plan that builds foundations, practical projects and industry exposure.",
  schoolPrep: [
    "Choose Class 11–12 subjects that match your interests",
    "Try a beginner project, club or hobby in the field",
    "Talk to people working in the career and ask what they enjoy",
  ],
  steps: [
    {
      year: "Year 1",
      title: "Foundation",
      items: ["Core programming skills", "Fundamentals & theory", "Tools & frameworks"],
    },
    {
      year: "Year 2",
      title: "Intermediate",
      items: ["Advanced concepts", "Real-world projects", "Collaboration skills"],
    },
    {
      year: "Year 3",
      title: "Advanced",
      items: ["Specialisation topics", "Open source / research", "Industry exposure"],
    },
    {
      year: "Year 4",
      title: "Career Launch",
      items: ["Portfolio building", "Networking & interviews", "Full-time position"],
    },
  ],
};

export const ROADMAPS: Record<string, Roadmap> = {
  "AI / ML Engineer": {
    summary: "Move from school maths and programming into production machine learning.",
    schoolPrep: [
      "Build strong Maths and Computer Science foundations in Classes 10–12",
      "Try beginner Python or Scratch projects",
      "Join a school coding club, hackathon or Maths Olympiad",
    ],
    steps: [
      { year: "Year 1", title: "Foundation", items: ["Python & data structures", "Linear algebra & statistics", "NumPy, Pandas, Matplotlib"] },
      { year: "Year 2", title: "Core ML", items: ["Machine learning with scikit-learn", "Deep learning (TensorFlow/PyTorch)", "Computer vision & NLP basics"] },
      { year: "Year 3", title: "Specialisation", items: ["MLOps & model deployment", "Research papers & Kaggle", "Industry internship"] },
      { year: "Year 4", title: "Career Launch", items: ["Portfolio of 5+ projects", "Open-source contributions", "Full-time role or research"] },
    ],
  },
  "Data Scientist": {
    summary: "Build the statistics, SQL and storytelling skills that turn data into decisions.",
    schoolPrep: [
      "Practise statistics and spreadsheet work",
      "Explore free data-visualisation tools",
      "Follow simple data stories in news and sport",
    ],
    steps: [
      { year: "Year 1", title: "Foundation", items: ["Python & R programming", "Statistics & probability", "SQL & data wrangling"] },
      { year: "Year 2", title: "Analytics", items: ["Data visualisation (Tableau/Power BI)", "Machine learning fundamentals", "A/B testing & experimentation"] },
      { year: "Year 3", title: "Advanced", items: ["Deep learning", "Big data (Spark, Hadoop)", "Domain expertise project"] },
      { year: "Year 4", title: "Career Launch", items: ["Kaggle competitions", "Industry internship", "Research publications"] },
    ],
  },
  "Full-Stack Developer": {
    summary: "Learn to ship complete products, from interface to database and deployment.",
    schoolPrep: [
      "Build small websites with HTML and CSS",
      "Learn basic JavaScript through a mini project",
      "Share a school project or portfolio page online",
    ],
    steps: [
      { year: "Year 1", title: "Web Foundations", items: ["HTML, CSS & JavaScript", "Git & the command line", "Responsive layout projects"] },
      { year: "Year 2", title: "Frontend & Backend", items: ["React & TypeScript", "Node.js, APIs & databases", "Authentication and testing"] },
      { year: "Year 3", title: "Production Skills", items: ["System design basics", "Cloud deployment & CI/CD", "Team internship or freelance work"] },
      { year: "Year 4", title: "Career Launch", items: ["Three deployed portfolio apps", "Open-source contributions", "Interview preparation & applications"] },
    ],
  },
  "UX/UI Designer": {
    summary: "Pair visual craft with user research to design products people can actually use.",
    schoolPrep: [
      "Sketch app and poster ideas in a notebook",
      "Try a free design tool such as Figma",
      "Ask friends and family to try your designs and give feedback",
    ],
    steps: [
      { year: "Year 1", title: "Design Foundations", items: ["Typography, colour & layout", "Figma fundamentals", "Sketching and critique practice"] },
      { year: "Year 2", title: "Research & Interaction", items: ["User interviews & usability testing", "Wireframing and prototyping", "Accessibility basics"] },
      { year: "Year 3", title: "Product Practice", items: ["End-to-end case studies", "Design systems", "Internship with a product team"] },
      { year: "Year 4", title: "Portfolio", items: ["Three deep case studies", "Personal brand and writing", "Freelance or full-time applications"] },
    ],
  },
  "Product Manager": {
    summary: "Combine user insight, business sense and technical literacy to guide a product.",
    schoolPrep: [
      "Lead a school club, event or group project",
      "Practise writing and presenting your ideas",
      "Help plan a small budget or school activity",
    ],
    steps: [
      { year: "Year 1", title: "Business Foundations", items: ["Product thinking & strategy", "Analytics and spreadsheets", "Communication and writing"] },
      { year: "Year 2", title: "Discovery", items: ["Customer interviews & surveys", "Roadmapping and prioritisation", "SQL and experiment design"] },
      { year: "Year 3", title: "Delivery", items: ["Agile delivery with engineers", "Metrics, funnels and A/B tests", "Product internship"] },
      { year: "Year 4", title: "Career Launch", items: ["Two shipped product case studies", "APM/PM interview practice", "Associate PM applications"] },
    ],
  },
  "Cybersecurity Analyst": {
    summary: "Learn to defend systems through networking, operating-system and incident skills.",
    schoolPrep: [
      "Learn safe internet and password habits",
      "Try beginner capture-the-flag puzzles",
      "Explore how computers and networks connect",
    ],
    steps: [
      { year: "Year 1", title: "IT Foundations", items: ["Networking & TCP/IP", "Linux and Windows administration", "Python scripting"] },
      { year: "Year 2", title: "Security Core", items: ["Threats, vulnerabilities & cryptography", "Firewalls, SIEM and logging", "OWASP Top 10 labs"] },
      { year: "Year 3", title: "Defence in Practice", items: ["Incident response playbooks", "Penetration-testing labs", "Security internship or CTFs"] },
      { year: "Year 4", title: "Career Launch", items: ["Home lab and write-ups", "Certification preparation", "SOC / analyst applications"] },
    ],
  },
  "Cloud Engineer": {
    summary: "Build reliable infrastructure and automation across cloud platforms.",
    schoolPrep: [
      "Get comfortable with computers, files and the internet",
      "Try a free cloud sandbox with a teacher's help",
      "Learn a little scripting with Python or JavaScript",
    ],
    steps: [
      { year: "Year 1", title: "Systems Foundations", items: ["Linux & networking", "Python or Bash scripting", "Git and version control"] },
      { year: "Year 2", title: "Cloud Core", items: ["AWS/Azure/GCP fundamentals", "Containers with Docker", "Databases and storage"] },
      { year: "Year 3", title: "Automation", items: ["Terraform & infrastructure as code", "Kubernetes and CI/CD", "Monitoring and cost control"] },
      { year: "Year 4", title: "Career Launch", items: ["Two production-style projects", "Cloud certification", "Platform / cloud role applications"] },
    ],
  },
  "Doctor (MBBS)": {
    summary: "Build science foundations in school, then train through medical entrance and clinical study.",
    schoolPrep: [
      "Focus on Biology, Chemistry and Physics in Classes 11–12",
      "Join science clubs or health-awareness activities",
      "Talk to doctors and read about medical entrance pathways",
    ],
    steps: [
      { year: "Year 1", title: "Foundation", items: ["Biology, chemistry and physics foundations", "Medical entrance preparation", "Communication and ethics basics"] },
      { year: "Year 2", title: "Pre-clinical", items: ["Anatomy, physiology and biochemistry", "Community health exposure", "Clinical observation and study skills"] },
      { year: "Year 3", title: "Clinical", items: ["Clinical rotations across specialities", "History-taking and examination", "Research or health-project work"] },
      { year: "Year 4", title: "Internship", items: ["Supervised hospital internship", "Licensing and entrance preparation", "Choose a specialisation direction"] },
    ],
  },
  "Pharmacist / Biotech Researcher": {
    summary: "Turn an interest in biology and chemistry into medicine, biotech or research work.",
    schoolPrep: [
      "Build strong Biology and Chemistry basics",
      "Try simple lab experiments with teacher guidance",
      "Read about medicines, vaccines and biotech discoveries",
    ],
    steps: [
      { year: "Year 1", title: "Foundation", items: ["Biology, chemistry and mathematics", "Lab safety and basic techniques", "Scientific writing"] },
      { year: "Year 2", title: "Core Science", items: ["Pharmacology or molecular biology", "Analytical techniques", "Data handling and statistics"] },
      { year: "Year 3", title: "Specialisation", items: ["Formulation, genetics or bioprocessing", "Research project", "Industry or lab internship"] },
      { year: "Year 4", title: "Career Launch", items: ["Dissertation or advanced project", "Regulatory and quality basics", "Pharma, biotech or research applications"] },
    ],
  },
  "Biomedical Engineer": {
    summary: "Use engineering to design the devices and systems that support healthcare.",
    schoolPrep: [
      "Strengthen Physics, Maths and Biology",
      "Try electronics, robotics or coding projects",
      "Explore how medical devices and sensors work",
    ],
    steps: [
      { year: "Year 1", title: "Foundations", items: ["Engineering maths and physics", "Programming and circuits", "Biology for engineers"] },
      { year: "Year 2", title: "Core", items: ["Biomaterials and biomechanics", "Sensors and instrumentation", "Signal processing"] },
      { year: "Year 3", title: "Systems", items: ["Medical imaging and devices", "Embedded systems", "Hospital or lab internship"] },
      { year: "Year 4", title: "Career Launch", items: ["Capstone medical-device project", "Regulatory and safety basics", "Medtech or healthcare applications"] },
    ],
  },
  "Chartered Accountant": {
    summary: "Build accounting, audit and finance skills through a professional qualification.",
    schoolPrep: [
      "Get comfortable with accounts, maths and spreadsheets",
      "Follow business and finance news",
      "Practise accuracy and clear written work",
    ],
    steps: [
      { year: "Year 1", title: "Foundation", items: ["Accounting and business law", "Economics and statistics", "Spreadsheet and communication skills"] },
      { year: "Year 2", title: "Core", items: ["Financial reporting", "Taxation and audit basics", "Cost and management accounting"] },
      { year: "Year 3", title: "Practice", items: ["Advanced accounting and audit", "Articleship or practical training", "Ethics and professional standards"] },
      { year: "Year 4", title: "Qualification", items: ["Final-level exam preparation", "Specialisation electives", "Audit, tax or finance role"] },
    ],
  },
  "Financial Analyst": {
    summary: "Learn to read markets and numbers, then turn them into investment and business decisions.",
    schoolPrep: [
      "Build maths and spreadsheet confidence",
      "Follow markets and simple company reports",
      "Try a school business or investment club",
    ],
    steps: [
      { year: "Year 1", title: "Foundation", items: ["Accounting and economics", "Statistics and Excel", "Business communication"] },
      { year: "Year 2", title: "Analysis", items: ["Financial modelling", "Valuation basics", "SQL and data visualisation"] },
      { year: "Year 3", title: "Practice", items: ["Equity or credit research project", "Risk and portfolio basics", "Finance internship"] },
      { year: "Year 4", title: "Career Launch", items: ["CFA or certification preparation", "Live market project", "Analyst or advisory applications"] },
    ],
  },
  "Business Manager / Entrepreneur": {
    summary: "Learn how teams, money and customers fit together to run a business.",
    schoolPrep: [
      "Lead a club, event or small team",
      "Try a small selling or fundraising project",
      "Read about founders and how businesses work",
    ],
    steps: [
      { year: "Year 1", title: "Foundations", items: ["Management and economics", "Accounting and marketing", "Communication and teamwork"] },
      { year: "Year 2", title: "Core", items: ["Operations and human resources", "Market research", "Spreadsheets and analytics"] },
      { year: "Year 3", title: "Practice", items: ["Business plan or startup project", "Internship with a company", "Negotiation and leadership practice"] },
      { year: "Year 4", title: "Career Launch", items: ["Launch a venture or case study", "Placement preparation", "Management trainee or founder path"] },
    ],
  },
  "Lawyer": {
    summary: "Build reasoning, writing and speaking skills, then train in law and legal practice.",
    schoolPrep: [
      "Read newspapers and debate current issues",
      "Join debate, MUN or mock-parliament activities",
      "Practise clear writing and argument structure",
    ],
    steps: [
      { year: "Year 1", title: "Foundations", items: ["Legal method and constitutional law", "Political science and history", "Legal writing"] },
      { year: "Year 2", title: "Core", items: ["Contracts, torts and criminal law", "Research and case analysis", "Moot court practice"] },
      { year: "Year 3", title: "Specialisation", items: ["Corporate, human-rights or tech law electives", "Internships with lawyers or NGOs", "Drafting and negotiation"] },
      { year: "Year 4", title: "Career Launch", items: ["Bar or entrance preparation", "Final dissertation or clinic", "Law-firm, litigation or policy applications"] },
    ],
  },
  "Journalist / Content Creator": {
    summary: "Turn curiosity and communication into reporting, storytelling and media work.",
    schoolPrep: [
      "Write for a school magazine or blog",
      "Practise interviewing and fact-checking",
      "Try photo, video or podcast projects",
    ],
    steps: [
      { year: "Year 1", title: "Foundations", items: ["Reporting and writing", "Media law and ethics", "Digital tools"] },
      { year: "Year 2", title: "Core", items: ["Feature writing and editing", "Research and data journalism", "Audio and video production"] },
      { year: "Year 3", title: "Practice", items: ["Newsroom or studio internship", "Build a public portfolio", "Specialise in a beat"] },
      { year: "Year 4", title: "Career Launch", items: ["Major reporting project", "Freelance or staff applications", "Personal brand and audience building"] },
    ],
  },
  "Psychologist / Counsellor": {
    summary: "Understand people and behaviour, then learn to support them with evidence-based practice.",
    schoolPrep: [
      "Listen to friends and notice how people behave",
      "Read about psychology and mental health",
      "Volunteer in school wellbeing or peer-support activities",
    ],
    steps: [
      { year: "Year 1", title: "Foundations", items: ["Introduction to psychology", "Research methods and statistics", "Communication skills"] },
      { year: "Year 2", title: "Core", items: ["Developmental and social psychology", "Cognitive and biological bases", "Interviewing practice"] },
      { year: "Year 3", title: "Practice", items: ["Counselling skills and ethics", "Field or community project", "Supervised practical work"] },
      { year: "Year 4", title: "Career Launch", items: ["Dissertation or case study", "Further training or registration path", "School, clinic or HR applications"] },
    ],
  },
  "Civil Services (IAS/IPS)": {
    summary: "Build general knowledge, writing and leadership skills for public administration.",
    schoolPrep: [
      "Read newspapers and follow current affairs",
      "Take part in debate, quizzes and student leadership",
      "Practise clear essay and answer writing",
    ],
    steps: [
      { year: "Year 1", title: "Foundations", items: ["History, polity and geography", "Economics and current affairs", "Essay and communication skills"] },
      { year: "Year 2", title: "Core", items: ["Public administration", "Ethics and governance", "Optional subject exploration"] },
      { year: "Year 3", title: "Practice", items: ["Answer writing and mock tests", "Field visits or social projects", "Interview and personality development"] },
      { year: "Year 4", title: "Career Launch", items: ["Full syllabus revision", "Prelims and mains practice", "Apply for state or central services"] },
    ],
  },
};

export const getRoadmap = (career: string): Roadmap => ROADMAPS[career] ?? DEFAULT_ROADMAP;

export const hasDedicatedRoadmap = (career: string): boolean => Boolean(ROADMAPS[career]);
