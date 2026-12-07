import { Project, SkillCategory, SocAlert, Certification, GitHubRepo, LeetCodeStats } from '../types.ts';

export const PERSONAL_INFO = {
  name: "Madhukar Pendalwar",
  role: "B.Tech Cyber Security Student (3rd Year)",
  heroRoleLine: "Cybersecurity | SOC & Blue Team | Cloud Security",
  tagline: "“Building secure systems and investigating digital threats.”",
  secondaryTagline: "SOC & Blue Team • Cloud Security • Digital Forensics • Cyber Investigation",
  email: "madhukarpendalwar43@gmail.com",
  institution: "Siddhartha Institute of Technology & Sciences, Hyderabad",
  location: "Hyderabad, India",
  expectedGraduation: "2028",
  cgpa: "6.56/10",
  github: "https://github.com/pendalwarmadhukar",
  githubUsername: "pendalwarmadhukar",
  linkedin: "https://www.linkedin.com/in/madhukar-pendalwar-2a5746348/",
  leetcode: "https://leetcode.com/u/Pendalwar_Madhukar126/",
  leetcodeUsername: "Pendalwar_Madhukar126",
  portfolioUrl: "https://portfolio-madhukar.vercel.app/",
  website: "https://portfolio-madhukar.vercel.app/",
  resumeUrl: "/Download%20Resume/Madhukar_Pendalwar_Cybersecurity_Resume.pdf",
  resumeFilename: "Madhukar_Pendalwar_Cybersecurity_Resume.pdf",
  formspreeId: (import.meta as any).env?.VITE_FORMSPREE_ID || "mvkgqkny",
  bio: "I am a 3rd-year B.Tech Cyber Security student focused on practical cybersecurity and security operations. My current interests include SOC & Blue Team operations, threat detection, security monitoring, digital forensics, cybercrime investigation, Linux, networking, and cloud security.\n\nI build hands-on security projects to understand how security events are detected, investigated, documented, and escalated in real-world environments. I am currently developing my skills toward SOC Analyst and Cybersecurity Internship opportunities.",
  careerFocus: [
    {
      title: "SOC & Blue Team",
      description: "Security monitoring, alert analysis, investigation and incident response.",
      icon: "ShieldAlert",
      accent: "cyan"
    },
    {
      title: "Cloud Security",
      description: "AWS security, IAM, CloudTrail, EC2, S3 and secure configurations.",
      icon: "Cloud",
      accent: "blue"
    },
    {
      title: "Cyber Investigation",
      description: "Cybersecurity investigation and analysis of suspicious activities.",
      icon: "Search",
      accent: "teal"
    },
    {
      title: "Digital Forensics",
      description: "Computer forensics and digital evidence concepts.",
      icon: "HardDrive",
      accent: "emerald"
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "SOC & Cybersecurity",
    icon: "Shield",
    skills: [
      "Cybersecurity",
      "SOC & Blue Team",
      "Information Security Engineering",
      "Security Monitoring",
      "Incident Response",
      "Ethical Hacking",
      "Internet Security"
    ]
  },
  {
    title: "Cloud Security",
    icon: "Cloud",
    skills: [
      "Amazon Web Services (AWS)",
      "Cloud Security",
      "AWS IAM",
      "AWS CloudTrail",
      "Amazon S3",
      "Amazon EC2",
      "AWS CLI",
      "Security Groups",
      "Role-Based Access Control (RBAC)"
    ]
  },
  {
    title: "Networking & Linux",
    icon: "Terminal",
    skills: [
      "Linux",
      "Kali Linux",
      "TCP/IP",
      "Network Security",
      "Weblogs"
    ]
  },
  {
    title: "Security Tools",
    icon: "Wrench",
    skills: [
      "Splunk",
      "Wazuh",
      "Wireshark",
      "Nmap",
      "Docker",
      "Trivy",
      "GitHub"
    ]
  },
  {
    title: "DevSecOps",
    icon: "GitBranch",
    skills: [
      "DevSecOps",
      "CI/CD",
      "Docker",
      "Trivy",
      "GitHub",
      "Version Control"
    ]
  },
  {
    title: "Programming & Development",
    icon: "Code2",
    skills: [
      "Data Structures & Algorithms (DSA)",
      "LeetCode Problem Solving (390+)",
      "Python",
      "C++",
      "C",
      "Java",
      "C#",
      "JavaScript",
      "SQL",
      "HTML",
      "CSS",
      "Node.js",
      "React.js",
      "MongoDB",
      "Flask"
    ]
  },
  {
    title: "Data & AI",
    icon: "BrainCircuit",
    skills: [
      "Machine Learning",
      "Pandas",
      "Data Analysis"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "sentineldesk-soc",
    title: "SentinelDesk — SOC Monitoring & Incident Response",
    category: "SOC & Incident Response",
    shortDescription: "A SOC dashboard prototype for reviewing simulated security alerts, severity-based triage, investigation status, escalation, and incident tracking.",
    overview: "SentinelDesk is a SOC training prototype. In a typical exercise, the analyst opens a simulated alert, checks its severity, records an investigation note, and marks the alert for escalation or closure. The dashboard keeps the notes and status together so another analyst can see what happened. This is a lab project, not a production SOC.",
    problemStatement: "Security operations teams require unified, real-time dashboards that consolidate alert triage, threat intelligence, incident tracking, and compliance reporting into a single platform — eliminating the need to context-switch across multiple disconnected tools during active incident response.",
    solution: "Built a React, Node.js, Express.js, and MongoDB dashboard with severity-based alert filtering, investigation-status workflows, and incident tracking for a simulated SOC environment.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Recharts", "Tailwind CSS", "JWT", "WebSocket"],
    architectureSteps: [
      "SIEM Ingestion",
      "Real-Time Stream",
      "Alert Triage",
      "Threat Intel",
      "Incident Response",
      "Compliance Report"
    ],
    keyFeatures: [
      "Severity-based alert views for prioritising simulated security events",
      "Incident status tracking across open, investigating, escalated, resolved, and false-positive states",
      "Analyst workflow for recording investigation notes and escalation actions"
    ],
    demoUrl: "https://sentineldesk-soc-nu.vercel.app",
    imageFallbackGradient: "from-slate-950 via-cyan-950 to-blue-950",
    customVisualType: "sentineldesk-soc"
  },
  {
    id: "vulnremedy-ai",
    title: "VulnRemedy AI — Vulnerability Findings & Remediation Workflow",
    category: "Vulnerability Management",
    shortDescription: "A vulnerability-management application for authorised web-target scans, severity-based findings, remediation tracking, and re-scan verification.",
    overview: "VulnRemedy AI turns a finding from an authorised review into a trackable task. The reviewer records the finding and its severity, documents the fix, then checks it again and records whether it remains open. AI explanations are suggestions for the reviewer, not changes the tool applies automatically.",
    problemStatement: "Security findings need a clear workflow so that teams can understand severity, track remediation work, and confirm whether a finding is still present after a fix.",
    solution: "Built a Python FastAPI backend and React/TypeScript frontend with persistent finding workflows using MongoDB or SQLite, plus optional AI-assisted explanations and remediation proposals.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "MongoDB", "SQLite"],
    architectureSteps: ["Authorised Target", "Scan", "Findings", "Remediation Review", "Re-scan Verification"],
    keyFeatures: [
      "Authorised target registration and scan-result tracking",
      "Severity-based finding management and remediation history",
      "AI-assisted explanations and proposed fixes that require human review",
      "Re-scan workflow to verify whether findings remain"
    ],
    imageFallbackGradient: "from-emerald-950 via-slate-900 to-cyan-950"
  },
  {
    id: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    category: "Machine Learning & Security",
    shortDescription: "A machine learning project focused on identifying potentially fraudulent credit card transactions.",
    overview: "A predictive security analytics model designed to detect high-risk and fraudulent transaction behavior across highly imbalanced financial datasets.",
    problemStatement: "Legitimate transactions vastly outnumber fraudulent ones, making standard classification models prone to high false-negative rates in cyber fraud investigations.",
    solution: "Employed exploratory data analysis, class re-balancing techniques, and supervised machine learning algorithms with evaluation focused on Precision, Recall, and PR-AUC.",
    technologies: ["Python", "Pandas", "Machine Learning", "Data Analysis"],
    architectureSteps: [
      "Transaction",
      "Data Analysis",
      "ML Model",
      "Risk Detection",
      "Fraud Alert"
    ],
    keyFeatures: [
      "Data preprocessing and anomaly exploration using Python and Pandas",
      "Handling extreme class imbalance using precision-recall optimization",
      "Feature correlation analysis on transaction velocity and value deviations",
      "Real-time risk scoring output generating alerts for anomalous transactions"
    ],
    githubUrl: "https://github.com/pendalwarmadhukar/Credit-Card-Fraud-Detection",
    imageFallbackGradient: "from-violet-950 via-slate-900 to-slate-950",
    customVisualType: "fraud"
  },
  {
    id: "netsentinel",
    title: "NetSentinel",
    category: "Network Security",
    shortDescription: "A Linux-based network security monitoring project using Bash and Nmap for system auditing, network scanning, exposure analysis, log analysis and risk identification.",
    overview: "NetSentinel is a lightweight, script-driven host and network auditing utility developed in Bash to automate security discovery, reconnaissance, open port surface identification, and system log hygiene checks.",
    problemStatement: "Manual port scanning and raw log inspection are time-intensive, frequently causing administrators to overlook unauthorized open ports or abnormal authentication bursts.",
    solution: "Automated network scanning via Nmap routines with automated diff detection, parsing Linux `/var/log/auth.log` and system journals to flag exposure points and potential brute-force behavior.",
    technologies: ["Linux", "Bash", "Nmap", "Networking", "Security Monitoring"],
    architectureSteps: [
      "Network",
      "Scan",
      "Exposure Analysis",
      "Log Analysis",
      "Risk Identification"
    ],
    keyFeatures: [
      "Automated Nmap service version detection and top-port sweep scripting",
      "Attack surface exposure analysis and unauthorized port change alerts",
      "Bash regex parsing for SSH auth failures and privilege escalation attempts",
      "Formatted markdown and terminal summary output for blue team review"
    ],
    githubUrl: "https://github.com/pendalwarmadhukar/NetSentinel",
    imageFallbackGradient: "from-cyan-950 via-slate-900 to-emerald-950",
    customVisualType: "netsentinel"
  },
  {
    id: "spamguard-ai",
    title: "SpamGuard-AI",
    category: "AI / Security",
    shortDescription: "An AI-based project focused on detecting and analyzing spam-related activity.",
    overview: "SpamGuard-AI utilizes machine learning and natural language classification techniques to inspect electronic communications and filter deceptive, unsolicited, or phishing-adjacent text.",
    problemStatement: "Unsolicited spam and modern phishing payloads constantly evolve phrasing to bypass traditional keyword blacklists and static mail filters.",
    solution: "Constructed an NLP-driven machine learning classification pipeline in Python that tokenizes text messages, extracts statistical n-gram features, and assigns an accurate spam probability index.",
    technologies: ["Python", "Machine Learning", "AI"],
    architectureSteps: [
      "Message Input",
      "Text Processing",
      "Feature Extraction",
      "ML Classifier",
      "Spam / Ham Classification"
    ],
    keyFeatures: [
      "Text preprocessing pipeline including stop-word removal and vectorization",
      "Supervised ML classification with high true-positive precision",
      "Feature weight inspection identifying high-risk keyword clusters",
      "Modular Python codebase allowing easy integration into email ingestion queues"
    ],
    githubUrl: "https://github.com/pendalwarmadhukar/SpamGuard-AI",
    imageFallbackGradient: "from-blue-950 via-slate-900 to-slate-950",
    customVisualType: "spamguard"
  }
];

export const SOC_ALERTS: SocAlert[] = [
  {
    id: "ALERT-8491",
    title: "Multiple Failed Logins",
    severity: "High",
    timestamp: "2026-09-24 07:42:18 UTC",
    sourceIp: "198.51.100.42 (External - AS13335)",
    destination: "auth.corp.internal (10.0.1.15:22)",
    username: "admin_svc",
    eventType: "SSH Authentication Failure Burst",
    status: "Under Investigation",
    analystAction: "Rate-limited source IP at ingress edge firewall; verified targeted service account status and initiated user notification.",
    investigationDetails: {
      mitreTactic: "T1110 - Brute Force (Password Spraying)",
      detectionSource: "Linux auth.log / Wazuh HIDS Rule 5712",
      description: "Observed 147 failed SSH authentication attempts within 90 seconds originating from an untrusted public IP range targeting default privileged usernames.",
      recommendedPlaybook: [
        "Correlate source IP against external threat intelligence feeds (AbuseIPDB / VirusTotal)",
        "Check destination host authentication logs for any successful sessions immediately following failures",
        "Enforce fail2ban jail rule or apply perimeter security group block",
        "Verify SSH key-only enforcement on external-facing jump hosts"
      ]
    }
  },
  {
    id: "ALERT-8492",
    title: "Suspicious Login",
    severity: "Critical",
    timestamp: "2026-09-24 06:14:02 UTC",
    sourceIp: "203.0.113.88 (Geo: Unrecognized ASN)",
    destination: "aws:console.aws.amazon.com",
    username: "dev_lead@cloud.internal",
    eventType: "Impossible Travel & Concurrent Session",
    status: "Open",
    analystAction: "Revoked active IAM sessions via AWS CLI; initiated temporary credential invalidation and forced MFA re-authentication.",
    investigationDetails: {
      mitreTactic: "T1078 - Valid Accounts (Cloud Accounts)",
      detectionSource: "AWS CloudTrail ConsoleLogin Event",
      description: "IAM user logged in from Mumbai (IST) and subsequently generated a concurrent active session from an unfamiliar foreign IP within 12 minutes.",
      recommendedPlaybook: [
        "Invoke AWS IAM RevokeUserSessions command",
        "Review CloudTrail history for any unauthorized policy changes, role assumptions, or access key generation",
        "Contact account owner through verified out-of-band channel",
        "Rotate access keys and reset user console credentials"
      ]
    }
  },
  {
    id: "ALERT-8493",
    title: "Phishing Attempt",
    severity: "Medium",
    timestamp: "2026-09-24 04:55:30 UTC",
    sourceIp: "192.0.2.140 (Mail Relay)",
    destination: "finance-team@internal.org",
    username: "finance_payroll",
    eventType: "Inbound Email with Malicious Link / Typosquatted Domain",
    status: "Contained",
    analystAction: "Purged email artifact from employee mailboxes; added sender domain and associated URI to perimeter DNS sinkhole.",
    investigationDetails: {
      mitreTactic: "T1566.002 - Phishing: Spearphishing Link",
      detectionSource: "Secure Email Gateway (SEG) Heuristic Filter",
      description: "Inbound message purporting to be an urgent corporate payroll audit containing an obfuscated hyperlink pointing to a newly registered phishing domain.",
      recommendedPlaybook: [
        "Extract URL IOCs and submit for sandbox static inspection",
        "Query proxy and DNS query logs for any user click-throughs across the internal subnet",
        "Purge email from all recipient inboxes via message ID query",
        "Flag recipient account for targeted awareness reinforcement"
      ]
    }
  },
  {
    id: "ALERT-8494",
    title: "Malware Detection",
    severity: "Critical",
    timestamp: "2026-09-24 03:22:15 UTC",
    sourceIp: "10.0.4.112 (Workstation-ENG-08)",
    destination: "C:\\Users\\engineer\\AppData\\Local\\Temp\\updater.exe",
    username: "ws_user_m",
    eventType: "Endpoint AV Signature Match & Heuristic Dropper",
    status: "Under Investigation",
    analystAction: "Network-isolated infected host; captured memory dump and system triage artifact package for offline forensic analysis.",
    investigationDetails: {
      mitreTactic: "T1204 - User Execution / T1059 - Command & Scripting Interpreter",
      detectionSource: "EDR Agent (Trivy / Host Antivirus Event)",
      description: "Host agent alerted on suspicious binary execution spawned by a non-standard parent process attempting persistence via scheduled run keys.",
      recommendedPlaybook: [
        "Issue immediate endpoint host network quarantine",
        "Acquire volatile memory image and volatile process tree snapshot",
        "Calculate SHA256 file hashes and search SIEM for host lateral movement",
        "Remediate binary artifacts and restore host from verified clean baseline"
      ]
    }
  },
  {
    id: "ALERT-8495",
    title: "Unusual Network Traffic",
    severity: "Medium",
    timestamp: "2026-09-24 01:10:48 UTC",
    sourceIp: "10.0.2.85 (Database Staging Subnet)",
    destination: "185.220.101.5:443 (Known Tor Exit Node)",
    username: "system_db",
    eventType: "Anomalous Outbound Data Volume on Non-Standard Port",
    status: "Open",
    analystAction: "Blocked destination IP on VPC Network ACL; terminated outbound socket connection and initiated NetFlow packet inspection.",
    investigationDetails: {
      mitreTactic: "T1048 - Exfiltration Over Alternative Protocol",
      detectionSource: "VPC Flow Logs & Nmap / NetSentinel Audit",
      description: "Internal database host initiated an unscheduled 450 MB outbound encrypted transfer toward an external IP flagged as an anonymization gateway.",
      recommendedPlaybook: [
        "Immediately revoke egress security group allowance for target destination",
        "Examine NetFlow logs for total byte transfer volume and session duration",
        "Audit database query logs for large queries or table dump commands prior to connection",
        "Escalate to Incident Response Lead with complete NetFlow PCAP packet trace"
      ]
    }
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "advent-of-cyber-2025",
    title: "Advent of Cyber 2025",
    issuer: "TryHackMe",
    type: "Certificate of Completion",
    date: "25 January 2026",
    status: "Verified",
    description: "Completed 24 cybersecurity challenges and demonstrated understanding of cybersecurity fundamentals through consistency, tenacity, and continuous learning.",
    topics: [
      "Cybersecurity fundamentals",
      "Hands-on cyber challenges",
      "Continuous learning and problem solving"
    ],
    verificationNote: "Source certificate confirms these details.",
    badgeIcon: "Award",
    badgeLabel: "CYBERSECURITY CHALLENGE",
    category: "Challenges",
    achievement: "Completed 24 cybersecurity challenges",
    credentialId: "THM-CFDBNGQB34",
    imageUrl: "/certificates/advent-of-cyber-2025.png"
  },
  {
    id: "love-at-first-breach-ctf",
    title: "Love at First Breach - CTF",
    issuer: "TryHackMe",
    type: "Certificate of Completion",
    date: "24 February 2026",
    status: "Verified",
    description: "Completed real-world cybersecurity challenges demonstrating practical skills in offensive security and problem-solving.",
    topics: [
      "Offensive security",
      "Real-world challenge solving",
      "Security investigation and reasoning"
    ],
    verificationNote: "Source certificate confirms these details.",
    badgeIcon: "Award",
    badgeLabel: "CTF",
    category: "CTF",
    achievement: "600 Points | Rank 228",
    points: "600 Points",
    rank: "228",
    team: "cybers square",
    imageUrl: "/certificates/love-at-first-breach-ctf.png"
  },
  {
    id: "cybersecurity-fundamentals-ibm",
    title: "Cybersecurity Fundamentals",
    issuer: "IBM SkillsBuild",
    type: "Certification",
    date: "12 February 2026",
    status: "Verified",
    description: "A foundational cybersecurity learning credential covering key concepts and professional security awareness.",
    topics: [
      "Cybersecurity fundamentals",
      "Security concepts and awareness",
      "Practical learning and certification preparation"
    ],
    verificationNote: "The uploaded certificate confirms IBM SkillsBuild as the issuer and the Credly verification URL.",
    badgeIcon: "ShieldCheck",
    badgeLabel: "CERTIFICATION",
    category: "Certifications",
    achievement: "Verified IBM SkillsBuild credential",
    verificationUrl: "https://www.credly.com/badges/3b52f7a7-f5e1-4a74-b266-9d5169190310",
    imageUrl: "/certificates/cybersecurity-fundamentals-ibm.png"
  },
  {
    id: "hacker-holidays",
    title: "Hacker Holidays",
    issuer: "TryHackMe",
    type: "Certificate of Participation",
    date: "15 August 2026",
    status: "Verified",
    description: "Participated in Hacker Holidays, a TryHackMe cybersecurity challenge/event.",
    topics: [
      "Cybersecurity event participation",
      "Challenge-based learning",
      "Applied security thinking"
    ],
    verificationNote: "Source certificate confirms participation details.",
    badgeIcon: "Award",
    badgeLabel: "PARTICIPATION",
    category: "Participation",
    achievement: "Event participation",
    credentialId: "THM-DZ1VCVSWXX",
    imageUrl: "/certificates/hacker-holidays.png"
  },
  {
    id: "cold-start-ctf",
    title: "The Cold Start - CTF",
    issuer: "TryHackMe",
    type: "Certificate of Participation",
    date: "8 January 2026",
    status: "Verified",
    description: "Successfully completed The Cold Start CTF, solving real-world cybersecurity challenges and demonstrating practical skills in offensive security and problem-solving.",
    topics: [
      "CTF challenge execution",
      "Practical offensive security",
      "Problem solving under time constraints"
    ],
    verificationNote: "Source certificate confirms these details.",
    badgeIcon: "Award",
    badgeLabel: "CTF / PARTICIPATION",
    category: "CTF",
    achievement: "2160 Points",
    points: "2160 Points",
    imageUrl: "/certificates/cold-start-ctf.png"
  }
];

export const GITHUB_REPOS: GitHubRepo[] = [
  {
    name: "SpamGuard-AI",
    description: "An AI-based project focused on detecting and analyzing spam-related activity using machine learning algorithms.",
    technologies: ["Python", "Machine Learning", "NLP"],
    repoUrl: "https://github.com/pendalwarmadhukar/SpamGuard-AI",
    stars: 9,
    forks: 2,
    languageColor: "#10b981"
  },
  {
    name: "Credit-Card-Fraud-Detection",
    description: "A machine learning project focused on identifying potentially fraudulent credit card transactions across imbalanced data.",
    technologies: ["Python", "Pandas", "Scikit-Learn", "Data Analysis"],
    repoUrl: "https://github.com/pendalwarmadhukar/Credit-Card-Fraud-Detection",
    stars: 15,
    forks: 5,
    languageColor: "#06b6d4"
  },
  {
    name: "NetSentinel",
    description: "A Linux-based network security monitoring project using Bash and Nmap for system auditing, network scanning, and risk identification.",
    technologies: ["Bash", "Linux", "Nmap", "Networking"],
    repoUrl: "https://github.com/pendalwarmadhukar/NetSentinel",
    stars: 14,
    forks: 3,
    languageColor: "#8b5cf6"
  }
];

export const LEETCODE_STATS: LeetCodeStats = {
  username: "Pendalwar_Madhukar126",
  displayName: "Pendalwar Madhukar",
  profileUrl: "https://leetcode.com/u/Pendalwar_Madhukar126/",
  ranking: "336,530",
  totalSolved: 391,
  totalQuestions: 4069,
  easy: {
    solved: 140,
    total: 968
  },
  medium: {
    solved: 190,
    total: 2122
  },
  hard: {
    solved: 61,
    total: 979
  },
  badgesCount: 3,
  recentBadge: "50 Days Badge 2026",
  activeDays: 72,
  maxStreak: 31,
  annualSubmissions: 252,
  topTopics: [
    { name: "Algorithms", solved: 280 },
    { name: "Dynamic Programming", solved: 85 },
    { name: "Data Structures", solved: 195 },
    { name: "Binary Trees & Graphs", solved: 72 },
    { name: "Backtracking & Recursion", solved: 48 },
    { name: "Greedy & Math", solved: 64 }
  ],
  recentAccepted: [
    {
      title: "Longest Valid Parentheses",
      difficulty: "Hard",
      tags: ["String", "Dynamic Programming", "Stack"],
      solvedTime: "Recent",
      url: "https://leetcode.com/problems/longest-valid-parentheses/"
    },
    {
      title: "Path Sum",
      difficulty: "Easy",
      tags: ["Tree", "Depth-First Search", "Binary Tree"],
      solvedTime: "Recent",
      url: "https://leetcode.com/problems/path-sum/"
    },
    {
      title: "Generate Parentheses",
      difficulty: "Medium",
      tags: ["String", "Dynamic Programming", "Backtracking"],
      solvedTime: "Recent",
      url: "https://leetcode.com/problems/generate-parentheses/"
    },
    {
      title: "Stone Game VIII",
      difficulty: "Hard",
      tags: ["Array", "Math", "Dynamic Programming", "Game Theory"],
      solvedTime: "Recent",
      url: "https://leetcode.com/problems/stone-game-viii/"
    }
  ]
};

