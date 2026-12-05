// A minimal, stateless MCP server (Streamable HTTP transport, JSON responses) exposing read-only portfolio tools.
// Connect from Claude, Cursor, etc. with the URL: https://<your-domain>/api/mcp
import { personalData } from '@/utils/data/personal-data';
import { rateLimited } from '@/lib/rate-limit';
import { runTool, tools } from '@/lib/portfolio';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SUPPORTED_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id',
};

const rpcError = (id, code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

function handle(msg) {
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return rpcError(msg?.id, -32600, 'Invalid Request');
  }
  const { id, method, params } = msg;
  const isNotification = id === undefined;

  switch (method) {
    case 'initialize': {
      const requested = params?.protocolVersion;
      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: SUPPORTED_VERSIONS.includes(requested) ? requested : SUPPORTED_VERSIONS[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: 'portfolio', title: `${personalData.name} - Portfolio`, version: '1.0.0' },
          instructions: `Read-only facts about ${personalData.name} (${personalData.designation}): projects, skills, experience and contact details.`,
        },
      };
    }
    case 'ping':
      return { jsonrpc: '2.0', id, result: {} };
    case 'tools/list':
      return {
        jsonrpc: '2.0',
        id,
        result: {
          tools: tools.map(({ name, description, inputSchema }) => ({
            name,
            description,
            inputSchema,
            annotations: { readOnlyHint: true, openWorldHint: false },
          })),
        },
      };
    case 'tools/call': {
      try {
        const data = runTool(params?.name, params?.arguments);
        return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] } };
      } catch (err) {
        if (/Unknown tool/.test(err.message)) return rpcError(id, -32602, err.message);
        return { jsonrpc: '2.0', id, result: { isError: true, content: [{ type: 'text', text: err.message }] } };
      }
    }
    default:
      return isNotification ? null : rpcError(id, -32601, `Method not found: ${method}`);
  }
}

export async function POST(request) {
  if (rateLimited(request, { key: 'mcp', max: 60 })) {
    return Response.json(rpcError(null, -32000, 'Rate limit exceeded'), { status: 429, headers: CORS });
  }
  if (Number(request.headers.get('content-length') || 0) > 100_000) {
    return Response.json(rpcError(null, -32600, 'Payload too large'), { status: 413, headers: CORS });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(rpcError(null, -32700, 'Parse error'), { status: 400, headers: CORS });
  }

  const batch = Array.isArray(body);
  const replies = (batch ? body : [body]).map(handle).filter(Boolean);
  if (!replies.length) return new Response(null, { status: 202, headers: CORS });
  return Response.json(batch ? replies : replies[0], { headers: CORS });
}

export function GET() {
  return new Response('This is an MCP endpoint. Send JSON-RPC requests with POST.', {
    status: 405,
    headers: { ...CORS, Allow: 'POST, OPTIONS' },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
