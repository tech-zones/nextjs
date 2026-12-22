# HANDOFF: Ayas portfolio site (Next.js)

Last updated: 2026-12-18. Written so a **new chat can continue without re-discovering anything**.

## 0. How to continue in a new chat
1. Upload this zip (or just the project folder) to the new chat.
2. Say: **"Read HANDOFF.md first, then help me with <what you want>."**
3. Ask the assistant to run a build and the tests in section 9 before and after changes.

## 1. What this is
Personal portfolio for **Ayas Hussein** (AI & Software Engineering Lead, UAE & Iraq), live at `ayas.techaisys.com`.
Started from a public Next.js developer-portfolio template, then redesigned and extended in a long chat (Dec 2026).

Stack: Next.js 16.2.9 (App Router, JS not TS), React 19.2.7, Tailwind 3.4 + SCSS (`app/css/globals.scss`), react-icons **v5**
(upgraded from v4 for AI brand icons), `@anthropic-ai/sdk` (optional paid provider). No database.

## 2. What was built (all working and tested)
- **UI redesign:** dark theme, aurora + grid background, glass cards, floating navbar with scroll-spy and mobile menu,
  scroll-reveal animation, hero with an "agent trace" card, timeline experience, grouped technologies (AI stack first),
  filterable project grid, contact CTA card.
- **AI & Agents section:** 4 service cards, an "Agents I build" catalog (5 agents), and a live "this site is an MCP server" card.
- **AI chat assistant** (floating button, Ctrl/Cmd+K): streams answers, badges show where each answer came from.
- **MCP server** at `/api/mcp` (hand-written stateless JSON-RPC, read-only tools).
- **Knowledge base** (greetings + main points) answered without the LLM.
- **Owner admin** at `/admin` to turn the live AI on/off and see status.
- **LinkedIn cover** (`../linkedin-cover/`, outside this folder in the zip).
- Bug fixes in the original template (dev.to crash, skipped project, reCAPTCHA secret env name, typos in data).

## 3. How a chat question is answered (order matters) in `app/api/chat/route.js`
1. **Suggestion chips** (`lib/suggestions.js`) -> pre-written answer. Free, no quota. Badge "Instant answer".
2. **Knowledge base** (`utils/data/knowledge-base.js`, matcher in `lib/kb.js`) -> Free, no quota. Badge "Instant answer".
3. **Cache** of earlier live answers to the same first-turn question (`lib/cache.js`). Badge "Cached AI answer".
4. **Live AI**, only if a provider key exists AND the admin switch is on AND the visitor/day limits allow.
   Provider order: OpenRouter (free models) -> Anthropic Claude (tool use). Badge "Live AI".
5. **Preview answer** (built from site data, no model) when off / no key / limit hit / all free models busy.
   A visitor is **not** charged a live question when the AI is unavailable.
Every answer waits a random 2-3 s first (`CHAT_MIN_DELAY_MS`/`CHAT_MAX_DELAY_MS`, owner requested).

## 4. File map
| Area | Files |
| --- | --- |
| Content you edit (data-driven) | `utils/data/`: `personal-data.js`, `projects-data.js`, `agents.js`, `ai-services.js`, `skills.js`, `experience.js`, `educations.js`, `knowledge-base.js` |
| Single source of truth for chat + MCP | `lib/portfolio.js` (tools, projects list, compact prompt builder `buildInlinePrompt`, preview answers) |
| Chat | `app/api/chat/route.js`, `app/components/assistant/*`, `lib/openrouter.js`, `lib/kb.js`, `lib/cache.js`, `lib/quota.js`, `lib/rate-limit.js`, `lib/suggestions.js` |
| On/off switch + admin | `lib/ai-mode.js`, `app/api/admin/ai-mode/route.js`, `app/admin/*` |
| MCP / llms.txt | `app/api/mcp/route.js`, `app/llms.txt/route.js` |
| Homepage sections | `app/components/homepage/*` (hero-section, ai, projects, experience, skills, education, blog, contact) |
| Design system | `tailwind.config.js`, `app/css/globals.scss` (`.glass`, `.glass-hover`, `.btn-primary`, `.btn-ghost`, `.chip`, `.eyebrow`, `.gradient-text`), `app/components/ui/*` |
| Skill icons | `utils/skill-icons.js` (brand icons from react-icons/si), `utils/skill-image.js` (older image icons) |

Adding a **project/agent/skill/FAQ** = edit the data file only. The homepage, chat, MCP tools and prompts all read the same data.
Adding a new **chat/MCP tool** = add it once in `lib/portfolio.js` (`tools` array).

## 5. Environment variables (see `.env.example`)
| Var | Purpose / default |
| --- | --- |
| `OPENROUTER_API_KEY` | Enables the free live AI. Server-side only. |
| `OPENROUTER_MODELS` | Comma-separated fallback chain, default `openrouter/free` (OpenRouter picks a free model; actual model is reported back). |
| `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` | Optional paid provider (used only if no OpenRouter key). Default model `claude-sonnet-5-5`. |
| `AI_MODE` | `on` (default) / `off`. Runtime override possible from `/admin`. |
| `ADMIN_TOKEN` | Secret for `/admin` and `/api/admin/ai-mode`. If empty, admin is disabled (503). |
| `CHAT_LIMIT_PER_VISITOR` | Live questions per visitor per day, default 3. |
| `CHAT_DAILY_CAP` | Live questions per day across everyone, default 40 (OpenRouter free = 50/day per account). |
| `CHAT_SECRET` | Signs the visitor cookie. Set a long random string in production. |
| `CHAT_MAX_TOKENS` | Answer cap, default 350 (headroom for reasoning models). |
| `CHAT_MIN_DELAY_MS` / `CHAT_MAX_DELAY_MS` | Pre-answer pause, default 2000 / 3000. |
| `CHAT_SHOW_MODEL` | `on` shows the answering model name under answers (admin page always shows it). |
| `NEXT_PUBLIC_SITE_URL` | Production URL (metadata, MCP/llms.txt origin). |
| `NEXT_PUBLIC_GTM` | Optional Google Tag Manager id. |
| `RECAPTCHA_SECRET_KEY` | Renamed from `NEXT_PUBLIC_RECAPTCHA_SECRET_KEY` (a secret must not be public). Only used by the unused contact-captcha route. |

## 6. Decisions the owner made (do not silently change)
- Use **OpenRouter free models** for the live AI; keep it cost-effective (small prompts, short answers, KB + chips + cache first).
- **3 live AI questions per visitor per day** (3 or 5 was the ask), enforced server-side; instant/cached/KB answers don't count.
- Canned answers are labelled honestly ("Instant answer" / "Live AI" badges); keep that.
- Random 2-3 s pause before every answer.
- The owner wants an **on/off mode and to see the current mode** (`/admin`).
- Platforms: **Orderi** (multi-vendor restaurants like Uber Eats) replaced "SK Platform"; **CueTube** (broadcast streaming) added.
- Five AI agents showcased: Email (mobile & web), Data Analyst, Project & Task Management, Incidents, University Care.
- Technologies: AI stack must be broad (Python, vector DBs, RAG ... up to infrastructure).
- Owner **does not want**: the `llms.txt` file/link and the hero badge "Open to AI agent & MCP projects"; wants a different AI sparkle icon.
  **These are still present in this zip.** The owner said they would remove them by hand (instructions in section 10). Ask whether that was done before assuming either way.

## 7. Content that is a DRAFT and needs owner review
- Agent descriptions and tags in `utils/data/agents.js` (written from the agent names only; tags kept generic).
- The long skills list in `utils/data/skills.js` (written broadly on request; prune anything the owner can't speak to, e.g. Kubernetes, Pinecone/Weaviate).
- CueTube tags (`Next JS`, `LiveKit`) and description; Orderi keeps the old SK Platform tech tags.
- Hero copy, `tagline`/`summary` in `personal-data.js`, KB answers, LinkedIn cover tagline.
- Data issue left as-is: lecturer role dates read "Sep 2023 - Feb 2023" (end before start). "AI Agent Care" description is awkwardly worded.
- Phone numbers and email are public on the site by the owner's original template.

## 8. Known limitations
- **In-memory state** (visitor/IP/global counters, answer cache, admin runtime override, daily stats) resets on restart/redeploy and is per-instance on serverless hosts.
  For serverless use a shared store (e.g. Upstash Redis). Cookie-clearing visitors can reach up to 3x the limit per IP; the global cap bounds the total.
- Free OpenRouter models vary in quality/availability; `openrouter/free` picks randomly. Pin models in `OPENROUTER_MODELS` after testing.
- **Real-provider status:** the owner confirmed live OpenRouter answers worked (dashboard showed requests). The later changes
  (trimmed prompt, model/usage capture, empty-answer handling, knowledge base) were verified against a **mock** OpenRouter only.
- Free providers may log/train on visitors' questions: a short privacy note near the chat is recommended and not yet added.
- Knowledge-base answers are English only.
- Unused template leftovers still in the repo: `app/components/helper/glow-card.jsx`, `app/css/card.scss`, `projects/project-card.jsx`,
  `projects/single-project.jsx`, `homepage/about`, `contact-with(out)-captcha.jsx`, `app/api/google` (reCAPTCHA), `blog/[slug]` (empty stub).
  The contact section is now just email/phone buttons (the old EmailJS form is not wired in). Heavy unused assets: `public/svg/projects/*` (~5 MB), `public/svg/experience/*`, `public/image/*`, `public/lottie/*`.

## 9. Testing playbook (the sandbox the work was done in has quirks)
`dev-tools/` contains: `mock-openrouter.js` (fake OpenRouter on :4010, streams SSE, returns a model name + usage; model `bad:free` -> 429, `empty:free` -> empty answer),
`kb-test.py` (46 knowledge-base positives/negatives through the real API), `fontmock.js` (see below).

Build (the sandbox cannot reach Google Fonts, so mock them and use webpack):
```
NEXT_FONT_GOOGLE_MOCKED_RESPONSES=$PWD/dev-tools/fontmock.js NEXT_TELEMETRY_DISABLED=1 npx next build --webpack
```
(On a normal machine just `npm run build`.) Run + test against the mock in **one** shell call:
```
node dev-tools/mock-openrouter.js &  MP=$!
OPENROUTER_API_KEY=test OPENROUTER_BASE_URL=http://localhost:4010 OPENROUTER_MODELS="bad:free,good:free" \
ADMIN_TOKEN=s3cret CHAT_MIN_DELAY_MS=0 CHAT_MAX_DELAY_MS=0 node node_modules/next/dist/bin/next start -p 3111 & NP=$!
python3 dev-tools/kb-test.py ; kill $NP $MP
```
Gotchas learned the hard way: background processes die when a tool call ends (start server and test in the same call);
`fuser`/`lsof`/`ss` are not installed; **never** `pkill -f` a pattern that appears in your own command line (kills the shell);
start with `node node_modules/next/dist/bin/next start` so `$!` is the real server PID (npx spawns a child you can't kill);
the chat route rate-limits 12 req/min per IP, so tests send distinct `X-Forwarded-For` headers; shell `echo` can mangle `\n` inside JSON, so parse with python.
Playwright + Chromium are available for screenshots. Checks that were run: MCP `initialize` / `tools/list` / `tools/call`, chat via chips/KB/cache/live/limit/off,
cookie forgery, model fallback on 429, admin auth (401/200/503), mobile layout (no horizontal overflow).

## 10. Owner's pending manual edits (instructions given, not applied in this zip)
- **Change AI icon:** `IoSparkles` (react-icons/io5) is used in `app/components/assistant/assistant.jsx` (import, floating button, header avatar),
  `app/components/assistant/ask-button.jsx`, `app/components/navbar.jsx`.
- **Remove llms.txt:** delete `app/llms.txt/`, the link in `app/components/footer.jsx`, and `alternates` in `app/layout.js`; optional README row.
- **Remove hero badge:** first `<Reveal>` block in `app/components/homepage/hero-section/index.jsx` (the text "Open to AI agent & MCP projects").

## 11. Backlog ideas the owner may ask for next
Arabic/Kurdish knowledge-base answers; privacy note near the chat; Upstash-backed counters; per-project "AI stack used" (model, vector DB, hosting)
and screenshots/case-study pages; working contact form; blog detail page (`app/blog/[slug]`); cleanup of unused template files/assets;
review of weak KB matches after real traffic (add phrases to `knowledge-base.js`).

## 12. Style / working preferences observed
Owner wants things explained plainly, likes tested work with short summaries and honest caveats,
and sometimes asks "just show where, no code". Prefers shipping a zip of the whole project each time.
