// Brand icons (react-icons/si) for skills that have no image file in public/svg/skills.
// Skills not listed here simply get a small dot instead of an icon.
import {
  SiDocker, SiElasticsearch, SiFastapi, SiGithubactions, SiGrafana, SiGooglegemini, SiHuggingface,
  SiKubernetes, SiLangchain, SiLanggraph, SiLinux, SiMilvus, SiModelcontextprotocol, SiNvidia,
  SiOllama, SiOpenrouter, SiOpentelemetry, SiPostgresql, SiPrometheus, SiPytorch, SiQdrant, SiRedis,
  SiClaude,
} from 'react-icons/si';

export const brandIcons = {
  PyTorch: [SiPytorch, '#EE4C2C'],
  'Hugging Face': [SiHuggingface, '#FFD21E'],
  'Claude API': [SiClaude, '#D97757'],
  'Gemini API': [SiGooglegemini, '#8E75B2'],
  LangChain: [SiLangchain, '#9BE7D6'],
  LangGraph: [SiLanggraph, '#9BE7D6'],
  MCP: [SiModelcontextprotocol, '#E8EAF6'],
  pgvector: [SiPostgresql, '#4F8CD6'],
  Qdrant: [SiQdrant, '#DC244C'],
  Milvus: [SiMilvus, '#00A1EA'],
  Elasticsearch: [SiElasticsearch, '#00BFB3'],
  Ollama: [SiOllama, '#FFFFFF'],
  FastAPI: [SiFastapi, '#009688'],
  Docker: [SiDocker, '#2496ED'],
  Kubernetes: [SiKubernetes, '#326CE5'],
  'NVIDIA CUDA': [SiNvidia, '#76B900'],
  OpenRouter: [SiOpenrouter, '#94A3B8'],
  Prometheus: [SiPrometheus, '#E6522C'],
  Grafana: [SiGrafana, '#F46800'],
  OpenTelemetry: [SiOpentelemetry, '#F5A800'],
  Redis: [SiRedis, '#FF4438'],
  'CI/CD': [SiGithubactions, '#2088FF'],
  Linux: [SiLinux, '#FCC624'],
};
