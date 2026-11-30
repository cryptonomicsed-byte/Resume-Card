// Seed content for the Assessment Answer Bank.
//
// The profile, resume text, and resume sections come verbatim from Justin's
// master resume (~/workspace/job-search/Justin_Albino_Resume.docx, read
// 2026-11-29) and his locked AI/support draft
// (~/workspace/job-search/resume-ai-support-content-draft.md). The factual
// Application Basics pre-answers are the specs he locked in conversation on
// 2026-11-29. Everything else in the questionnaire starts blank — the
// practice answers are his to give in the app.
//
// The questionnaire's practice sections are ORIGINAL practice items written
// in the public formats of five assessment vendors (per
// ~/workspace/job-search/assessment-questionnaires-accessible.md). No vendor
// publishes its live item bank; nothing here is a vendor's real item, and
// personality sections have no answer key — results match a role profile.

export const SEED_PROFILE = {
  fullName: "Justin Albino",
  email: "swibe.techgnosis@gmail.com",
  phone: "(920) 242-7791",
  addressLine: "1613 Columbia Arms Cir, Unit 144",
  city: "Kissimmee",
  state: "FL",
  zip: "34741",
  workAuthorized: 1,
  earliestStart: "As soon as possible",
  employmentType: "Full-time",
  minPay: "$21/hr",
  education: "High School Diploma — Gateway High School, Kissimmee, FL (June 2003)",
  portfolioUrl: "https://github.com/cryptonomicsed-byte",
  summary:
    "Operations leader with 27 years in kitchen and hospitality operations since age 15, managing high-volume teams, P&L performance, and customer satisfaction. Self-taught in AI-assisted software development since 2024 (entry level), with 100+ public repositories spanning AI agent systems, automation tooling, and full-stack applications. Combines deep hands-on operational leadership with entry-level technical troubleshooting. Seeking a remote role in customer support, technical support, or AI operations. Authorized to work in the United States. Available to start as soon as possible. Seeking full-time roles — $21/hr minimum.",
};

export const RESUME_TEXT = `JUSTIN ALBINO
1613 Columbia Arms Cir, Unit 144, Kissimmee, FL 34741 | (920) 242-7791 | swibe.techgnosis@gmail.com | github.com/cryptonomicsed-byte

PROFESSIONAL SUMMARY
Operations leader with 27 years in kitchen and hospitality operations since age 15, managing high-volume teams, P&L performance, and customer satisfaction. Self-taught in AI-assisted software development since 2024 (entry level), with 100+ public repositories spanning AI agent systems, automation tooling, and full-stack applications. Combines deep hands-on operational leadership with entry-level technical troubleshooting. Seeking a remote role in customer support, technical support, or AI operations.
Authorized to work in the United States. Available to start as soon as possible. Seeking full-time roles — $21/hr minimum.

CORE COMPETENCIES
Customer Experience: 20+ years resolving issues for high-volume guest bases
Technical Troubleshooting: Debug across full stack: code, APIs, networks, devices
Team Leadership: Managed teams up to 30+; hired, trained, and promoted staff
AI Tools & Automation: Daily driver of Claude Code, Gemini CLI; builds agent workflows
Process Improvement: Cut ticket times 18%, food waste 22%, labor conflicts 40%
Communication: Clear written and verbal communicator across phone, chat, and email

TECHNICAL SKILLS
Languages: JavaScript, TypeScript, Python, Rust, Move, Julia
AI / Automation: LLM integration, AI agent orchestration, workflow automation — Claude Code, Gemini CLI, DeepSeek, Ollama
Web & APIs: Node.js, React, Next.js, Express, REST APIs
Voice: Nostr signaling, WebRTC, speech-to-text / text-to-speech call pipeline
Tools: Git/GitHub, Docker, MongoDB, PostgreSQL, Linux, Tailscale networking

PROFESSIONAL EXPERIENCE
Independent Developer | AI Systems & Automation | Remote | Jan 2024 – Present
Self-taught software developer (entry level): direct AI agent workflows (Claude Code, Gemini CLI) to design, build, and ship software across 100+ public repositories as ongoing hands-on learning.
Built OSOVM, a deterministic simulation virtual machine (Julia) with cross-device ARM/x86 continuous-integration verification.
Built omokoda-agent, a Rust-based AI agent framework, and Vantage, a Python AI business platform with a live business directory and browser-based voice calling.
Shipped agent-phone, an open-source Nostr voice-signaling system (Python), and minipae, a portable memory bus for AI agents.
Developed CoreDNA brand-intelligence extraction, multi-agent development environments, and AI-driven content generation tools (TypeScript).
Built the agent-voice call path: Nostr signaling → WebRTC → speech-to-text → LLM → text-to-speech, verified working end-to-end in the browser.
Built the HelixMain DNA Foundry: a business's website and assets → versioned Business DNA profile card → agent config, with a DeepSeek writer and tiered change detection.
Built the Vantage onboarding flow: business card → directory page → browser 'Call now' button with dual QR codes (talk + review); scripted with helix-onboard.sh and build-from-cards.sh.
Built a video pipeline: script → AI illustrative clips → TTS narration → ffmpeg stitch with burned-in titles and captions (77-second vertical video).

Cook | Cheddar's Scratch Kitchen | Kissimmee, FL | Mar 2025 – Present
Cook | Cheddar's Scratch Kitchen | Columbus, GA | May 2023 – Feb 2025

Red Hat (Line Lead) | Twin Peaks | Columbus, GA | Sep 2019 – Apr 2023
Directed back-of-house operations for a high-volume sports lodge, managing 20+ staff across multiple stations.
Reduced food waste 22% via inventory forecasting, improving margins 4 percentage points.
Cut ticket times 18% during rush periods through standardized prep and plating protocols.
Maintained 100% health-inspection compliance over 4 years.

Line Lead / Kitchen Supervisor | Hooters | Kissimmee, FL | Jun 2014 – Aug 2019
Supervised a 15-person kitchen team in a high-energy, high-turnover environment.
Managed scheduling, prep coordination, and real-time quality control during $40K+ daily revenue shifts.
Reduced labor cost overruns with a cross-training program that increased shift flexibility 30%.

Restaurant Manager | Hardee's | Kissimmee, FL | Jul 2010 – May 2014
Owned full P&L for a franchise location generating $1.2M+ in annual revenue.
Managed 25+ employees; held monthly turnover under 15% in a 40%+ turnover industry.
Drove 12% same-store sales growth year-over-year; earned Manager of the Quarter 3 times.

Assistant Manager | Subway | Kissimmee, FL | Mar 2008 – Jun 2010
Supported the GM across a dual-location franchise territory: inventory, vendors, cash reconciliation.
Implemented a digital scheduling system that reduced labor conflicts 40%; trained 4 new hires to full productivity within two weeks.

Cook / Kitchen Lead | Applebee's | Kissimmee, FL | Mar 2001 – Feb 2008
Progressed from line cook to kitchen lead over 7 years; led 8-person closing teams and maintained quality standards.

EDUCATION
Gateway High School — Kissimmee, FL | High School Diploma, June 2003

GITHUB PORTFOLIO
github.com/cryptonomicsed-byte — 100+ public repositories. Selected projects:
helixmain — HelixMain AI services company — versioned Business DNA card system (github.com/cryptonomicsed-byte/helixmain)
card-protocol — business-card/0.1 spec, the card standard behind HelixMain (github.com/cryptonomicsed-byte/card-protocol)
agent-voice — browser voice-calling stack: Nostr → WebRTC → STT → LLM → TTS (github.com/cryptonomicsed-byte/agent-voice)
CoreDNA — brand-intelligence extraction toolkit (TypeScript) (github.com/cryptonomicsed-byte/CoreDNA)
Vantage — AI business platform with live directory and voice calling (Python) (github.com/cryptonomicsed-byte/Vantage)
OSOVM — deterministic simulation VM with cross-device CI (Julia) (github.com/cryptonomicsed-byte/OSOVM)
omokoda-agent — AI agent framework (Rust) (github.com/cryptonomicsed-byte/omokoda-agent)
minipae — portable memory bus for AI agents (Python) (github.com/cryptonomicsed-byte/minipae)
Swarmide2 — multi-agent AI development environment (TypeScript) (github.com/cryptonomicsed-byte/Swarmide2)
Npc-forge — AI-driven procedural character engine (TypeScript) (github.com/cryptonomicsed-byte/Npc-forge)
agent-phone — open-source Nostr voice-signaling system (Python) (github.com/cryptonomicsed-byte/agent-phone)`;

export type SeedSection = {
  kind: "experience" | "project" | "skills" | "education";
  title: string;
  org: string;
  location: string;
  period: string;
  body: string;
  link: string;
};

export const SEED_SECTIONS: SeedSection[] = [
  {
    kind: "experience",
    title: "Independent Developer — AI Systems & Automation",
    org: "Self-employed",
    location: "Remote",
    period: "Jan 2024 – Present",
    body: "Self-taught software developer (entry level): direct AI agent workflows (Claude Code, Gemini CLI) to design, build, and ship software across 100+ public repositories as ongoing hands-on learning.\nBuilt the agent-voice call path: Nostr signaling → WebRTC → speech-to-text → LLM → text-to-speech, verified working end-to-end in the browser.\nBuilt the HelixMain DNA Foundry: a business's website and assets → versioned Business DNA profile card → agent config, with a DeepSeek writer and tiered change detection.\nBuilt the Vantage onboarding flow: business card → directory page → browser 'Call now' button with dual QR codes (talk + review); scripted with helix-onboard.sh and build-from-cards.sh.\nBuilt a video pipeline: script → AI illustrative clips → TTS narration → ffmpeg stitch with burned-in titles and captions (77-second vertical video).",
    link: "",
  },
  {
    kind: "experience",
    title: "Cook",
    org: "Cheddar's Scratch Kitchen",
    location: "Kissimmee, FL",
    period: "Mar 2025 – Present",
    body: "",
    link: "",
  },
  {
    kind: "experience",
    title: "Cook",
    org: "Cheddar's Scratch Kitchen",
    location: "Columbus, GA",
    period: "May 2023 – Feb 2025",
    body: "",
    link: "",
  },
  {
    kind: "experience",
    title: "Red Hat (Line Lead)",
    org: "Twin Peaks",
    location: "Columbus, GA",
    period: "Sep 2019 – Apr 2023",
    body: "Directed back-of-house operations for a high-volume sports lodge, managing 20+ staff across multiple stations.\nReduced food waste 22% via inventory forecasting, improving margins 4 percentage points.\nCut ticket times 18% during rush periods through standardized prep and plating protocols.\nMaintained 100% health-inspection compliance over 4 years.",
    link: "",
  },
  {
    kind: "experience",
    title: "Line Lead / Kitchen Supervisor",
    org: "Hooters",
    location: "Kissimmee, FL",
    period: "Jun 2014 – Aug 2019",
    body: "Supervised a 15-person kitchen team in a high-energy, high-turnover environment.\nManaged scheduling, prep coordination, and real-time quality control during $40K+ daily revenue shifts.\nReduced labor cost overruns with a cross-training program that increased shift flexibility 30%.",
    link: "",
  },
  {
    kind: "experience",
    title: "Restaurant Manager",
    org: "Hardee's",
    location: "Kissimmee, FL",
    period: "Jul 2010 – May 2014",
    body: "Owned full P&L for a franchise location generating $1.2M+ in annual revenue.\nManaged 25+ employees; held monthly turnover under 15% in a 40%+ turnover industry.\nDrove 12% same-store sales growth year-over-year; earned Manager of the Quarter 3 times.",
    link: "",
  },
  {
    kind: "experience",
    title: "Assistant Manager",
    org: "Subway",
    location: "Kissimmee, FL",
    period: "Mar 2008 – Jun 2010",
    body: "Supported the GM across a dual-location franchise territory: inventory, vendors, cash reconciliation.\nImplemented a digital scheduling system that reduced labor conflicts 40%; trained 4 new hires to full productivity within two weeks.",
    link: "",
  },
  {
    kind: "experience",
    title: "Cook / Kitchen Lead",
    org: "Applebee's",
    location: "Kissimmee, FL",
    period: "Mar 2001 – Feb 2008",
    body: "Progressed from line cook to kitchen lead over 7 years; led 8-person closing teams and maintained quality standards.",
    link: "",
  },
  {
    kind: "project",
    title: "helixmain",
    org: "HelixMain ecosystem",
    location: "",
    period: "",
    body: "HelixMain AI services company; versioned Business DNA card system.",
    link: "https://github.com/cryptonomicsed-byte/helixmain",
  },
  {
    kind: "project",
    title: "card-protocol",
    org: "HelixMain ecosystem",
    location: "",
    period: "",
    body: "business-card/0.1 spec, the card standard behind HelixMain.",
    link: "https://github.com/cryptonomicsed-byte/card-protocol",
  },
  {
    kind: "project",
    title: "agent-voice",
    org: "HelixMain ecosystem",
    location: "",
    period: "",
    body: "Browser voice-calling stack (Nostr → WebRTC → STT → LLM → TTS).",
    link: "https://github.com/cryptonomicsed-byte/agent-voice",
  },
  {
    kind: "project",
    title: "CoreDNA",
    org: "HelixMain ecosystem",
    location: "",
    period: "",
    body: "Brand-intelligence extraction toolkit (TypeScript).",
    link: "https://github.com/cryptonomicsed-byte/CoreDNA",
  },
  {
    kind: "project",
    title: "Vantage",
    org: "HelixMain ecosystem",
    location: "",
    period: "",
    body: "Python AI business platform; live business directory with browser-based voice calling.",
    link: "https://github.com/cryptonomicsed-byte/Vantage",
  },
  {
    kind: "project",
    title: "OSOVM",
    org: "Agent & AI work",
    location: "",
    period: "",
    body: "Deterministic simulation virtual machine (Julia) with cross-device ARM/x86 continuous-integration verification.",
    link: "https://github.com/cryptonomicsed-byte/OSOVM",
  },
  {
    kind: "project",
    title: "omokoda-agent",
    org: "Agent & AI work",
    location: "",
    period: "",
    body: "Rust-based AI agent framework.",
    link: "https://github.com/cryptonomicsed-byte/omokoda-agent",
  },
  {
    kind: "project",
    title: "minipae",
    org: "Agent & AI work",
    location: "",
    period: "",
    body: "Portable memory bus for AI agents (Python).",
    link: "https://github.com/cryptonomicsed-byte/minipae",
  },
  {
    kind: "project",
    title: "Swarmide2",
    org: "Agent & AI work",
    location: "",
    period: "",
    body: "Multi-agent AI development environment (TypeScript).",
    link: "https://github.com/cryptonomicsed-byte/Swarmide2",
  },
  {
    kind: "project",
    title: "Npc-forge",
    org: "Agent & AI work",
    location: "",
    period: "",
    body: "AI-driven procedural character engine (TypeScript).",
    link: "https://github.com/cryptonomicsed-byte/Npc-forge",
  },
  {
    kind: "project",
    title: "agent-phone",
    org: "Agent & AI work",
    location: "",
    period: "",
    body: "Open-source Nostr voice-signaling system (Python).",
    link: "https://github.com/cryptonomicsed-byte/agent-phone",
  },
  {
    kind: "skills",
    title: "Core Competencies",
    org: "",
    location: "",
    period: "",
    body: "Customer Experience: 20+ years resolving issues for high-volume guest bases\nTechnical Troubleshooting: Debug across full stack: code, APIs, networks, devices\nTeam Leadership: Managed teams up to 30+; hired, trained, and promoted staff\nAI Tools & Automation: Daily driver of Claude Code, Gemini CLI; builds agent workflows\nProcess Improvement: Cut ticket times 18%, food waste 22%, labor conflicts 40%\nCommunication: Clear written and verbal communicator across phone, chat, and email",
    link: "",
  },
  {
    kind: "skills",
    title: "Technical Skills",
    org: "",
    location: "",
    period: "",
    body: "Languages: JavaScript, TypeScript, Python, Rust, Move, Julia\nAI / Automation: LLM integration, AI agent orchestration, workflow automation — Claude Code, Gemini CLI, DeepSeek, Ollama\nWeb & APIs: Node.js, React, Next.js, Express, REST APIs\nVoice: Nostr signaling, WebRTC, speech-to-text / text-to-speech call pipeline\nTools: Git/GitHub, Docker, MongoDB, PostgreSQL, Linux, Tailscale networking",
    link: "",
  },
  {
    kind: "education",
    title: "High School Diploma",
    org: "Gateway High School",
    location: "Kissimmee, FL",
    period: "June 2003",
    body: "",
    link: "",
  },
];

export type SeedQuestion = {
  slug: string;
  section: string;
  sectionLabel: string;
  formatLabel: string;
  prompt: string;
  scene?: string;
  qtype:
    | "text"
    | "longtext"
    | "choice"
    | "me_not_me"
    | "checklist"
    | "video_prompt"
    | "game_prompt";
  options?: string[];
  dimension?: string;
  correctAnswer?: string;
  explanation?: string;
};

// The 86-adjective checklist used in Predictive Index–style practice
// (two passes: how others expect you to behave / how you see yourself).
export const PI_ADJECTIVES: string[] = [
  "Accurate", "Adaptable", "Adventurous", "Analytical", "Assertive",
  "Authoritative", "Autonomous", "Cautious", "Cheerful", "Competitive",
  "Confident", "Conscientious", "Conservative", "Conventional", "Convincing",
  "Cooperative", "Courageous", "Creative", "Decisive", "Deliberate",
  "Determined", "Diligent", "Diplomatic", "Direct", "Disciplined",
  "Driven", "Easygoing", "Efficient", "Empathetic", "Enthusiastic",
  "Exacting", "Flexible", "Forceful", "Friendly", "Generous",
  "Gentle", "Helpful", "Imaginative", "Impulsive", "Independent",
  "Innovative", "Insightful", "Inspiring", "Intuitive", "Inventive",
  "Kind", "Logical", "Loyal", "Methodical", "Modest",
  "Objective", "Optimistic", "Organized", "Original", "Outgoing",
  "Passionate", "Patient", "Peaceful", "Perceptive", "Persistent",
  "Persuasive", "Precise", "Proactive", "Relaxed", "Reliable",
  "Reserved", "Resourceful", "Respectful", "Risk-taking", "Self-assured",
  "Self-reliant", "Sensitive", "Serious", "Sincere", "Sociable",
  "Spontaneous", "Steady", "Supportive", "Systematic", "Tactful",
  "Thorough", "Thoughtful", "Tolerant", "Trusting", "Understanding",
  "Warm",
];

const BASICS = "Application Basics";
const BASICS_FMT = "Your stored facts — the answers applications ask every time";
const TRAITIFY = "Me / Not Me Cards";
const TRAITIFY_FMT = "Practice · Traitify-style · Big Five · text cards written for practice, not the vendor's real items";
const PI = "Adjective Checklists";
const PI_FMT = "Practice · Predictive Index–style · two checklists of 86 adjectives · no answer key — results match a role profile";
const CCAT = "Timed Aptitude";
const CCAT_FMT = "Practice · Criteria CCAT/CBST-style · math, verbal & spatial · real test: 50 questions in 15 minutes";
const SHL = "Reasoning & Judgment";
const SHL_FMT = "Practice · SHL-style · numerical, verbal, inductive, deductive & situational judgment";
const AON = "Adaptive Aptitude";
const AON_FMT = "Practice · Aon G.A.T.E.–style · verbal, numerical & logical reasoning";
const VIDEO = "Video Interview";
const VIDEO_FMT = "Practice · one-way video (HireVue / Spark Hire / Jobma / Willo-style) · ~30s to think, 1–3 min to answer · the employer sets retakes · write the answer you'd say out loud, record a take if you want";
const GAMES = "Game-Based Assessment";
const GAMES_FMT = "Practice · Pymetrics/Harver, Arctic Shores, HireVue Games & Criteria Cognify-style · short games measure traits and cognition · trait games have no right answers — play naturally";
const SIMS = "Work Samples & Simulations";
const SIMS_FMT = "Practice · TestGorilla / Harver / eSkill-style · chat simulations, inbox exercises & typing tests — do the task the way the real thing asks";
const WRITTEN = "Written Answers";
const WRITTEN_FMT = "Practice · open-ended application essays · ~250 words is the common cap when one is given · answer in STAR shape";
const PHONE = "Phone Screen";
const PHONE_FMT = "Practice · recruiter phone screens run 10–30 min · answers are spoken, about 60–90 seconds each · write what you'd say";

export const SEED_QUESTIONS: SeedQuestion[] = [
  // ---- Application Basics (his locked facts) ----
  { slug: "basics-full-name", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Full legal name", qtype: "text" },
  { slug: "basics-email", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Email address", qtype: "text" },
  { slug: "basics-phone", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Phone number", qtype: "text" },
  { slug: "basics-address", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Full street address", qtype: "text" },
  { slug: "basics-city-state-zip", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "City, state, ZIP", qtype: "text" },
  { slug: "basics-work-authorized", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Are you authorized to work in the United States?", qtype: "choice", options: ["Yes", "No"] },
  { slug: "basics-earliest-start", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Earliest start date", qtype: "text" },
  { slug: "basics-employment-type", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Employment type you're looking for", qtype: "choice", options: ["Full-time", "Part-time", "Either"] },
  { slug: "basics-min-pay", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Minimum pay", qtype: "text" },
  { slug: "basics-education", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Highest education", qtype: "text" },
  { slug: "basics-food-safety", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "Do you hold a food safety certificate?", qtype: "choice", options: ["Yes — I hold the certificate", "No — I do not hold the certificate"] },
  { slug: "basics-worked-before", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "“Have you worked at this employer before?” — your standing rule", qtype: "longtext" },
  { slug: "basics-framing", section: "basics", sectionLabel: BASICS, formatLabel: BASICS_FMT, prompt: "How your experience is framed on applications", qtype: "longtext" },

  // ---- Traitify-style Me / Not Me cards (practice, text-described) ----
  ...(
    [
      ["Organized", "Your station is labeled, stocked, and ready before the rush hits.", "Conscientiousness"],
      ["Adventurous", "You'd try the new menu item nobody else wants to test first.", "Openness"],
      ["Calm", "Tickets are stacking up and your voice stays level.", "Emotional Stability"],
      ["Outgoing", "You strike up a conversation with a guest you've never met.", "Extraversion"],
      ["Detail-focused", "You catch the one plate that's missing its garnish.", "Conscientiousness"],
      ["Competitive", "You want your shift's numbers to beat yesterday's.", "Extraversion"],
      ["Patient", "A new hire asks the same question for the third time and you walk them through it again.", "Agreeableness"],
      ["Independent", "You'd rather run a station solo than split it with someone.", "Openness"],
      ["Creative", "You plate the special a different way just to see how it looks.", "Openness"],
      ["Reliable", "If you say you'll cover a shift, you're there — early.", "Conscientiousness"],
      ["Energetic", "You're still moving fast in hour nine of the shift.", "Extraversion"],
      ["Analytical", "You check the sales numbers to figure out why Tuesdays are slow.", "Openness"],
      ["Empathetic", "A coworker is having a rough day and you notice before they say anything.", "Agreeableness"],
      ["Bold", "You speak up in the meeting when you think the plan is wrong.", "Extraversion"],
      ["Methodical", "You follow the prep list in order, every single time.", "Conscientiousness"],
      ["Flexible", "The schedule changes at the last minute and you roll with it.", "Emotional Stability"],
      ["Curious", "You want to know how the new equipment works, not just that it works.", "Openness"],
      ["Team-oriented", "You jump on someone else's station when yours is caught up.", "Agreeableness"],
      ["Reserved", "You keep to yourself during the slow parts of a shift.", "Extraversion"],
      ["Persistent", "A recipe keeps failing and you keep adjusting until it's right.", "Conscientiousness"],
      ["Cheerful", "Guests comment that you're always in a good mood.", "Extraversion"],
      ["Cautious", "You double-check every order before it leaves the pass.", "Conscientiousness"],
      ["Natural leader", "When the kitchen gets slammed, people look to you for the call.", "Extraversion"],
      ["Imaginative", "You daydream up a food-truck concept in your spare time.", "Openness"],
      ["Easygoing", "A changed plan or a swapped shift doesn't ruin your day.", "Emotional Stability"],
      ["Worried", "You replay small mistakes in your head long after the shift ends.", "Emotional Stability"],
      ["Helpful", "You offer to train the new person before anyone asks you to.", "Agreeableness"],
      ["Precise", "Portions, temps, and times — you measure them, not eyeball them.", "Conscientiousness"],
    ] as const
  ).map(([word, scene, dimension], i) => ({
    slug: `traitify-${i + 1}`,
    section: "traitify",
    sectionLabel: TRAITIFY,
    formatLabel: TRAITIFY_FMT,
    prompt: word,
    scene,
    qtype: "me_not_me" as const,
    dimension,
  })),

  // ---- Predictive Index–style checklists ----
  {
    slug: "pi-expected",
    section: "pi",
    sectionLabel: PI,
    formatLabel: PI_FMT,
    prompt: "Checklist 1 — How do others EXPECT you to behave at work? Check every adjective that fits.",
    qtype: "checklist",
    options: PI_ADJECTIVES,
    dimension: "Expected self",
  },
  {
    slug: "pi-self",
    section: "pi",
    sectionLabel: PI,
    formatLabel: PI_FMT,
    prompt: "Checklist 2 — How do you see YOURSELF? Check every adjective that fits.",
    qtype: "checklist",
    options: PI_ADJECTIVES,
    dimension: "Self",
  },

  // ---- Criteria CCAT/CBST-style timed aptitude (practice, with key) ----
  {
    slug: "ccat-1", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "A kitchen sells 240 covers in 6 hours at an average ticket of $15. What is the total revenue?",
    qtype: "choice", options: ["$3,200", "$3,600", "$3,840", "$4,200"], dimension: "Math",
    correctAnswer: "$3,600", explanation: "240 × $15 = $3,600.",
  },
  {
    slug: "ccat-2", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "If 3 cooks can prep 90 portions in one hour, how many portions can 5 cooks prep in one hour at the same rate?",
    qtype: "choice", options: ["120", "135", "150", "180"], dimension: "Math",
    correctAnswer: "150", explanation: "Each cook preps 30 portions/hour; 5 × 30 = 150.",
  },
  {
    slug: "ccat-3", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "A recipe calls for 2.5 cups of flour per batch. How many cups are needed for 7 batches?",
    qtype: "choice", options: ["14", "16.5", "17.5", "18"], dimension: "Math",
    correctAnswer: "17.5", explanation: "2.5 × 7 = 17.5.",
  },
  {
    slug: "ccat-4", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "What is 15% of 260?",
    qtype: "choice", options: ["36", "39", "42", "45"], dimension: "Math",
    correctAnswer: "39", explanation: "260 × 0.15 = 39.",
  },
  {
    slug: "ccat-5", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "What number comes next in the series? 2, 6, 12, 20, 30, …",
    qtype: "choice", options: ["36", "40", "42", "44"], dimension: "Math",
    correctAnswer: "42", explanation: "Differences grow by 2 each step: +4, +6, +8, +10, so next is +12 → 42.",
  },
  {
    slug: "ccat-6", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "MANAGE is to SUPERVISE as COOK is to …",
    qtype: "choice", options: ["Eat", "Prepare", "Serve", "Order"], dimension: "Verbal",
    correctAnswer: "Prepare", explanation: "Supervise is what managing means in action; to cook is to prepare (food).",
  },
  {
    slug: "ccat-7", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "Which word does NOT belong with the others?",
    qtype: "choice", options: ["Whisk", "Ladle", "Spatula", "Hammer"], dimension: "Verbal",
    correctAnswer: "Hammer", explanation: "The other three are kitchen utensils.",
  },
  {
    slug: "ccat-8", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "All servers are staff. Some staff are trainers. Which statement can be concluded with certainty?",
    qtype: "choice",
    options: ["All servers are trainers", "No server is a trainer", "Some trainers are servers", "None of these can be concluded"],
    dimension: "Verbal",
    correctAnswer: "None of these can be concluded",
    explanation: "The trainers among the staff might or might not include servers — nothing about servers and trainers is certain.",
  },
  {
    slug: "ccat-9", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "A square sheet is folded in half, then folded in half again. A hole is punched through all layers in one corner. How many holes appear when the sheet is fully unfolded?",
    qtype: "choice", options: ["2", "3", "4", "8"], dimension: "Spatial",
    correctAnswer: "4", explanation: "Two folds make 4 layers, so the punch appears 4 times.",
  },
  {
    slug: "ccat-10", section: "ccat", sectionLabel: CCAT, formatLabel: CCAT_FMT,
    prompt: "A 3×3×3 cube is painted on all outside faces, then cut into 27 small cubes. How many small cubes have paint on exactly 2 faces?",
    qtype: "choice", options: ["6", "8", "12", "24"], dimension: "Spatial",
    correctAnswer: "12", explanation: "The edge cubes that aren't corners: 12 edges × 1 = 12.",
  },

  // ---- SHL-style reasoning & judgment (practice) ----
  {
    slug: "shl-1", section: "shl", sectionLabel: SHL, formatLabel: SHL_FMT,
    prompt: "A store's sales rose from $48,000 in January to $60,000 in February. What is the percentage increase?",
    qtype: "choice", options: ["12.5%", "20%", "25%", "30%"], dimension: "Numerical",
    correctAnswer: "25%", explanation: "($60,000 − $48,000) ÷ $48,000 = 25%.",
  },
  {
    slug: "shl-2", section: "shl", sectionLabel: SHL, formatLabel: SHL_FMT,
    prompt: "Last week Department A handled 320 tickets, Department B handled 240, and Department C handled 160. What fraction of all tickets did Department B handle?",
    qtype: "choice", options: ["1/4", "1/3", "2/5", "3/8"], dimension: "Numerical",
    correctAnswer: "1/3", explanation: "Total is 720; 240 ÷ 720 = 1/3.",
  },
  {
    slug: "shl-3", section: "shl", sectionLabel: SHL, formatLabel: SHL_FMT,
    prompt: "Passage: “The restaurant group reported that locations offering online ordering saw average order values 18% higher than locations without it. The group plans to add online ordering to all remaining locations next quarter.” Based ONLY on the passage, which statement is true?",
    qtype: "choice",
    options: [
      "Online ordering caused the higher order values",
      "Locations with online ordering had higher average order values",
      "All locations will have online ordering this quarter",
      "Order values rose 18% at locations without online ordering",
    ],
    dimension: "Verbal",
    correctAnswer: "Locations with online ordering had higher average order values",
    explanation: "The passage reports a difference, not a cause; rollout is next quarter, not this one.",
  },
  {
    slug: "shl-4", section: "shl", sectionLabel: SHL, formatLabel: SHL_FMT,
    prompt: "What comes next in the pattern? ▲ ● ▲ ● ● ▲ ● ● ● …",
    qtype: "choice", options: ["▲ Triangle", "● Circle"], dimension: "Inductive",
    correctAnswer: "▲ Triangle",
    explanation: "Each round adds one more circle after the triangle; after ●●● the pattern restarts with ▲.",
  },
  {
    slug: "shl-5", section: "shl", sectionLabel: SHL, formatLabel: SHL_FMT,
    prompt: "Every shift lead carries a radio. Dana is a shift lead. Marcus carries a radio. Which conclusion is certain?",
    qtype: "choice",
    options: ["Marcus is a shift lead", "Dana carries a radio", "Everyone with a radio is a shift lead", "Dana and Marcus work the same shift"],
    dimension: "Deductive",
    correctAnswer: "Dana carries a radio",
    explanation: "Dana is a shift lead, and every shift lead carries a radio. Marcus having a radio doesn't prove he's a lead.",
  },
  {
    slug: "shl-6", section: "shl", sectionLabel: SHL, formatLabel: SHL_FMT,
    prompt: "Situational judgment: Ten minutes before close, a guest says their order was wrong and they're upset. The kitchen is shutting down. What is the MOST effective first step?",
    qtype: "choice",
    options: [
      "Apologize, confirm what they ordered, and remake it",
      "Explain the kitchen is closing and offer only a refund",
      "Ask them to come back tomorrow instead",
      "Tell them the order matched the ticket",
    ],
    dimension: "Situational judgment",
    correctAnswer: "Apologize, confirm what they ordered, and remake it",
    explanation: "Practice guidance: acknowledge the problem and fix the order — service recovery comes before closing routine.",
  },
  {
    slug: "shl-7", section: "shl", sectionLabel: SHL, formatLabel: SHL_FMT,
    prompt: "Situational judgment: During a rush, you notice a coworker skipping the hand-washing step before handling food. What is the MOST effective first step?",
    qtype: "choice",
    options: [
      "Ignore it — the rush matters more",
      "Quietly remind them to wash before they touch food",
      "Call the health inspector",
      "Announce it loudly so the whole kitchen hears",
    ],
    dimension: "Situational judgment",
    correctAnswer: "Quietly remind them to wash before they touch food",
    explanation: "Practice guidance: correct it immediately and directly, without escalating or making a scene.",
  },
  {
    slug: "shl-8", section: "shl", sectionLabel: SHL, formatLabel: SHL_FMT,
    prompt: "Situational judgment: Two coworkers are arguing about station assignments in front of guests. What is the MOST effective first step?",
    qtype: "choice",
    options: [
      "Let them sort it out themselves",
      "Step in, assign stations for this shift, and revisit it after service",
      "Send both of them home",
      "Take the side of the one you agree with",
    ],
    dimension: "Situational judgment",
    correctAnswer: "Step in, assign stations for this shift, and revisit it after service",
    explanation: "Practice guidance: stop the public conflict, keep service moving, and handle the underlying issue later.",
  },

  // ---- Aon G.A.T.E.–style adaptive aptitude (practice) ----
  {
    slug: "aon-1", section: "aon", sectionLabel: AON, formatLabel: AON_FMT,
    prompt: "A support center resolves 85% of 340 tickets on first contact. How many tickets needed a follow-up?",
    qtype: "choice", options: ["49", "51", "55", "60"], dimension: "Numerical",
    correctAnswer: "51", explanation: "15% needed follow-up: 340 × 0.15 = 51.",
  },
  {
    slug: "aon-2", section: "aon", sectionLabel: AON, formatLabel: AON_FMT,
    prompt: "If all blorps are razzies and all razzies are lazzies, are all blorps lazzies?",
    qtype: "choice", options: ["Yes", "No", "Cannot tell"], dimension: "Logical",
    correctAnswer: "Yes", explanation: "Blorps sit inside razzies, which sit inside lazzies — so every blorp is a lazzie.",
  },
  {
    slug: "aon-3", section: "aon", sectionLabel: AON, formatLabel: AON_FMT,
    prompt: "Which word is closest in meaning to SWIFT?",
    qtype: "choice", options: ["Rapid", "Careful", "Heavy", "Quiet"], dimension: "Verbal",
    correctAnswer: "Rapid", explanation: "Swift means fast — rapid.",
  },
  {
    slug: "aon-4", section: "aon", sectionLabel: AON, formatLabel: AON_FMT,
    prompt: "What number comes next? 5, 10, 20, 40, …",
    qtype: "choice", options: ["50", "60", "80", "100"], dimension: "Numerical",
    correctAnswer: "80", explanation: "Each term doubles.",
  },
  {
    slug: "aon-5", section: "aon", sectionLabel: AON, formatLabel: AON_FMT,
    prompt: "Sam finishes before Jo. Jo finishes before Lee. Who finishes last?",
    qtype: "choice", options: ["Sam", "Jo", "Lee", "Cannot tell"], dimension: "Logical",
    correctAnswer: "Lee", explanation: "Order is Sam → Jo → Lee, so Lee is last.",
  },
  {
    slug: "aon-6", section: "aon", sectionLabel: AON, formatLabel: AON_FMT,
    prompt: "KEYBOARD is to COMPUTER as STEERING WHEEL is to …",
    qtype: "choice", options: ["Road", "Car", "Driver", "Engine"], dimension: "Verbal",
    correctAnswer: "Car", explanation: "Both are the control input for the machine they belong to.",
  },

  // ---- One-way video interview (practice) ----
  // Original prompts in the HireVue / Spark Hire / Jobma format. The stored
  // answer is the spoken answer written out, so an agent facing a real video
  // questionnaire can base its prep on it. dimension = the timing template.
  {
    slug: "video-1", section: "video", sectionLabel: VIDEO, formatLabel: VIDEO_FMT,
    prompt: "Tell me about yourself.",
    scene: "The opener on almost every one-way video interview. Hit the present (what you do now), a line of past (27 years in kitchens, now adding AI/support work), and why this role.",
    qtype: "video_prompt", dimension: "Think 30s · Answer up to 2 min",
  },
  {
    slug: "video-2", section: "video", sectionLabel: VIDEO, formatLabel: VIDEO_FMT,
    prompt: "Why do you want this job?",
    scene: "Name something specific about the role or company, then connect it to what you actually want next — don't read the job post back to them.",
    qtype: "video_prompt", dimension: "Think 30s · Answer up to 2 min",
  },
  {
    slug: "video-3", section: "video", sectionLabel: VIDEO, formatLabel: VIDEO_FMT,
    prompt: "Tell me about a time you dealt with a difficult customer.",
    scene: "Answer in STAR shape: the situation in one line, what you did, how it ended. Kitchens and support desks both count — pick the strongest real story.",
    qtype: "video_prompt", dimension: "Think 30s · Answer up to 3 min",
  },
  {
    slug: "video-4", section: "video", sectionLabel: VIDEO, formatLabel: VIDEO_FMT,
    prompt: "What is your greatest strength? Give an example.",
    scene: "One strength, one short real example that proves it. Reliability under pressure and training new people fast both have real stories behind them.",
    qtype: "video_prompt", dimension: "Think 30s · Answer up to 2 min",
  },
  {
    slug: "video-5", section: "video", sectionLabel: VIDEO, formatLabel: VIDEO_FMT,
    prompt: "Describe a time you went above and beyond.",
    scene: "A specific moment, not a habit: what happened, what you chose to do that wasn't required, and the result.",
    qtype: "video_prompt", dimension: "Think 30s · Answer up to 3 min",
  },
  {
    slug: "video-6", section: "video", sectionLabel: VIDEO, formatLabel: VIDEO_FMT,
    prompt: "Why should we hire you?",
    scene: "The closer. Two or three concrete points — years on the line, calm under rush, fast learner on new systems — then stop. Don't ramble past the point.",
    qtype: "video_prompt", dimension: "Think 30s · Answer up to 2 min",
  },

  // ---- Game-based assessment (practice) ----
  // Playable mini-games modeled on the published game types (balloon risk,
  // digit span, stop/go inhibition). Results are stored as the answer.
  // dimension = which mini-game renders.
  {
    slug: "game-balloon", section: "games", sectionLabel: GAMES, formatLabel: GAMES_FMT,
    prompt: "Balloon game — pump to earn points, bank them before it pops.",
    scene: "Modeled on the Pymetrics/Harver balloon (BART) game: every pump earns points but raises the chance the balloon pops and loses that balloon's points. Bank early for safety or push for more — the pattern of choices is what's measured. There is no right strategy.",
    qtype: "game_prompt", dimension: "balloon",
  },
  {
    slug: "game-digits", section: "games", sectionLabel: GAMES, formatLabel: GAMES_FMT,
    prompt: "Digit span — remember the number, type it back.",
    scene: "Modeled on HireVue's Digitspan and memory games in Cognify-style sets: a number flashes, then you reproduce it. Sequences get longer as you succeed. Working memory is what's measured.",
    qtype: "game_prompt", dimension: "digits",
  },
  {
    slug: "game-stopgo", section: "games", sectionLabel: GAMES, formatLabel: GAMES_FMT,
    prompt: "Stop / Go — tap on green, hold on red.",
    scene: "Modeled on the Pymetrics Stop game and go/no-go tasks: react fast to the go signal, but the real test is NOT reacting to the stop signal. Speed and self-control are both measured.",
    qtype: "game_prompt", dimension: "stopgo",
  },
  {
    slug: "game-faces", section: "games", sectionLabel: GAMES, formatLabel: GAMES_FMT,
    prompt: "Emotion-recognition games (Faces / E-Motions style) — your approach",
    scene: "Pymetrics' Faces, HireVue's E-Motions, and Cognify's Emotify show faces or scenes and ask what emotion is shown, sometimes in about 3 seconds per face. There's no way to study faces — note here how you'll approach it (trust the first read, watch the mouth and eyes, don't overthink).",
    qtype: "game_prompt", dimension: "info",
  },
  {
    slug: "game-tower", section: "games", sectionLabel: GAMES, formatLabel: GAMES_FMT,
    prompt: "Planning games (Tower / Pathfinder style) — your approach",
    scene: "Tower-style games ask you to rebuild a stack or reach a target in the fewest moves, planning before you touch anything. Note your approach here (plan the whole sequence first, work backwards from the target, don't rush the first move).",
    qtype: "game_prompt", dimension: "info",
  },
  {
    slug: "game-cards", section: "games", sectionLabel: GAMES, formatLabel: GAMES_FMT,
    prompt: "Card & reward games (Iowa Gambling style) — your approach",
    scene: "Card games in these sets deal decks that win big but lose bigger over time versus steady small decks. The measured trait is learning from losses. Note your approach (track which decks hurt, switch early, steady beats flashy over a long run).",
    qtype: "game_prompt", dimension: "info",
  },

  // ---- Work samples & simulations (practice) ----
  {
    slug: "sim-typing", section: "simulations", sectionLabel: SIMS, formatLabel: SIMS_FMT,
    prompt: "Typing test — 1 minute, accuracy counts.",
    scene: "Modeled on eSkill / Criteria / Harver typing tests: the clock starts on your first keystroke, pasting is blocked, and the score is net speed — gross WPM adjusted for errors (working average is about 38 net WPM). Type the passage exactly.",
    qtype: "game_prompt", dimension: "typing",
  },
  {
    slug: "sim-chat", section: "simulations", sectionLabel: SIMS, formatLabel: SIMS_FMT,
    prompt: "Customer chat simulation — handle the conversation.",
    scene: "Modeled on Harver's chat assessment (about 12 minutes, several customers, pick the best reply) and TestGorilla's AI-customer simulations: read the customer's message, check what you know, pick the reply that solves it without making promises you can't keep.",
    qtype: "game_prompt", dimension: "chat",
  },
  {
    slug: "sim-inbox", section: "simulations", sectionLabel: SIMS, formatLabel: SIMS_FMT,
    prompt: "Inbox exercise — it's 8:55 AM, your shift starts at 9. Check the 3 things you handle FIRST.",
    scene: "In-basket exercises drop a pile of messages on you and score what you prioritize. These eight just landed; pick the three that genuinely can't wait until after the morning rush.",
    qtype: "checklist",
    options: [
      "A guest reports a nut allergy question about tonight's menu — they arrive at 6 PM",
      "The walk-in cooler is reading 48°F and climbing (food safety limit is 41°F)",
      "A coworker asks you to swap a shift next week",
      "The POS system pushed an update and one register won't log in — doors open at 9",
      "A catering inquiry for next month wants a quote",
      "Your manager forwarded a 'when you have a minute' article to read",
      "A supplier shorted yesterday's produce order — tonight's special needs those items",
      "A customer left a 2-star review last night asking for a callback",
    ],
  },
  {
    slug: "sim-data-entry", section: "simulations", sectionLabel: SIMS, formatLabel: SIMS_FMT,
    prompt: "Data entry check — source record: “Order #4815 — M. Okafor — 12× napkins, 4× sanitizer, total $86.40 — deliver Fri.” Which entry is an exact match?",
    qtype: "choice",
    options: [
      "Order #4815 — M. Okafor — 12× napkins, 4× sanitizer, total $86.40 — deliver Fri",
      "Order #4815 — M. Okafor — 12× napkins, 4× sanitizer, total $84.60 — deliver Fri",
      "Order #4185 — M. Okafor — 12× napkins, 4× sanitizer, total $86.40 — deliver Fri",
      "Order #4815 — M. Okafor — 12× napkins, 4× sanitizer, total $86.40 — deliver Thu",
    ],
    dimension: "Data entry accuracy",
    correctAnswer: "Order #4815 — M. Okafor — 12× napkins, 4× sanitizer, total $86.40 — deliver Fri",
    explanation: "Each other option changes exactly one field — the total, the order number, or the day. Exact-match checks are scored on catching all of them.",
  },

  // ---- Written / essay answers (practice) ----
  {
    slug: "written-1", section: "written", sectionLabel: WRITTEN, formatLabel: WRITTEN_FMT,
    prompt: "Why are you the best candidate for this role?",
    scene: "The most common written application essay. Aim for ~250 words: lead with the match (years + the specific work), one proof story, close on what you'd do in the first weeks.",
    qtype: "longtext",
  },
  {
    slug: "written-2", section: "written", sectionLabel: WRITTEN, formatLabel: WRITTEN_FMT,
    prompt: "Describe your relevant experience.",
    scene: "Written STAR in paragraph form. For kitchen roles lead with the line; for support roles lead with customers, systems, and volume — same history, different front door.",
    qtype: "longtext",
  },
  {
    slug: "written-3", section: "written", sectionLabel: WRITTEN, formatLabel: WRITTEN_FMT,
    prompt: "Tell us about a time you worked as part of a team to get something done.",
    scene: "Pick a rush, a catering push, or a training sprint. Say what the team faced, your part in it, and the result — 'we' for the win, 'I' for your actions.",
    qtype: "longtext",
  },
  {
    slug: "written-4", section: "written", sectionLabel: WRITTEN, formatLabel: WRITTEN_FMT,
    prompt: "Describe a mistake you made at work and what you learned from it.",
    scene: "A real, contained mistake — owned plainly, fixed, and followed by the habit you built so it doesn't repeat. Never blame a coworker or a customer.",
    qtype: "longtext",
  },

  // ---- Phone screen (practice) ----
  {
    slug: "phone-1", section: "phone", sectionLabel: PHONE, formatLabel: PHONE_FMT,
    prompt: "Tell me about yourself.",
    scene: "The phone-screen opener — same story as the video version, but tighter: 60–90 seconds spoken, no camera, all voice. Present, past in one line, why this call.",
    qtype: "video_prompt", dimension: "Spoken · 60–90 seconds",
  },
  {
    slug: "phone-2", section: "phone", sectionLabel: PHONE, formatLabel: PHONE_FMT,
    prompt: "Walk me through your experience.",
    scene: "Recruiters listen for a clean chain: where, what you did, how long — without them having to pull it out of you. Hit the employers in order with one line each.",
    qtype: "video_prompt", dimension: "Spoken · 60–90 seconds",
  },
  {
    slug: "phone-3", section: "phone", sectionLabel: PHONE, formatLabel: PHONE_FMT,
    prompt: "Why are you looking to leave (or why did you leave) your last role?",
    scene: "Short, forward-looking, nothing negative about the employer. What you want next is the answer; the reason you left is just the bridge.",
    qtype: "video_prompt", dimension: "Spoken · about 30 seconds",
  },
  {
    slug: "phone-4", section: "phone", sectionLabel: PHONE, formatLabel: PHONE_FMT,
    prompt: "What pay are you looking for, and when can you start?",
    scene: "A knockout question — answered with your stored facts: full-time, $21/hr minimum, available to start as soon as possible. Say it plainly; screens end early over fuzzy answers here.",
    qtype: "video_prompt", dimension: "Spoken · about 30 seconds",
  },
  {
    slug: "phone-5", section: "phone", sectionLabel: PHONE, formatLabel: PHONE_FMT,
    prompt: "Do you have any questions for me?",
    scene: "The close of every screen. Never 'no.' Keep two or three ready — ask about the team, the schedule, and what the next step is.",
    qtype: "video_prompt", dimension: "Spoken · have 2–3 ready",
  },
];

// Stored answers seeded on first run only (when the profile table is
// empty — the seedContent handler inserts these solely on that first run,
// never over anything already stored). The basics are the factual
// pre-answers he locked on 2026-11-29; the Traitify entries are his own
// stored responses, exported from the live bank on 2026-11-29
// (answer-bank.json, 41 answers total) at his explicit request so a fresh
// clone comes up filled in exactly like the live app. His e-signature and
// the assistant API key are deliberately NOT part of the seed.
// Keyed by question slug.
export const SEED_ANSWERS: Record<string, string> = {
  "basics-full-name": "Justin Albino",
  "basics-email": "swibe.techgnosis@gmail.com",
  "basics-phone": "(920) 242-7791",
  "basics-address": "1613 Columbia Arms Cir, Unit 144, Kissimmee, FL 34741",
  "basics-city-state-zip": "Kissimmee, FL 34741",
  "basics-work-authorized": "Yes",
  "basics-earliest-start": "As soon as possible",
  "basics-employment-type": "Full-time",
  "basics-min-pay": "$21/hr minimum",
  "basics-education": "High School Diploma — Gateway High School, Kissimmee, FL (June 2003)",
  "basics-food-safety": "No — I do not hold the certificate",
  "basics-worked-before":
    "Answer No — unless the employer is in my job history: Applebee's, Subway, Hardee's, Hooters, Twin Peaks, Cheddar's Scratch Kitchen, or self-employed / Independent Developer. For those, answer Yes.",
  "basics-framing":
    "Restaurant & hospitality: specialist — 27 years in kitchens since age 15. AI / support roles: entry level, self-taught since 2024. Never use the word “expert.” Portfolio lists only job-relevant repos (about 169 public repos total), HelixMain ecosystem first.",
  // His stored Traitify-style Me / Not Me responses (all 28 cards, in seed
  // order) — his answers, given by him in the app, exported 2026-11-29.
  "traitify-1": "me",
  "traitify-2": "me",
  "traitify-3": "me",
  "traitify-4": "me",
  "traitify-5": "me",
  "traitify-6": "me",
  "traitify-7": "me",
  "traitify-8": "me",
  "traitify-9": "me",
  "traitify-10": "me",
  "traitify-11": "me",
  "traitify-12": "me",
  "traitify-13": "me",
  "traitify-14": "me",
  "traitify-15": "me",
  "traitify-16": "me",
  "traitify-17": "me",
  "traitify-18": "me",
  "traitify-19": "me",
  "traitify-20": "me",
  "traitify-21": "me",
  "traitify-22": "me",
  "traitify-23": "me",
  "traitify-24": "me",
  "traitify-25": "me",
  "traitify-26": "me",
  "traitify-27": "me",
  "traitify-28": "me",
};

// His own public links, given by Justin on 2026-11-29 (LinkedIn renamed to
// Justin Albino 2026-10-14; GitHub is also the profile's portfolio URL).
// Seeded once by URL through the same idempotent backfill as the Project
// Library; afterwards he edits them in the app and the seed never
// overwrites his edits. No other accounts are added — only the links he
// named. (He later asked for the HelixMain directory link to be left off
// the Links section entirely; the Links tab instead shows blank,
// fill-in-later slots for TikTok, YouTube, X, Facebook, and Threads, whose
// URLs he will enter himself — nothing is pre-filled for those.)
export type SeedProfileLink = {
  label: string;
  url: string;
  category: string;
  note: string;
};

export const SEED_PROFILE_LINKS: SeedProfileLink[] = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/binoelgua",
    category: "Professional",
    note: "His LinkedIn profile — use for the LinkedIn field on applications.",
  },
  {
    label: "GitHub",
    url: "https://github.com/cryptonomicsed-byte",
    category: "Portfolio",
    note: "His GitHub — also the portfolio URL on his profile and resume.",
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/thecryptologos",
    category: "Social",
    note: "His Instagram profile.",
  },
];

// Project Library seed: a representative slice of resumejob/free-project-course
// (https://github.com/resumejob/free-project-course), harvested 2026-11-29.
// Title + language + outbound link ONLY — no course content is copied. The
// full A–Z list lives in the repo; this is the starter inventory.
export type SeedProjectLink = { title: string; language: string; url: string };

export const SEED_PROJECT_LINKS: SeedProjectLink[] = [
  { title: "Build an LLM and RAG-based Chat Application using AlloyDB and LangChain", language: "Cloud Platform", url: "https://www.cloudskillsboost.google/focuses/93570?parent=catalog" },
  { title: "Build a BI Dashboard Using Looker Studio and BigQuery", language: "Cloud Platform", url: "https://www.cloudskillsboost.google/catalog_lab/1738" },
  { title: "Build an Android Application (AWS Amplify)", language: "Cloud Platform", url: "https://aws.amazon.com/getting-started/hands-on/build-android-app-amplify/" },
  { title: "Build a Full-Stack React Application (AWS Amplify)", language: "Cloud Platform", url: "https://aws.amazon.com/getting-started/hands-on/build-react-app-amplify-graphql/" },
  { title: "Ticket Booking app — Android Studio Project (Firebase & Kotlin)", language: "Android", url: "https://www.youtube.com/watch?v=N24NrBuqEoQ" },
  { title: "Build Your Own Lisp", language: "C/C++", url: "http://www.buildyourownlisp.com/" },
  { title: "Build Your Own Text Editor (kilo)", language: "C/C++", url: "https://viewsourcecode.org/snaptoken/kilo/" },
  { title: "A Million WebSockets and Go", language: "Go", url: "https://www.freecodecamp.org/news/million-websockets-and-go-cc58418460bb/" },
  { title: "Golang Project — Restaurant Management Backend", language: "Go", url: "https://www.youtube.com/watch?v=QQfyTmz3a18&list=PLQ9_95hffac8_0bj5oeCe4FdxeNZi0UJ2" },
  { title: "Build A Real-World HTML5 & CSS3 Responsive Website From Scratch", language: "HTML/CSS", url: "https://codingthesmartway.com/build-a-real-world-html5-css3-responsive-website-from-scratch/" },
  { title: "How to build an interpreter in Java", language: "Java", url: "https://www.javaworld.com/article/2076921/how-to-build-an-interpreter-in-java--part-1--the-basics.html" },
  { title: "Java Full-Stack: Hotel Booking App With Spring Boot, Spring Security & React", language: "Java", url: "https://www.youtube.com/watch?v=0XJu4Nnl0Kc" },
  { title: "Build a Real-Time Miro Clone With Next.js, React, Tailwind", language: "JavaScript", url: "https://www.youtube.com/watch?v=ADJKbuayubE" },
  { title: "How to Build a Chat Application using React, Redux, Redux-Saga, and Web Sockets", language: "JavaScript", url: "https://www.freecodecamp.org/news/how-to-build-a-chat-application-using-react-redux-redux-saga-and-web-sockets-47423e4bc21a/" },
  { title: "Full Stack Food Delivery App — React, Redux, Firebase", language: "JavaScript", url: "https://www.youtube.com/watch?v=kmU7uX3ZHJc" },
  { title: "A full-featured multi-tenant app with Laravel", language: "PHP", url: "https://medium.com/@ashokgelal/a-full-featured-multi-tenant-app-with-laravel-part-1-4049a3cc229d" },
  { title: "Web Browser Engineering", language: "Python", url: "https://browser.engineering/index.html" },
  { title: "Get Started With Django: Build a Portfolio App", language: "Python", url: "https://realpython.com/get-started-with-django-1/#share-your-knowledge-with-a-blog" },
  { title: "Building LLMs from the Ground Up: A 3-hour Coding Workshop", language: "Python", url: "https://www.youtube.com/watch?v=quh7z1q7-uc" },
  { title: "Ruby on Rails E-Commerce For Beginners", language: "Ruby", url: "https://www.youtube.com/watch?v=BMcF0yQ9dWg&list=PLl8zUt1K8heUDsRDGwXw-tj_6WJZOnENt&index=1" },
  { title: "Build Your Own Shell using Rust", language: "Rust", url: "https://www.joshmcguigan.com/blog/build-your-own-shell-rust/" },
  { title: "Command Line Apps in Rust (The Rust CLI Book)", language: "Rust", url: "https://rust-cli.github.io/book/index.html" },
  { title: "Beginners E-commerce App with SwiftUI", language: "Swift", url: "https://www.youtube.com/watch?v=jp2PbpzdZ9A" },
];
