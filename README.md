# Ayas Hussein: Portfolio (Next.js)

Modern dark UI + an AI assistant + a built-in MCP server.

## Run

```bash
npm install
cp .env.example .env.local   # add ANTHROPIC_API_KEY to enable full AI answers
npm run dev
```

The chat picks a provider automatically: `OPENROUTER_API_KEY` (free models) → `ANTHROPIC_API_KEY` (Claude) → preview mode (answers from your data, no model).

### Knowledge base (answers without the LLM)
Edit `utils/data/knowledge-base.js`: greetings, thanks, contact, pricing, location, MCP/RAG explainers and more. Each entry has example `patterns`, optional `keywords` and an `answer` (placeholders like `{{email}}` are filled from your data files). Matching tolerates plurals, tenses and a few filler words, and only answers when confident, so specific questions ("banking projects?") still go to the LLM. The admin page shows how many answers came from the LLM vs. the knowledge base, chips and cache.

### How the demo limits work
1. Suggestion chips → pre-written **Instant answers** (no model call, no quota).
2. A repeated question → **Cached AI answer** (free).
3. Anything else → **Live AI**, limited to `CHAT_LIMIT_PER_VISITOR` per visitor per day (signed cookie + IP backstop) and `CHAT_DAILY_CAP` across all visitors.
4. Over a limit, or every free model busy → a **Preview answer** with a note. The visitor is not charged when the AI is unavailable.

## What's new

| Feature | Where |
| --- | --- |
| AI assistant (streaming, tool use, Ctrl/Cmd+K) | `app/components/assistant/`, `app/api/chat/route.js` |
| MCP server (read-only, Streamable HTTP) | `app/api/mcp/route.js` → `https://your-domain/api/mcp` |
| Shared tools used by both | `lib/portfolio.js` |
| `llms.txt` for AI crawlers/agents | `app/llms.txt/route.js` |
| Design system (glass cards, aurora bg, scroll reveal) | `app/css/globals.scss`, `tailwind.config.js`, `app/components/ui/` |
| Editable content | `utils/data/*` (personal-data, projects, ai-services, skills...) |

Add a new tool once in `lib/portfolio.js` and both the chat and the MCP server get it.

## Test the MCP server

```bash
curl -s localhost:3000/api/mcp -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

Or add the URL as a remote MCP server / custom connector in your AI assistant.

## Notes

- Set `NEXT_PUBLIC_SITE_URL` in production.
- reCAPTCHA secret is now `RECAPTCHA_SECRET_KEY` (it must not use the `NEXT_PUBLIC_` prefix).
- The chat/MCP rate limiter is in-memory; use a shared store (e.g. Upstash) on serverless hosts.
- Unused heavy assets you can delete to speed up the repo: `public/svg/projects/*` (~5 MB), `public/svg/experience/*`, `public/image/*`, `public/lottie/*`.
