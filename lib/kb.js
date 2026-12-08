// Lightweight intent matcher for the knowledge base (no ML, no dependencies).
// 1) Phrase rule: the message contains one of an entry's patterns (after normalizing plurals/tenses/synonyms),
//    with only a few extra words. 2) Keyword rule: a short message whose meaningful words are (almost) all an entry's keywords.
// When unsure it returns null, so the question falls through to the cache and the live AI.
import { agents } from '@/utils/data/agents';
import { aiServices } from '@/utils/data/ai-services';
import { educations } from '@/utils/data/educations';
import { experiences } from '@/utils/data/experience';
import { knowledgeBase } from '@/utils/data/knowledge-base';
import { personalData } from '@/utils/data/personal-data';
import { skillGroups } from '@/utils/data/skills';
import { projects } from '@/lib/portfolio';

const STOP = new Set(
  'a an the is are was were be been am do does did has have had he his him she her it its i me my you your we our they their of to for in on at by with about from and or but if so as that this these those what which who whom whose how when where why can could would should will shall may might please tell show give let us just also very really s there much many some any here'.split(' '),
);
const FILLER = new Set(['there', 'everyone', 'team', 'guys', 'ayas', 'sir', 'again', 'bot', 'assistant', 'friend', 'ai', 'all', 'lot', 'so', 'very', 'much']);
const CANON = { built: 'build', made: 'build', pric: 'price', experienc: 'experience', hir: 'hire', charg: 'charge', freelanc: 'freelance', technologie: 'technology' };

const stem = (w) => {
  if (w.length <= 3 || /(ss|us|is)$/.test(w)) return w;
  if (w.endsWith('ing') && w.length > 5) return w.slice(0, -3);
  if (w.endsWith('ed') && w.length > 4) return w.slice(0, -2);
  if (w.endsWith('ies') && w.length > 4) return w.slice(0, -3) + 'y';
  if (w.endsWith('s')) return w.slice(0, -1);
  return w;
};
const norm = (w) => CANON[stem(w)] ?? stem(w);
const words = (text) => text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) || [];
const tok = (text) => words(text).map((w) => ({ w, n: norm(w), stop: STOP.has(w) }));

// ---- Compile once ----
const entries = knowledgeBase.map((e) => ({
  ...e,
  pats: (e.patterns || []).map((p) => tok(p).map((t) => t.n)).filter((p) => p.length),
  vocab: new Set((e.keywords || []).map(norm)),
}));
const df = new Map();
entries.forEach((e) => e.vocab.forEach((t) => df.set(t, (df.get(t) || 0) + 1)));
const idf = (t) => Math.log((entries.length + 1) / ((df.get(t) || 0) + 0.5));

function indexOfRun(hay, needle) {
  outer: for (let i = 0; i + needle.length <= hay.length; i++) {
    for (let j = 0; j < needle.length; j++) if (hay[i + j] !== needle[j]) continue outer;
    return i;
  }
  return -1;
}

export function matchKnowledge(question) {
  const t = tok(question);
  if (!t.length || t.length > 14) return null;
  const raw = t.map((x) => x.n);
  const content = t.filter((x) => !x.stop).map((x) => x.n);
  const scored = [];

  for (const e of entries) {
    let best = 0;
    // Rule 1: phrase containment
    for (const p of e.pats) {
      const i = indexOfRun(raw, p);
      if (i < 0) continue;
      const extras = t.filter((_, k) => k < i || k >= i + p.length);
      const ok = p.length === 1 ? extras.every((x) => x.stop || FILLER.has(x.w)) : extras.length <= 3;
      if (ok) best = Math.max(best, 1 + 0.1 * p.length - 0.05 * extras.length);
    }
    // Rule 2: keyword coverage of a short message
    if (!best && e.vocab.size && content.length && content.length <= 3) {
      const total = content.reduce((s, x) => s + idf(x), 0);
      const hit = content.filter((x) => e.vocab.has(x));
      const covered = hit.reduce((s, x) => s + idf(x), 0);
      if (hit.length && covered / total >= 0.99) best = 0.9;
    }
    if (best) scored.push({ e, score: best });
  }
  if (!scored.length) return null;
  scored.sort((a, b) => b.score - a.score);
  if (scored[1] && scored[0].score - scored[1].score < 0.05) return null; // ambiguous: let the LLM decide
  return { id: scored[0].e.id, answer: render(scored[0].e.answer) };
}

// ---- Placeholders, filled from the same data the site renders ----
const list = (arr) => arr.join(', ');
function values() {
  const ai = projects.filter((p) => p.category === 'ai');
  const cur = experiences[0];
  return {
    name: personalData.name,
    designation: personalData.designation,
    email: personalData.email,
    phone: [personalData.phone, personalData.phone2].filter(Boolean).join(' / '),
    location: personalData.address.trim(),
    projectCount: projects.length,
    aiProjectCount: ai.length,
    agentList: list(agents.map((a) => a.title)),
    serviceList: list(aiServices.map((s) => s.title)),
    platformNames: list(projects.filter((p) => p.category !== 'ai').slice(0, 4).map((p) => p.name)),
    currentRole: `${cur.title} at ${cur.company} (${cur.duration.replace(/[()]/g, '')})`,
    education: list(educations.map((e) => `${e.title}, ${e.institution}`)),
    skillAreas: list(skillGroups.map((g) => g.title)),
  };
}
const render = (text) => {
  const v = values();
  return text.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in v ? String(v[k]) : m));
};
