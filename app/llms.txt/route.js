import { aiServices } from '@/utils/data/ai-services';
import { personalData } from '@/utils/data/personal-data';
import { projects, tools } from '@/lib/portfolio';

export const dynamic = 'force-dynamic';

export function GET(request) {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  const body = `# ${personalData.name}

> ${personalData.designation}. ${personalData.summary}

## For AI agents
- MCP server (Streamable HTTP, read-only): ${origin}/api/mcp
- Tools: ${tools.map((t) => t.name).join(', ')}

## Services
${aiServices.map((s) => `- ${s.title}: ${s.description}`).join('\n')}

## Projects
${projects.map((p) => `- ${p.name}: ${p.description}`).join('\n')}

## Contact
- Email: ${personalData.email}
- GitHub: ${personalData.github}
- LinkedIn: ${personalData.linkedIn}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
