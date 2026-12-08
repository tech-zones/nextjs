// Knowledge base: questions answered instantly, without calling the LLM (free, no visitor quota used).
// EDIT FREELY. Each entry:
//   patterns: example phrases. A visitor message that contains one of them (plus at most a few filler words) matches.
//             Single-word patterns ("hello") only match when the rest of the message is filler ("hello there").
//   keywords: optional important words. A SHORT message made up almost entirely of these words also matches.
//   answer:   keep it under ~70 words. Placeholders are filled from your data files so they never go stale:
//             {{name}} {{designation}} {{email}} {{phone}} {{location}} {{projectCount}} {{aiProjectCount}}
//             {{agentList}} {{serviceList}} {{platformNames}} {{currentRole}} {{education}} {{skillAreas}}
// Anything that doesn't match confidently goes on to the cache / live AI, so being specific here is safe.
export const knowledgeBase = [
  {
    id: 'greeting',
    patterns: ['hello', 'hi', 'hey', 'hi there', 'hello there', 'hey there', 'good morning', 'good afternoon', 'good evening', 'salam', 'slaw', 'hola', 'سلام', 'سڵاو', 'مرحبا', 'اهلا', 'أهلا'],
    answer: "Hi! I'm the assistant on {{name}}'s portfolio. Ask me about his projects, AI agents, skills and experience, or how to work with him.",
  },
  {
    id: 'whoami',
    patterns: ['who are you', 'who is this', 'who is here', 'who am i talking to', 'what are you', 'are you a bot', 'are you ai', 'are you human', 'are you real', 'are you ayas'],
    answer: "I'm an AI assistant on {{name}}'s site, not Ayas himself. I answer from his real portfolio. To reach him directly, email {{email}}.",
  },
  {
    id: 'about',
    patterns: ['who is ayas', 'who is ayas hussein', 'tell me about ayas', 'about ayas', 'who is he', 'about him', 'tell me about him', 'who is the owner'],
    keywords: ['ayas', 'hussein'],
    answer: '{{name}} is {{designation}} based in {{location}}, with 10+ years in full-stack development, SaaS platforms and applied AI. He builds AI agents, RAG systems, MCP integrations and LLM-powered apps.',
  },
  {
    id: 'services',
    patterns: ['what does he do', 'what services', 'what do you offer', 'what does he offer', 'what can he build', 'what can you build', 'how can he help', 'what can he do', 'what is his specialty', 'what does he specialize in'],
    keywords: ['service', 'offer', 'specialty', 'expertise'],
    answer: 'He works on: {{serviceList}}. Plus full-stack web and mobile platforms. See the AI & Agents section for details.',
  },
  {
    id: 'agents',
    patterns: ['ai agents', 'what ai agents', 'which agents', 'what agents', 'agent catalog'],
    keywords: ['agent'],
    answer: 'AI agents he builds: {{agentList}}. See the "Agents I build" section for details.',
  },
  {
    id: 'mcp',
    patterns: ['what is mcp', 'what is an mcp server', 'model context protocol', 'mcp server', 'mcp servers', 'mcp integration', 'mcp integrations', 'does he build mcp servers', 'can you build mcp servers'],
    keywords: ['mcp', 'model', 'context', 'protocol'],
    answer: 'MCP (Model Context Protocol) lets AI assistants safely use your tools and data, such as databases, CRMs or ticketing. He builds MCP servers and integrations, and this very site is one: see the MCP card in the AI & Agents section.',
  },
  {
    id: 'rag',
    patterns: ['what is rag', 'rag chatbot', 'rag chatbots', 'rag systems', 'chat with my documents', 'knowledge base chatbot', 'retrieval augmented generation'],
    keywords: ['rag', 'retrieval', 'embedding'],
    answer: 'RAG (retrieval-augmented generation) lets an AI answer from your own documents and data instead of guessing, with vector search behind it. Ayas builds RAG chatbots and knowledge bases, for example the University Care agent.',
  },
  {
    id: 'projects',
    patterns: ['what projects', 'his projects', 'projects', 'portfolio', 'what has he built', 'what did he build', 'show me projects', 'recent projects', 'past projects', 'previous work', 'his work'],
    keywords: ['project', 'portfolio'],
    answer: 'He has delivered {{projectCount}} projects, {{aiProjectCount}} of them AI-powered. Platforms include {{platformNames}}. Browse them in the Projects section and filter by AI or Platforms.',
  },
  {
    id: 'contact',
    patterns: ['contact', 'contact him', 'contact ayas', 'how to contact', 'how can i contact him', 'how do i reach him', 'reach him', 'get in touch', 'email', 'his email', 'email address', 'phone', 'phone number', 'call him', 'hire him', 'hire ayas', 'how to hire', 'work with him', 'work with ayas', 'work together', 'talk to him'],
    keywords: ['contact', 'email', 'phone', 'number', 'reach', 'hire', 'call', 'touch'],
    answer: 'Email {{email}} or call {{phone}}. He is based in {{location}}. A short description of what you need helps him reply faster.',
  },
  {
    id: 'pricing',
    patterns: ['hourly rate', 'his rate', 'rates', 'price', 'pricing', 'how much does he charge', 'how much does it cost', 'how much do you charge', 'how much for a project', 'cost', 'quote', 'estimate', 'what do you charge', 'budget'],
    keywords: ['rate', 'price', 'pricing', 'cost', 'charge', 'fee', 'quote', 'estimate', 'budget'],
    answer: "I don't have his rates. Pricing depends on scope, so email {{email}} with a short description of what you need.",
  },
  {
    id: 'availability',
    patterns: ['is he available', 'are you available', 'availability', 'available for work', 'open to work', 'open to projects', 'taking new projects', 'freelance', 'is he freelancing', 'when can he start'],
    keywords: ['available', 'availability', 'freelance'],
    answer: "I can't see his calendar, so I don't know his current availability. Email {{email}} to ask.",
  },
  {
    id: 'location',
    patterns: ['where is he based', 'where are you based', 'where does he live', 'where do you live', 'location', 'which country', 'where is he from', 'timezone', 'time zone'],
    keywords: ['location', 'country', 'based', 'timezone'],
    answer: 'He is based in {{location}}.',
  },
  {
    id: 'experience',
    patterns: ['how many years', 'how many years of experience', 'years of experience', 'how experienced', 'his experience', 'experience', 'career', 'work experience', 'work history', 'where has he worked', 'where does he work', 'current job', 'current role', 'what is his job'],
    keywords: ['experience', 'career', 'job', 'history', 'employer', 'company'],
    answer: 'He has 10+ years of experience. Currently: {{currentRole}}. See the Experience section for the full timeline.',
  },
  {
    id: 'skills',
    patterns: ['his skills', 'skills', 'tech stack', 'technologies', 'what technologies', 'what languages', 'programming languages', 'what tools'],
    keywords: ['skill', 'stack', 'technology', 'language', 'tool', 'framework'],
    answer: 'Skill areas: {{skillAreas}}. The Technologies section lists everything in detail.',
  },
  {
    id: 'education',
    patterns: ['education', 'his education', 'degree', 'degrees', 'where did he study', 'qualifications', 'university', 'what did he study'],
    keywords: ['education', 'degree', 'study', 'qualification'],
    answer: 'Education: {{education}}.',
  },
  {
    id: 'thanks',
    patterns: ['thanks', 'thank you', 'thx', 'thanks a lot', 'thank you so much', 'appreciate it', 'great thanks', 'ok thanks', 'cheers'],
    answer: "You're welcome! Anything else you'd like to know?",
  },
  {
    id: 'goodbye',
    patterns: ['bye', 'goodbye', 'see you', 'see you later', 'good night', 'take care', 'talk later'],
    answer: "Thanks for stopping by! If you'd like to talk, email {{email}}.",
  },
  {
    id: 'help',
    patterns: ['help', 'what can you do', 'what can i ask', 'what should i ask', 'how can you help me', 'options', 'menu', 'examples'],
    answer: 'You can ask about his projects, AI agents, MCP and RAG work, skills, experience, education, or how to contact and hire him.',
  },
  {
    id: 'how-it-works',
    patterns: ['how do you work', 'how does this work', 'how does this chat work', 'how does this assistant work', 'what powers this', 'what model are you', 'which model are you', 'which llm', 'what llm', 'are you chatgpt', 'are you gpt', 'are you claude', 'which ai are you', 'what ai is this'],
    keywords: ['llm', 'chatgpt', 'gpt'],
    answer: 'Common questions get instant pre-written answers. Other questions go to a live AI model that only knows his portfolio, limited per visitor per day. The site is also an MCP server that other AI assistants can connect to.',
  },
];
