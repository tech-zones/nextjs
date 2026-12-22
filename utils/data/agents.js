// The AI agents you build. One place to edit: the homepage "Agents I build" cards, the Projects grid (AI filter),
// the chat assistant and the MCP server all read from here. Descriptions and tags are drafts: edit to match reality.
export const agents = [
  {
    id: 'email',
    icon: 'mail',
    title: 'Email Agent',
    projectName: 'AI Agent - Email Assistant (Mobile & Web)',
    description:
      'Triages the inbox, summarizes long threads, drafts replies in your tone and schedules follow-ups. Available on web and as a mobile app.',
    tags: ['LLM', 'Tool use', 'Mobile', 'Web'],
  },
  {
    id: 'data-analyst',
    icon: 'chart',
    title: 'Data Analyst Agent',
    projectName: 'AI Agent - Data Analyst',
    description:
      'Ask questions about your data in plain language. The agent writes and runs the queries, then returns tables, charts and a short explanation.',
    tags: ['LLM', 'SQL', 'Charts', 'Tool use'],
  },
  {
    id: 'project-management',
    icon: 'tasks',
    title: 'Project & Task Agent',
    projectName: 'AI Agent - Project & Task Management',
    description:
      'Turns meetings and messages into tasks, assigns owners and deadlines, tracks progress and sends reminders and status updates.',
    tags: ['LLM', 'Automation', 'Tool use'],
  },
  {
    id: 'incidents',
    icon: 'incident',
    title: 'Incident Agent',
    projectName: 'AI Agent - Incident Management',
    description:
      'Watches alerts and tickets, groups related incidents, suggests likely causes and runbook steps, and keeps stakeholders updated.',
    tags: ['LLM', 'Alerts', 'Runbooks', 'Tool use'],
  },
  {
    id: 'call-notes',
    icon: 'call',
    title: 'Call Notes Agent',
    projectName: 'AI Agent - Call Note Taking',
    description:
      'Takes notes during calls, then produces a summary with key decisions, action items and follow-ups.',
    tags: ['LLM', 'Speech-to-text', 'Summaries'],
  },
  {
    id: 'inventory',
    icon: 'stock',
    title: 'Inventory & Stock Agent',
    projectName: 'AI Agent - Inventory & Stock',
    description:
      'Tracks stock levels, answers questions about inventory in plain language, flags low stock and suggests what to reorder.',
    tags: ['LLM', 'Alerts', 'Tool use'],
  },
  {
    id: 'university-care',
    icon: 'school',
    title: 'University Care Agent',
    projectName: 'AI Agent - University Care',
    description:
      'A student-support assistant that answers questions on admissions, courses, schedules and policies, and hands complex cases to the right department.',
    tags: ['LLM', 'RAG', 'Knowledge base'],
  },
];
