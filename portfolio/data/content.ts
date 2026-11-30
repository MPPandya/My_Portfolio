// ─────────────────────────────────────────────────────────────
// Everything on the site comes from this file.
// Edit text, links and lists here; no need to touch components.
// Keep customer names, hostnames and client-specific details OUT.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Madhav",
  handle: "madhav", // shown in the terminal prompt
  role: "Senior Software Engineer and Splunk Engineer",
  company: "CrossRealms International",
  headline:
    "I write detections that catch what the perimeter missed, and build the web apps around them.",
  summary:
    "I work in security operations and solutions engineering: running Splunk, engineering detections across Windows and Linux estates, and helping customers get their deployments right. Outside of that I have built several full-stack projects as well.",
  email: "madhavpandya3011@gmail.com", // TODO
  github: "https://github.com/MPPandya", // TODO
  linkedin: "https://www.linkedin.com/in/madhav-pandya-349a2514a/", // TODO
  resume: "", // e.g. "/resume.pdf" (put the file in /public). Leave empty to hide.
};

// Rows rendered in the hero "search results" table
export const heroRows: [string, string][] = [
  ["role", "Senior Software Engineer and Splunk Engineer"],
  ["focus", "Splunk administration, detection engineering, customer deployments"],
  ["environment", "Mixed Windows and Linux"],
  ["also builds", "Full-stack web apps in Next.js"],
];

export type Detection = {
  name: string;
  technique: string; // MITRE ATT&CK ID(s)
  sources: string[];
  summary: string;
  approach: string[];
};

export const detections: Detection[] = [
  {
    name: "Phishing to execution kill chain",
    technique: "T1566, T1204",
    sources: ["Proofpoint email telemetry", "Sysmon"],
    summary:
      "Connects a suspicious email to what happened next on the recipient's machine.",
    approach: [
      "Joins email events to process creation on the recipient's endpoint within a time window.",
      "Email-to-username identity mapping is the backbone; without it the correlation falls apart.",
      "Sender domain matches are used as enrichment only, which keeps false positives down.",
    ],
  },
  {
    name: "SMB lateral movement by pairwise novelty",
    technique: "T1021.002",
    sources: ["CIM Network_Traffic (tstats)", "FortiGate"],
    summary:
      "Flags host pairs talking SMB for the first time, instead of only catching noisy scans.",
    approach: [
      "Builds a baseline of which source and destination pairs normally use SMB.",
      "Alerts on new pairs, catching quiet hands-on-keyboard movement that a fan-out rule misses.",
      "Runs on accelerated CIM data with a raw firewall-log fallback.",
    ],
  },
  {
    name: "Microsoft 365 sign-in anomalies",
    technique: "T1078.004",
    sources: ["Microsoft 365 audit logs"],
    summary: "Spots sign-ins from clients a user has never used before.",
    approach: [
      "Keeps a 90-day per-user baseline of user agents.",
      "Surfaces first-seen clients with the context an analyst needs to triage quickly.",
    ],
  },
  {
    name: "File deletion and tampering via object access auditing",
    technique: "T1070.004, T1485",
    sources: ["Windows Security events 4656 to 4670"],
    summary:
      "Reconstructs who touched, changed or deleted sensitive files from Windows audit events.",
    approach: [
      "Stitches handle requests, access and deletion events into one readable action.",
      "Tunes out system and backup noise so real deletions stand out.",
    ],
  },
];

export type Build = {
  name: string;
  stack: string[];
  summary: string;
  link?: string;
  repo?: string;
};

export const builds: Build[] = [
  {
    name: "Automatic Number Plate Recognition (ANPR) system",
    stack: ["Python", "Django", "Flask"],
    summary:
      "A system for recognizing automatic number plates using computer vision and machine learning techniques.",
    link: "https://github.com/MPPandya/ANPR-Admin", // TODO: live URL
    repo: "https://github.com/MPPandya/ANPR-Admin", // TODO: GitHub URL
  },
  {
    name: "College Tech fest website",
    stack: ["Python", "HTML", "CSS", "JavaScript"],
    summary:
      "A simple website for the college tech fest, showcasing events and activities.",
      link: "https://github.com/MPPandya/TechKshetra", // TODO: live URL
      repo: "https://github.com/MPPandya/TechKshetra", // TODO: GitHub URL
  },
];

export const skills: { area: string; items: string[] }[] = [
  { area: "SIEM", items: ["Splunk Enterprise", "SPL", "CIM and data models", "DB Connect", "Scripted inputs"] },
  { area: "Telemetry", items: ["Sysmon", "Windows Security events", "FortiGate", "Proofpoint", "Microsoft 365"] },
  { area: "Systems", items: ["Linux administration", "syslog-ng", "Windows"] },
  { area: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sanity"] },
];
