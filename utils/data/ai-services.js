// What you offer in the "AI & Agents" section. Also exposed to the chat assistant and the MCP server.
export const aiServices = [
  {
    id: 'agents',
    title: 'AI Agents',
    description:
      'Task-oriented agents that plan, call tools and APIs, and hand off to a person when needed. From customer-care bots to inventory assistants.',
    tags: ['LLM', 'Tool use', 'Memory'],
  },
  {
    id: 'rag',
    title: 'RAG & Knowledge Bases',
    description:
      'Chat over your own documents, FAQs and data with grounded, citable answers instead of guesses.',
    tags: ['Chroma', 'Embeddings', 'Llama3'],
  },
  {
    id: 'mcp',
    title: 'MCP Servers & Integrations',
    description:
      'Expose your databases, CRMs and ticketing systems to AI assistants through the Model Context Protocol so agents can work with live data safely.',
    tags: ['MCP', 'Tool schemas', 'JSON-RPC'],
  },
  {
    id: 'apps',
    title: 'LLM-powered Apps',
    description:
      'Chat, voice and content generation built into web and mobile products, ready for production.',
    tags: ['OpenAI API', 'Gemma', 'FastAPI'],
  },
];
