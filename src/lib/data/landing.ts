export const howItWorks = [
  {
    step: "01",
    title: "Ask your question",
    description:
      "Type a question in plain English — registration, exams, fees, campus services — exactly like you would ask a classmate.",
    icon: "MessageSquareText",
  },
  {
    step: "02",
    title: "Get an instant answer",
    description:
      "The assistant replies straight away and keeps the conversation in your history, so you can pick up where you left off.",
    icon: "Sparkles",
  },
  {
    step: "03",
    title: "Escalate when you need a human",
    description:
      "If the answer does not solve it, create a support ticket and continue the conversation with the right university office.",
    icon: "LifeBuoy",
  },
] as const;

export const aiFeatures = [
  {
    title: "Campus-aware answers",
    description:
      "Built around the questions students actually ask — admissions, exams, fees and student services.",
    icon: "GraduationCap",
  },
  {
    title: "Saved conversations",
    description:
      "Every chat is stored on your account, so answers are always one click away.",
    icon: "FileSearch",
  },
  {
    title: "Suggested questions",
    description:
      "One-tap prompts for the questions students ask most, so you never face an empty box.",
    icon: "ListChecks",
  },
  {
    title: "Conversation history",
    description:
      "Return to previous chats, search them and pick up where you left off.",
    icon: "History",
  },
  {
    title: "Human hand-off",
    description:
      "Turn any unresolved question into a tracked support ticket without leaving the chat.",
    icon: "ArrowRightLeft",
  },
] as const;

export const supportCategories = [
  {
    title: "Admissions",
    description: "Application steps, document checklists and intake timelines.",
    icon: "ClipboardList",
  },
  {
    title: "Academics",
    description: "Registration, credit loads, course outlines and schedules.",
    icon: "BookOpen",
  },
  {
    title: "Examinations",
    description: "Schedules, seating, results and re-sit procedures.",
    icon: "FileCheck2",
  },
  {
    title: "Fees & Finance",
    description: "Payment status, receipts, instalment and scholarship FAQs.",
    icon: "Wallet",
  },
  {
    title: "IT Support",
    description: "Portal access, Wi-Fi, email and account recovery.",
    icon: "Router",
  },
  {
    title: "Campus Services",
    description: "Library, transport, student affairs and facilities.",
    icon: "Building2",
  },
] as const;

export const whyChoose = [
  {
    title: "Answers in seconds, not queues",
    description:
      "The assistant handles routine questions instantly, so the support team can focus on cases that truly need a person.",
    icon: "Timer",
  },
  {
    title: "One place for everything",
    description:
      "Announcements, resources, tickets and conversations live in a single, consistent dashboard.",
    icon: "LayoutGrid",
  },
  {
    title: "Traceable responses",
    description:
      "Every ticket keeps its status, priority and history in one thread you can return to at any time.",
    icon: "ScanSearch",
  },
  {
    title: "Built for every screen",
    description:
      "A responsive interface with light and dark themes, designed for laptops, tablets and phones.",
    icon: "MonitorSmartphone",
  },
] as const;

export const publicFooterLinks = [
  {
    title: "Product",
    links: [
      { label: "AI Assistant", href: "/dashboard/assistant" },
      { label: "Help Center", href: "/help-center" },
      { label: "Support Tickets", href: "/login" },
      { label: "Academic Resources", href: "/login" },
    ],
  },
  {
    title: "University",
    links: [
      { label: "About", href: "/about" },
      { label: "Announcements", href: "/help-center" },
      { label: "FAQs", href: "/faqs" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/signup" },
      { label: "Forgot password", href: "/forgot-password" },
      { label: "Staff sign in", href: "/login" },
    ],
  },
  {
    title: "Dashboards",
    links: [
      { label: "Student dashboard", href: "/dashboard" },
      { label: "Staff dashboard", href: "/staff" },
      { label: "Admin dashboard", href: "/admin" },
    ],
  },
];
