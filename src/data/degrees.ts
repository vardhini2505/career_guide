export type DegreeDifficulty = "Easy" | "Medium" | "Hard" | "Very Hard";
export type JobDemand = "Low" | "Medium" | "High" | "Very High";

export interface DegreeRouteState {
  stream: string;
  streamResults: { stream: string; score: number; emoji: string; description: string }[] | null;
  selectedDegree?: string;
}

export interface Degree {
  slug: string;
  name: string;
  stream: string;
  emoji: string;
  difficulty: DegreeDifficulty;
  demand: JobDemand;
  avgSalary: string;
  careers: string[];
  duration: string;
  entry: string;
  courses: string[];
  syllabus: { stage: string; topics: string[] }[];
  hiringAreas: string[];
  marketNote: string;
}

type DegreeInput = Omit<Degree, "slug">;

const makeDegree = (degree: DegreeInput): Degree => ({
  ...degree,
  slug: degree.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
});

export const DEGREE_CATALOG: Degree[] = [
  makeDegree({
    name: "B.Tech (Computer Science)", stream: "MPC (Science - Maths)", emoji: "💻", difficulty: "Hard", demand: "Very High", avgSalary: "₹6-25 LPA", careers: ["Software Engineer", "AI Engineer", "Data Scientist"], duration: "4 years", entry: "Usually requires Class 12 Physics and Mathematics plus an engineering entrance exam; requirements vary by institution.",
    courses: ["Programming and problem solving", "Data structures and algorithms", "Operating systems", "Database management systems", "Computer networks", "Artificial intelligence and machine learning", "Software engineering and cloud computing"],
    syllabus: [
      { stage: "Year 1 · Foundations", topics: ["Mathematics, physics and basic engineering", "Programming fundamentals", "Digital logic and communication"] },
      { stage: "Year 2 · Core computing", topics: ["Data structures and algorithms", "Object-oriented programming", "Operating systems and database systems"] },
      { stage: "Year 3 · Specialisation", topics: ["Computer networks and software engineering", "Choose electives such as AI, security or cloud", "Team projects and internship"] },
      { stage: "Year 4 · Practice", topics: ["Advanced electives", "Major design project", "Industry internship or research project"] },
    ],
    hiringAreas: ["IT services and product companies", "Startups and fintech", "Cloud, AI and cybersecurity teams", "Public-sector technology roles"],
    marketNote: "Broad hiring across software and digital services. Portfolio projects, internships and practical coding ability strongly shape entry-level opportunities.",
  }),
  makeDegree({
    name: "B.Tech (Electronics)", stream: "MPC (Science - Maths)", emoji: "⚡", difficulty: "Hard", demand: "High", avgSalary: "₹5-18 LPA", careers: ["VLSI Engineer", "Embedded Systems", "IoT Developer"], duration: "4 years", entry: "Usually requires Class 12 Physics and Mathematics plus an engineering entrance exam; check each college's eligibility.",
    courses: ["Circuit theory", "Analog and digital electronics", "Signals and systems", "Microprocessors and microcontrollers", "Embedded systems", "VLSI design", "Communication systems"],
    syllabus: [
      { stage: "Year 1 · Foundations", topics: ["Engineering mathematics and physics", "Electrical and electronic fundamentals", "Programming and workshop practice"] },
      { stage: "Year 2 · Electronics core", topics: ["Circuit analysis and analog electronics", "Digital logic and signals", "Electronic measurement"] },
      { stage: "Year 3 · Systems", topics: ["Microprocessors and embedded systems", "Communication systems", "VLSI and control electives"] },
      { stage: "Year 4 · Application", topics: ["Specialist electives", "Hardware design project", "Industry internship or capstone"] },
    ],
    hiringAreas: ["Semiconductor and chip design", "Telecommunications", "Embedded and automotive systems", "Electronics manufacturing and product R&D"],
    marketNote: "Opportunities span chip design, embedded products and telecom. Lab experience and proficiency with hardware design tools can distinguish graduates.",
  }),
  makeDegree({
    name: "B.Tech (Mechanical)", stream: "MPC (Science - Maths)", emoji: "⚙️", difficulty: "Hard", demand: "Medium", avgSalary: "₹4-12 LPA", careers: ["Design Engineer", "Manufacturing", "Automotive"], duration: "4 years", entry: "Usually requires Class 12 Physics and Mathematics with an engineering entrance route; institution rules differ.",
    courses: ["Engineering mechanics", "Engineering materials", "Thermodynamics", "Fluid mechanics", "Machine design", "Manufacturing processes", "Automation and computer-aided design"],
    syllabus: [
      { stage: "Year 1 · Foundations", topics: ["Mathematics, physics and engineering drawing", "Workshop and materials basics", "Introductory programming"] },
      { stage: "Year 2 · Engineering science", topics: ["Mechanics and strength of materials", "Thermodynamics and fluid mechanics", "Manufacturing processes"] },
      { stage: "Year 3 · Design and systems", topics: ["Machine design and CAD/CAM", "Heat transfer and machine dynamics", "Automation and electives"] },
      { stage: "Year 4 · Industry practice", topics: ["Plant or product design electives", "Major engineering project", "Industrial training"] },
    ],
    hiringAreas: ["Automotive and electric mobility", "Manufacturing and industrial automation", "Energy and aerospace", "Design, testing and maintenance"],
    marketNote: "Hiring is linked to manufacturing investment and sector cycles. CAD, automation, quality and hands-on plant experience improve employability.",
  }),
  makeDegree({
    name: "BSc (Data Science)", stream: "MPC (Science - Maths)", emoji: "📊", difficulty: "Medium", demand: "Very High", avgSalary: "₹5-20 LPA", careers: ["Data Analyst", "ML Engineer", "Business Analyst"], duration: "3 years", entry: "Class 12 Mathematics is commonly expected; exact subject and admission requirements vary by university.",
    courses: ["Statistics and probability", "Python programming", "Data structures and databases", "Data visualisation", "Machine learning", "Big-data systems", "Research methods and applied analytics"],
    syllabus: [
      { stage: "Year 1 · Quantitative base", topics: ["Calculus, linear algebra and probability", "Programming with Python", "Data handling and communication"] },
      { stage: "Year 2 · Analytics core", topics: ["Statistical inference and databases", "Data visualisation and exploratory analysis", "Algorithms and research methods"] },
      { stage: "Year 3 · Applied data science", topics: ["Machine learning and predictive modelling", "Big data or cloud electives", "Industry dataset capstone"] },
    ],
    hiringAreas: ["Technology and analytics teams", "Banking, insurance and consulting", "Retail, health and logistics", "Research and public services"],
    marketNote: "Data skills are used across many sectors, but job titles and expectations vary. Statistics, SQL, communication and demonstrable projects matter alongside modelling.",
  }),
  makeDegree({
    name: "B.Arch (Architecture)", stream: "MPC (Science - Maths)", emoji: "🏗️", difficulty: "Hard", demand: "Medium", avgSalary: "₹4-15 LPA", careers: ["Architect", "Urban Planner", "Interior Designer"], duration: "5 years", entry: "Typically requires Class 12 Mathematics and an architecture aptitude/entrance route; verify current council and college eligibility.",
    courses: ["Architectural design studio", "Building construction", "History of architecture", "Structures and building services", "Environmental design", "Urban planning", "Professional practice"],
    syllabus: [
      { stage: "Years 1–2 · Design foundations", topics: ["Visual communication and basic design", "Architectural history and theory", "Drawing, model-making and materials"] },
      { stage: "Years 3–4 · Building and city", topics: ["Design studios for buildings and public space", "Structures, services and construction", "Climate-responsive design and urban studies"] },
      { stage: "Year 5 · Professional practice", topics: ["Advanced studio and documentation", "Practice, contracts and regulations", "Thesis project and professional training"] },
    ],
    hiringAreas: ["Architecture and design practices", "Real estate and construction", "Urban planning and public agencies", "Interior, landscape and sustainability consultancies"],
    marketNote: "Work is often project-based and portfolios are central to hiring. Local construction activity, licensure requirements and design specialisation affect prospects.",
  }),
  makeDegree({
    name: "BSc (Mathematics / Statistics)", stream: "MPC (Science - Maths)", emoji: "📐", difficulty: "Medium", demand: "High", avgSalary: "₹4-15 LPA", careers: ["Actuary", "Researcher", "Quantitative Analyst"], duration: "3 years", entry: "Class 12 Mathematics is generally required; some statistics or honours programmes set higher subject cut-offs.",
    courses: ["Calculus and real analysis", "Linear algebra", "Abstract algebra", "Probability theory", "Statistical inference", "Operations research", "Numerical methods"],
    syllabus: [
      { stage: "Year 1 · Core methods", topics: ["Differential and integral calculus", "Linear algebra and analytic geometry", "Descriptive statistics and probability"] },
      { stage: "Year 2 · Theory", topics: ["Real analysis and algebra", "Statistical inference and distributions", "Differential equations or survey methods"] },
      { stage: "Year 3 · Applications", topics: ["Numerical methods and optimisation", "Operations research or advanced statistics", "Dissertation or applied project"] },
    ],
    hiringAreas: ["Banking, insurance and actuarial services", "Analytics and technology", "Government statistics and research", "Teaching and higher education"],
    marketNote: "Strong quantitative foundations transfer across industries. Actuarial and research pathways may require professional examinations or postgraduate study.",
  }),

  makeDegree({
    name: "MBBS", stream: "BiPC (Science - Biology)", emoji: "🩺", difficulty: "Very Hard", demand: "Very High", avgSalary: "₹8-30 LPA", careers: ["Doctor", "Surgeon", "Specialist"], duration: "5.5 years", entry: "Admission in India generally requires NEET-UG qualification and counselling; confirm current rules with official authorities.",
    courses: ["Anatomy", "Physiology", "Biochemistry", "Pathology and microbiology", "Pharmacology", "Medicine and surgery", "Community medicine and clinical rotations"],
    syllabus: [
      { stage: "Years 1–2 · Medical foundations", topics: ["Human anatomy, physiology and biochemistry", "Early clinical exposure and communication", "Pathology, microbiology and pharmacology"] },
      { stage: "Years 3–4 · Clinical training", topics: ["Community medicine and forensic medicine", "Medicine, surgery, paediatrics and obstetrics", "Clinical postings and case-based learning"] },
      { stage: "Final phase + internship", topics: ["Advanced clinical rotations across departments", "Compulsory rotating internship", "Registration and postgraduate entrance options"] },
    ],
    hiringAreas: ["Hospitals and clinics", "Government health services", "Community and public health", "Medical research and further specialisation"],
    marketNote: "Healthcare need is broad, while roles depend on registration, location and postgraduate training. The listed salary range is indicative and varies widely by sector and experience.",
  }),
  makeDegree({
    name: "BDS (Dental)", stream: "BiPC (Science - Biology)", emoji: "🦷", difficulty: "Hard", demand: "High", avgSalary: "₹5-15 LPA", careers: ["Dentist", "Oral Surgeon", "Orthodontist"], duration: "5 years", entry: "Admission generally requires NEET-UG and counselling in India; check current regulatory and institutional requirements.",
    courses: ["Dental anatomy and oral histology", "Dental materials", "Oral pathology", "Periodontics and conservative dentistry", "Oral surgery", "Orthodontics and prosthodontics", "Community dentistry"],
    syllabus: [
      { stage: "Years 1–2 · Basic and preclinical", topics: ["Human anatomy, physiology and biochemistry", "Dental anatomy and dental materials", "Preclinical laboratory practice"] },
      { stage: "Years 3–4 · Clinical dentistry", topics: ["Oral pathology and medicine", "Restorative, surgical and preventive dentistry", "Supervised patient care across specialties"] },
      { stage: "Internship · Practice", topics: ["Rotations through dental departments", "Community oral-health programmes", "Clinical documentation and patient communication"] },
    ],
    hiringAreas: ["Dental hospitals and clinics", "Private practice", "Public health and community dentistry", "Dental research and education"],
    marketNote: "Clinical skill, patient trust and location shape opportunities. Specialisation and independent practice require additional planning, investment and applicable registration.",
  }),
  makeDegree({
    name: "B.Pharm (Pharmacy)", stream: "BiPC (Science - Biology)", emoji: "💊", difficulty: "Medium", demand: "High", avgSalary: "₹3-10 LPA", careers: ["Pharmacist", "Drug Research", "Clinical Trials"], duration: "4 years", entry: "Eligibility commonly includes Class 12 Physics and Chemistry with Biology or Mathematics; confirm state and college rules.",
    courses: ["Pharmaceutical chemistry", "Pharmaceutics", "Pharmacology", "Pharmacognosy", "Pharmaceutical analysis", "Clinical pharmacy", "Regulatory affairs and quality assurance"],
    syllabus: [
      { stage: "Year 1 · Science base", topics: ["Human anatomy and physiology", "Pharmaceutical analysis and chemistry", "Basics of pharmaceutics"] },
      { stage: "Year 2 · Medicines", topics: ["Pharmacology and pharmacognosy", "Physical and organic pharmaceutical chemistry", "Microbiology and lab methods"] },
      { stage: "Year 3 · Industry and care", topics: ["Pharmaceutical technology and quality assurance", "Medicinal chemistry and clinical pharmacy", "Regulatory and professional practice"] },
      { stage: "Year 4 · Specialisation", topics: ["Advanced electives and research", "Hospital or industry practice", "Project and internship"] },
    ],
    hiringAreas: ["Pharmaceutical manufacturing", "Hospitals and community pharmacies", "Clinical research organisations", "Regulatory, quality and drug-safety teams"],
    marketNote: "India's pharmaceutical sector employs graduates in both patient-facing and manufacturing roles. Further study or registration may be needed for selected positions.",
  }),
  makeDegree({
    name: "BSc (Biotechnology)", stream: "BiPC (Science - Biology)", emoji: "🧬", difficulty: "Medium", demand: "High", avgSalary: "₹4-15 LPA", careers: ["Biotech Researcher", "Geneticist", "Lab Scientist"], duration: "3 years", entry: "Class 12 Biology is common; programme eligibility and laboratory prerequisites vary by university.",
    courses: ["Cell biology and genetics", "Biochemistry", "Molecular biology", "Microbiology", "Genetic engineering", "Bioinformatics", "Bioprocess technology"],
    syllabus: [
      { stage: "Year 1 · Life-science base", topics: ["Cell biology and biodiversity", "Biochemistry and basic chemistry", "Introductory laboratory skills"] },
      { stage: "Year 2 · Molecular systems", topics: ["Genetics and molecular biology", "Microbiology and immunology", "Biostatistics and bioinformatics"] },
      { stage: "Year 3 · Applied biotechnology", topics: ["Genetic engineering and bioprocessing", "Plant, animal or medical biotechnology electives", "Research project and lab placement"] },
    ],
    hiringAreas: ["Biopharma and diagnostics", "Biotechnology and life-science startups", "Agriculture and food science", "Research laboratories and higher education"],
    marketNote: "Research-heavy roles often favour postgraduate training and strong lab experience. Internships, quality systems and bioinformatics broaden entry pathways.",
  }),
  makeDegree({
    name: "BSc (Agriculture)", stream: "BiPC (Science - Biology)", emoji: "🌾", difficulty: "Medium", demand: "Medium", avgSalary: "₹3-10 LPA", careers: ["Agronomist", "Food Scientist", "Farm Manager"], duration: "4 years", entry: "Eligibility often accepts Biology, Agriculture or Mathematics combinations; entrance and subject rules vary by state and university.",
    courses: ["Agronomy", "Soil science", "Crop genetics and plant breeding", "Horticulture", "Agricultural economics", "Plant pathology and entomology", "Farm management and extension"],
    syllabus: [
      { stage: "Years 1–2 · Farm and crop foundations", topics: ["Agronomy, soils and crop production", "Plant biology and agricultural chemistry", "Fieldwork and farm management basics"] },
      { stage: "Year 3 · Production systems", topics: ["Plant breeding and crop protection", "Horticulture, irrigation and agricultural engineering", "Agricultural economics and extension"] },
      { stage: "Year 4 · Field practice", topics: ["Rural Agricultural Work Experience", "Project or practical placement", "Agri-enterprise and technology applications"] },
    ],
    hiringAreas: ["Agribusiness and input companies", "Food processing and supply chains", "Government agriculture services", "Agri-tech, banking and rural development"],
    marketNote: "Roles connect science with regional crops, markets and public programmes. Field experience, communication and knowledge of local agriculture are valuable.",
  }),
  makeDegree({
    name: "BAMS / BHMS", stream: "BiPC (Science - Biology)", emoji: "🌿", difficulty: "Hard", demand: "Medium", avgSalary: "₹4-12 LPA", careers: ["Ayurvedic Doctor", "Homeopathy Practitioner"], duration: "5.5 years", entry: "Admission pathways and eligibility for BAMS and BHMS differ; NEET-UG is generally required in India. Verify current official rules.",
    courses: ["Anatomy and physiology", "Foundations of Ayurveda or homeopathy", "Pathology and diagnostics", "Clinical medicine", "Pharmacology and therapeutics", "Preventive and community medicine", "Compulsory internship"],
    syllabus: [
      { stage: "Years 1–2 · Foundations", topics: ["Human anatomy, physiology and disease basics", "Study the selected system: Ayurveda or homeopathy", "Medical terminology and clinical observation"] },
      { stage: "Years 3–4 · Clinical study", topics: ["System-specific therapeutics and pharmacology", "Pathology, diagnostics and preventive care", "Supervised clinical postings"] },
      { stage: "Final phase + internship", topics: ["Advanced clinical subjects", "Compulsory supervised internship", "Professional registration and patient-care practice"] },
    ],
    hiringAreas: ["Registered clinics and hospitals", "AYUSH and public health services", "Wellness and preventive-care centres", "Teaching and research after further study"],
    marketNote: "Career scope and permitted practice depend on the exact qualification, registration and applicable regulations. BAMS and BHMS are distinct pathways with different curricula.",
  }),

  makeDegree({
    name: "B.Com + CA", stream: "Commerce", emoji: "📋", difficulty: "Very Hard", demand: "Very High", avgSalary: "₹8-25 LPA", careers: ["Chartered Accountant", "Auditor", "Tax Consultant"], duration: "3+3 years", entry: "A B.Com degree and the separate CA examination/training pathway can be started after Class 12; current professional rules apply.",
    courses: ["Financial accounting", "Corporate and business law", "Taxation", "Cost and management accounting", "Auditing and assurance", "Financial management", "Information systems and professional ethics"],
    syllabus: [
      { stage: "B.Com · Years 1–3", topics: ["Accounting, economics and business law", "Corporate finance, taxation and auditing", "Business analytics and commerce electives"] },
      { stage: "CA Foundation + Intermediate", topics: ["Accounting, business laws and quantitative aptitude", "Advanced accounting and corporate law", "Taxation, audit and financial management"] },
      { stage: "Practical training + CA Final", topics: ["Supervised practical training under current rules", "Advanced audit, finance and taxation", "Professional ethics and final assessments"] },
    ],
    hiringAreas: ["Audit and accounting firms", "Corporate finance and controllership", "Tax and advisory services", "Banks, consulting and public practice"],
    marketNote: "The CA qualification is a separate professional credential, not guaranteed by a B.Com degree. Exam progress, training and specialisation influence the timeline and opportunities.",
  }),
  makeDegree({
    name: "BBA", stream: "Commerce", emoji: "💼", difficulty: "Medium", demand: "High", avgSalary: "₹4-12 LPA", careers: ["Business Manager", "HR Manager", "Marketing"], duration: "3 years", entry: "Class 12 in any stream is commonly accepted; some institutions use entrance tests, interviews or minimum marks.",
    courses: ["Principles of management", "Financial and management accounting", "Marketing", "Human resources", "Business analytics", "Operations and supply chain", "Entrepreneurship and strategy"],
    syllabus: [
      { stage: "Year 1 · Business basics", topics: ["Management, economics and accounting", "Business communication and quantitative methods", "Digital tools and organisational behaviour"] },
      { stage: "Year 2 · Functional skills", topics: ["Marketing, finance and human resources", "Operations and business analytics", "Case studies and group projects"] },
      { stage: "Year 3 · Practice and focus", topics: ["Choose a functional specialisation", "Internship and applied business project", "Strategy and entrepreneurship"] },
    ],
    hiringAreas: ["Sales, marketing and operations", "Banking and financial services", "Human resources and consulting", "Startups and family businesses"],
    marketNote: "A BBA is a broad foundation rather than a job guarantee. Internships, communication, analytical skills and later specialisation can strengthen prospects.",
  }),
  makeDegree({
    name: "B.Com (Honours)", stream: "Commerce", emoji: "🏦", difficulty: "Medium", demand: "High", avgSalary: "₹3-10 LPA", careers: ["Accountant", "Financial Analyst", "Banking"], duration: "3 years", entry: "Class 12 commerce is common but not always mandatory; admission criteria and mathematics requirements vary by institution.",
    courses: ["Financial accounting", "Corporate accounting", "Business law", "Income tax", "Cost accounting", "Economics", "Financial markets and business statistics"],
    syllabus: [
      { stage: "Year 1 · Commerce core", topics: ["Financial accounting and business law", "Microeconomics and business mathematics", "Communication and digital literacy"] },
      { stage: "Year 2 · Finance and compliance", topics: ["Corporate and cost accounting", "Taxation, company law and statistics", "Banking and financial markets"] },
      { stage: "Year 3 · Advanced study", topics: ["Auditing and financial management", "Electives in analytics, tax or finance", "Applied project or internship"] },
    ],
    hiringAreas: ["Accounting and audit teams", "Banks and financial services", "Corporate operations and compliance", "Further study in CA, CMA, finance or management"],
    marketNote: "Entry roles commonly require practical spreadsheet, accounting-software and compliance skills. Professional certifications or postgraduate study can expand options.",
  }),
  makeDegree({
    name: "BBA + MBA", stream: "Commerce", emoji: "🚀", difficulty: "Hard", demand: "Very High", avgSalary: "₹8-30 LPA", careers: ["CEO", "Consultant", "Product Manager"], duration: "3+2 years", entry: "This usually means a BBA followed by a separate MBA admission process; entrance tests and work-experience rules vary.",
    courses: ["Management foundations", "Accounting and economics", "Marketing and operations", "Organisational behaviour", "Finance and business analytics", "Strategy and leadership", "MBA electives and consulting projects"],
    syllabus: [
      { stage: "BBA · Years 1–3", topics: ["Business foundations and quantitative methods", "Marketing, finance, people and operations", "Internship, specialisation and applied project"] },
      { stage: "MBA · Year 1", topics: ["Core management across finance, marketing and operations", "Leadership, economics and analytics", "Case-method and team projects"] },
      { stage: "MBA · Year 2", topics: ["Choose a focused elective pathway", "Internship or live consulting assignment", "Strategy capstone and placement preparation"] },
    ],
    hiringAreas: ["Consulting and corporate strategy", "Product, operations and marketing", "Financial services", "Startups and leadership development programmes"],
    marketNote: "The MBA is a separate postgraduate degree with its own selection process and costs. Outcomes depend strongly on institution, prior experience and specialisation.",
  }),
  makeDegree({
    name: "BSc (Economics)", stream: "Commerce", emoji: "📈", difficulty: "Medium", demand: "High", avgSalary: "₹5-18 LPA", careers: ["Economist", "Policy Analyst", "Data Analyst"], duration: "3 years", entry: "Mathematics is preferred or required by many programmes; eligibility differs across universities.",
    courses: ["Microeconomics", "Macroeconomics", "Mathematical economics", "Econometrics", "Public finance", "Development economics", "Statistics and data analysis"],
    syllabus: [
      { stage: "Year 1 · Economic thinking", topics: ["Microeconomics and macroeconomics", "Mathematics and statistics for economics", "Economic history and institutions"] },
      { stage: "Year 2 · Quantitative analysis", topics: ["Intermediate economic theory", "Econometrics and data tools", "Public and international economics"] },
      { stage: "Year 3 · Policy and research", topics: ["Development, labour or financial economics", "Applied policy analysis", "Research paper or data project"] },
    ],
    hiringAreas: ["Economic and market research", "Consulting and financial services", "Government and policy organisations", "Analytics teams and postgraduate research"],
    marketNote: "Quantitative economics graduates can work across policy and business. Econometric software, statistics and a strong writing sample improve entry options.",
  }),
  makeDegree({
    name: "CMA (Cost Accounting)", stream: "Commerce", emoji: "🧮", difficulty: "Hard", demand: "High", avgSalary: "₹6-20 LPA", careers: ["Cost Accountant", "Financial Controller"], duration: "3-4 years", entry: "The CMA is a professional qualification with Foundation, Intermediate and Final stages; confirm current eligibility and training requirements.",
    courses: ["Financial accounting", "Cost and management accounting", "Business laws and ethics", "Taxation", "Internal audit", "Financial management", "Strategic performance management"],
    syllabus: [
      { stage: "Foundation", topics: ["Fundamentals of accounting and business economics", "Business laws and quantitative aptitude", "Basic management concepts"] },
      { stage: "Intermediate", topics: ["Cost and financial accounting", "Direct and indirect taxation", "Operations, audit and financial management"] },
      { stage: "Final + practical training", topics: ["Corporate financial reporting and strategic cost management", "Risk, audit and performance analysis", "Training and professional examination requirements"] },
    ],
    hiringAreas: ["Manufacturing and cost control", "Corporate finance and budgeting", "Internal audit and compliance", "Consulting and public practice"],
    marketNote: "The qualification is valued in cost-sensitive organisations and manufacturing. Practical training and professional membership requirements should be checked with the institute.",
  }),

  makeDegree({
    name: "BA LLB (Law)", stream: "Arts / Humanities", emoji: "⚖️", difficulty: "Hard", demand: "High", avgSalary: "₹5-25 LPA", careers: ["Lawyer", "Judge", "Legal Advisor"], duration: "5 years", entry: "Integrated law programmes commonly admit students after Class 12 through institution or national entrance processes.",
    courses: ["Constitutional law", "Contract law", "Criminal law", "Civil procedure", "Legal research and writing", "Company and intellectual-property law", "Moot court and internships"],
    syllabus: [
      { stage: "Years 1–2 · Foundations", topics: ["Legal methods and constitutional principles", "Economics, political science and sociology", "Contracts, torts and legal writing"] },
      { stage: "Years 3–4 · Core practice", topics: ["Criminal and civil procedure", "Family, property and administrative law", "Moot courts, drafting and internships"] },
      { stage: "Year 5 · Specialisation", topics: ["Corporate, technology or public-law electives", "Dispute resolution and professional ethics", "Advanced internship and research project"] },
    ],
    hiringAreas: ["Law firms and chambers", "Corporate legal departments", "Courts and public services", "Policy, compliance and legal technology"],
    marketNote: "Legal practice requires meeting applicable enrolment rules. Writing, research, internships and chosen practice area influence opportunities and early earnings.",
  }),
  makeDegree({
    name: "B.Des (Design)", stream: "Arts / Humanities", emoji: "🎨", difficulty: "Medium", demand: "High", avgSalary: "₹4-18 LPA", careers: ["UX Designer", "Graphic Designer", "Product Designer"], duration: "4 years", entry: "Design aptitude assessments, portfolio tasks or interviews are common; selection and eligibility vary by institution.",
    courses: ["Design fundamentals", "Visual communication", "User research", "Interaction and interface design", "Prototyping", "Design history and materials", "Portfolio studio and professional practice"],
    syllabus: [
      { stage: "Year 1 · Design foundations", topics: ["Observation, drawing and form", "Colour, typography and visual systems", "Materials, making and design history"] },
      { stage: "Year 2 · Methods and mediums", topics: ["User-centred design and research", "Interaction, graphics or product studios", "Prototyping and design tools"] },
      { stage: "Year 3 · Specialisation", topics: ["Choose a design discipline", "Advanced studio and collaborative projects", "Industry internship"] },
      { stage: "Year 4 · Portfolio", topics: ["Final major project", "Testing and portfolio development", "Freelance, startup or industry practice"] },
    ],
    hiringAreas: ["Technology product teams", "Design consultancies and agencies", "Consumer brands and media", "Freelance and independent studios"],
    marketNote: "Portfolio quality and evidence of solving real user problems matter more than software familiarity alone. Demand varies by design specialisation and sector.",
  }),
  makeDegree({
    name: "BA (Journalism & Mass Comm)", stream: "Arts / Humanities", emoji: "📰", difficulty: "Medium", demand: "Medium", avgSalary: "₹3-12 LPA", careers: ["Journalist", "Content Creator", "PR Manager"], duration: "3 years", entry: "Class 12 in any stream is commonly accepted; language proficiency and entrance requirements differ by college.",
    courses: ["Reporting and news writing", "Media law and ethics", "Digital journalism", "Audio-visual production", "Public relations", "Advertising and audience research", "Media internship and portfolio"],
    syllabus: [
      { stage: "Year 1 · Media foundations", topics: ["Communication theory and media history", "Writing, reporting and interviewing", "Photography and audio-visual basics"] },
      { stage: "Year 2 · Production", topics: ["Editing, broadcast and digital storytelling", "Media law, ethics and fact-checking", "Advertising, PR and audience studies"] },
      { stage: "Year 3 · Practice", topics: ["Choose journalism, production or communication focus", "Newsroom or agency internship", "Published portfolio and capstone"] },
    ],
    hiringAreas: ["Newsrooms and digital publishers", "Public relations and corporate communication", "Advertising and production houses", "Independent media and content teams"],
    marketNote: "The media landscape changes quickly. A published portfolio, ethical reporting, multimedia skills and specialist subject knowledge support entry-level applications.",
  }),
  makeDegree({
    name: "BA (Psychology)", stream: "Arts / Humanities", emoji: "🧠", difficulty: "Medium", demand: "High", avgSalary: "₹3-15 LPA", careers: ["Psychologist", "Counselor", "HR"], duration: "3 years", entry: "Class 12 in any stream is commonly accepted. Professional clinical practice requires further recognised study and registration.",
    courses: ["Introduction to psychology", "Developmental psychology", "Social psychology", "Research methods and statistics", "Cognitive psychology", "Psychological assessment", "Counselling skills and ethics"],
    syllabus: [
      { stage: "Year 1 · Foundations", topics: ["Core psychological theories", "Biological and developmental psychology", "Observation and academic writing"] },
      { stage: "Year 2 · People and methods", topics: ["Social and cognitive psychology", "Research methods and statistics", "Personality and psychological assessment"] },
      { stage: "Year 3 · Applied study", topics: ["Counselling, organisational or health electives", "Ethics and supervised field exposure", "Research project"] },
    ],
    hiringAreas: ["Human resources and people operations", "Education and community programmes", "Research and user experience", "Further postgraduate training for specialist practice"],
    marketNote: "A bachelor's degree alone does not qualify someone for every psychologist or clinical role. Check current professional rules and pursue recognised postgraduate training for regulated work.",
  }),
  makeDegree({
    name: "BA (Political Science / History)", stream: "Arts / Humanities", emoji: "🏛️", difficulty: "Medium", demand: "Medium", avgSalary: "₹3-12 LPA", careers: ["Civil Services (IAS)", "Professor", "Researcher"], duration: "3 years", entry: "Class 12 in any stream is generally accepted; admission criteria and subject combinations depend on the university.",
    courses: ["Political theory", "Indian government and politics", "International relations", "Modern and ancient history", "Historical methods", "Public policy", "Research and academic writing"],
    syllabus: [
      { stage: "Year 1 · Foundations", topics: ["Political concepts and institutions", "Historical periods and source reading", "Academic writing and research basics"] },
      { stage: "Year 2 · India and the world", topics: ["Indian politics and constitutional government", "Modern history and international relations", "Public policy and comparative perspectives"] },
      { stage: "Year 3 · Research and application", topics: ["Choose a history or politics concentration", "Archival, field or policy research", "Dissertation or public-service preparation electives"] },
    ],
    hiringAreas: ["Public policy and civil services", "Research organisations and think tanks", "Education, publishing and museums", "Advocacy and development organisations"],
    marketNote: "Many pathways require competitive examinations or postgraduate qualifications. Research, clear writing and internships help translate the degree into early roles.",
  }),
  makeDegree({
    name: "BFA (Fine Arts)", stream: "Arts / Humanities", emoji: "🖼️", difficulty: "Medium", demand: "Medium", avgSalary: "₹3-10 LPA", careers: ["Artist", "Animator", "Art Director"], duration: "4 years", entry: "Portfolio reviews, studio aptitude tests or practical assessments are common; confirm each college's admissions process.",
    courses: ["Drawing and visual studies", "Painting or sculpture studio", "Art history", "Printmaking", "Digital media", "Exhibition practice", "Professional portfolio and arts management"],
    syllabus: [
      { stage: "Year 1 · Studio foundations", topics: ["Drawing, composition and colour", "Materials and visual culture", "Observation and foundational studio work"] },
      { stage: "Years 2–3 · Practice and focus", topics: ["Painting, sculpture, print or digital-media studios", "Art history and critical studies", "Exhibitions and collaborative projects"] },
      { stage: "Year 4 · Portfolio and practice", topics: ["Independent body of work", "Portfolio, exhibition and documentation", "Professional practice and capstone"] },
    ],
    hiringAreas: ["Animation, games and visual media", "Advertising and creative studios", "Galleries, museums and education", "Independent commissions and freelance work"],
    marketNote: "Careers often combine commissions, projects and salaried work. A focused portfolio, reliable delivery and business skills are important for sustainable practice.",
  }),
];

export const getDegreesByStream = (stream: string): Degree[] =>
  DEGREE_CATALOG.filter((degree) => degree.stream === stream);

export const getDegreeBySlug = (slug: string): Degree | undefined =>
  DEGREE_CATALOG.find((degree) => degree.slug === slug);

export const isDegreeRouteState = (value: unknown): value is DegreeRouteState => {
  if (!value || typeof value !== "object") return false;
  const state = value as Partial<DegreeRouteState>;
  const validResults = state.streamResults === null || (
    Array.isArray(state.streamResults) && state.streamResults.every((result) =>
      Boolean(result) && typeof result.stream === "string" && typeof result.score === "number" &&
      typeof result.emoji === "string" && typeof result.description === "string"
    )
  );

  return typeof state.stream === "string" && getDegreesByStream(state.stream).length > 0 && validResults &&
    (state.selectedDegree === undefined || DEGREE_CATALOG.some((degree) => degree.name === state.selectedDegree));
};