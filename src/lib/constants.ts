/**
 * Static UI option lists (filter dropdowns, suggested prompts).
 * These are labels only — every piece of real data comes from the backend API.
 */

export const ticketStatusOptions = [
  { value: "all", label: "All statuses" },
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In progress" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];

export const ticketPriorityOptions = [
  { value: "all", label: "All priorities" },
  { value: "urgent", label: "Urgent" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export const faqCategoryOptions = [
  { value: "all", label: "All categories" },
  { value: "Admissions", label: "Admissions" },
  { value: "Academics", label: "Academics" },
  { value: "Examinations", label: "Examinations" },
  { value: "Fees & Finance", label: "Fees & Finance" },
  { value: "Campus Services", label: "Campus Services" },
  { value: "AI Assistant", label: "AI Assistant" },
];

/** Prompt chips shown on the assistant page (users still type their own questions). */
export const suggestedQuestions = [
  "How can I register for a semester?",
  "What are the CSE department requirements?",
  "Where can I find academic resources?",
  "How can I contact the university office?",
  "How do I submit a support ticket?",
];
