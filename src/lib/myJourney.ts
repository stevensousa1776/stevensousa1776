interface Accomplishments {
  date: string;
  title: string;
  company: string;
  description: string;
  type: string;
  icon: string;
  isBlack?: boolean;
}

const baseURL = `/svgs/myJourney/`;

export const myJourney: Accomplishments[] = [
  {
    type: "work",
    date: "September 2025 – Present",
    title: "Software Engineer",
    company: "Symmons Industries, Inc.",
    description: [
      "● Sole mobile engineer and technical owner of Evolution, a production iOS and Android app built with React Native, TypeScript, and Expo. Own architecture, feature delivery, QA, release management, and production operations.",
      "● Built the mobile FacilitiesAI experience: incremental SSE parsing, streaming Markdown, conversation state, transcript reconciliation, and lifecycle-aware response notifications. Integrated existing AI services rather than developing or training models.",
      "● Implemented FacilitiesAI Voice on mobile with ElevenLabs WebSockets and native audio APIs, including bidirectional streaming, PCM processing, gapless playback, echo mitigation, turn-taking, and platform-specific audio sessions.",
      "● Engineered secure, idempotent Salesforce provisioning APIs with Java, Spring Boot, and PostgreSQL to automate property and user onboarding, with duplicate detection, concurrency-safe transactions, scoped authentication, and PII-redacted auditing.",
      "● Built fault-tolerant Salesforce contract synchronization using incremental SOQL queries, transactional cursors, cluster-locked scheduling, and persistent retries.",
      "● Automated mobile delivery with Expo Updates and EAS Workflows: development OTA deployments, Git tag-triggered production OTA updates, native builds, and store submissions. Standardized regression testing and release validation.",
    ].join("\n"),
    icon: `${baseURL}work.svg`,
    isBlack: true,
  },
  {
    type: "work",
    date: "December 2025 – Present",
    title: "Freelance Web Developer",
    company: "Silver Home Health Services",
    description:
      "● Built a responsive website for a non-medical, private-pay home care business, including service information and client contact workflows.\n● Implemented secure contact forms with Resend and Cloudflare Turnstile.",
    icon: `${baseURL}work.svg`,
    isBlack: true,
  },
  {
    type: "work",
    date: "August 2022 – September 2025",
    title: "Business Intelligence Developer (Engineering Administrator)",
    company: "Tech Etch, Inc.",
    description: [
      "● Collaborated with stakeholders to develop an early job delivery Power BI report, contributing to a $4.0M yearly revenue increase.",
      "● Created a SKU Health Power BI report analyzing internal SKU metrics, identifying over 150 SKUs for optimization.",
      "● Built a responsive reporting hub that consolidated deployed Power BI reports, overcoming default portal limitations and improving stakeholder access.",
      "● Automated a daily Power BI reporting task, saving 31 hours of manual effort annually.",
    ].join("\n"),
    icon: `${baseURL}work.svg`,
    isBlack: true,
  },
  {
    type: "education",
    date: "May 2025 · Summa Cum Laude",
    title: "Bachelor of Science in Computer Science",
    company: "Bridgewater State University",
    description:
      "Graduated summa cum laude. Foundation in software engineering, algorithms, databases, operating systems, and artificial intelligence.",
    icon: `${baseURL}education.svg`,
    isBlack: true,
  },
];
