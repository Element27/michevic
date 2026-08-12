export const roadmapPhases = [
  {
    num: "01",
    title: "IT Basics",
    isRed: false,
    tags: [
      { label: "What is IT Ops?", type: "accent" },
      { label: "Service Desk Flow", type: "default" },
      { label: "Incident vs Request", type: "default" },
      { label: "IT Infrastructure", type: "default" },
      { label: "Operations Model", type: "default" },
      { label: "Support Tiers", type: "default" },
      { label: "Knowledge Base", type: "accent" }
    ]
  },
  {
    num: "02",
    title: "Service Desk",
    isRed: false,
    cols: [
      [
        { label: "Ticket Intake", type: "accent" },
        { label: "Priority Matrix", type: "default" },
        { label: "SLA Tracking", type: "default" },
        { label: "Escalation Path", type: "default" }
      ],
      [
        { label: "User Requests", type: "default" },
        { label: "Remote Support", type: "default" },
        { label: "Closure Notes", type: "accent" }
      ]
    ]
  },
  {
    num: "03",
    title: "Endpoint",
    isRed: false,
    cols: [
      [
        { label: "Device Inventory", type: "default" },
        { label: "Patch Status", type: "accent" },
        { label: "Security Baseline", type: "default" },
        { label: "Software Install", type: "default" }
      ],
      [
        { label: "Encryption Check", type: "default" },
        { label: "Policy Push", type: "default" },
        { label: "Remote Lock", type: "accent" }
      ]
    ]
  },
  {
    num: "04",
    title: "Access",
    isRed: false,
    tags: [
      { label: "Users", type: "accent" },
      { label: "Groups", type: "default" },
      { label: "Roles", type: "default" },
      { label: "MFA Rules", type: "default" },
      { label: "Access Review", type: "accent" },
      { label: "Privileged Access", type: "default" }
    ]
  },
  {
    num: "05",
    title: "Change",
    isRed: false,
    tags: [
      { label: "Change Log", type: "default" },
      { label: "Impact Check", type: "accent" },
      { label: "Approval Flow", type: "default" },
      { label: "Release Window", type: "default" },
      { label: "Rollback Plan", type: "accent" }
    ]
  },
  {
    num: "06",
    title: "Assets",
    isRed: false,
    cols: [
      [
        { label: "Hardware Assets", type: "default" },
        { label: "Software Assets", type: "accent" },
        { label: "License Count", type: "default" }
      ],
      [
        { label: "Owner Mapping", type: "default" },
        { label: "Lifecycle Status", type: "default" },
        { label: "CMDB Records", type: "accent" }
      ]
    ]
  },
  {
    num: "07",
    title: "Network",
    isRed: false,
    cols: [
      [
        { label: "DNS Records", type: "accent" },
        { label: "Firewall Rules", type: "default" },
        { label: "VPN Access", type: "default" },
        { label: "Traffic Health", type: "default" }
      ],
      [
        { label: "Uptime Checks", type: "default" },
        { label: "IP Inventory", type: "accent" },
        { label: "Port Review", type: "default" }
      ]
    ]
  },
  {
    num: "08",
    title: "Backup",
    isRed: false,
    tags: [
      { label: "Backup Jobs", type: "accent" },
      { label: "Restore Tests", type: "default" },
      { label: "Retention Rules", type: "default" }
    ]
  },
  {
    num: "09",
    title: "Monitoring",
    isRed: false,
    tags: [
      { label: "Metrics", type: "accent" },
      { label: "Logs", type: "default" },
      { label: "Alerts", type: "accent" }
    ]
  },
  {
    num: "10",
    title: "Infrastructure",
    isRed: false,
    tags: [
      { label: "Servers", type: "accent" },
      { label: "Storage", type: "default" },
      { label: "Virtual Hosts", type: "default" },
      { label: "Capacity Plan", type: "default" },
      { label: "Config Drift", type: "accent" },
      { label: "Health Checks", type: "default" }
    ]
  },
  {
    num: "11",
    title: "Security Ops",
    isRed: true,
    cols: [
      [
        { label: "Alert Triage", type: "red" },
        { label: "Phishing Review", type: "default" },
        { label: "Endpoint Detection", type: "red" },
        { label: "Threat Containment", type: "default" }
      ],
      [
        { label: "Vuln Scan", type: "red" },
        { label: "Patch Exceptions", type: "default" },
        { label: "Risk Ranking", type: "default" },
        { label: "Evidence Log", type: "red" }
      ]
    ]
  },
  {
    num: "12",
    title: "SaaS Apps",
    isRed: false,
    tags: [
      { label: "App Owners", type: "accent" },
      { label: "License Use", type: "default" },
      { label: "Renewals", type: "default" }
    ]
  },
  {
    num: "13",
    title: "FinOps",
    isRed: false,
    tags: [
      { label: "Cost Review", type: "accent" }
    ]
  },
  {
    num: "14",
    title: "Runbooks",
    isRed: false,
    description: "Standardised operational playbooks that define step-by-step procedures for recurring incidents, escalation paths, and system recovery — reducing MTTR and operator dependency."
  },
  {
    num: "15",
    title: "Automation",
    isRed: false,
    cols: [
      [
        { label: "Standard Tasks", type: "accent" },
        { label: "Self-Service", type: "default" },
        { label: "Scripted Actions", type: "default" }
      ],
      [
        { label: "Approval Triggers", type: "default" },
        { label: "Job Status", type: "accent" }
      ]
    ]
  },
  {
    num: "16",
    title: "AIOps",
    isRed: true,
    description: "AI-driven operational intelligence layer that correlates events, predicts failures, and reduces alert noise across the entire IT estate.",
    tags: [
      { label: "AI-Powered Insights", type: "red" },
      { label: "Predictive Analytics", type: "default" },
      { label: "Event Correlation", type: "default" }
    ]
  },
  {
    num: "17",
    title: "AI Support",
    isRed: true,
    cols: [
      [
        { label: "Ticket Summary", type: "red" },
        { label: "Signal Grouping", type: "default" },
        { label: "Anomaly Alerts", type: "red" },
        { label: "Chat Assist", type: "default" }
      ],
      [
        { label: "Human Approval", type: "default" },
        { label: "Model Guardrails", type: "red" },
        { label: "Action Logs", type: "default" },
        { label: "Feedback Loop", type: "red" }
      ]
    ]
  }
];
