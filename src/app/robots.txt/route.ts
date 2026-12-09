import { SITE_URL } from "@/lib/site";

// Hand-written instead of robots.ts so it can point to llms.txt (robots.txt has no directive for it, so the
// pointers are comments) and carry Content-Signal. The disallows keep the admin tool and the API routes out of
// search engines. Content-Signal states a preference (search / ai-input / ai-train); it is a draft standard,
// Google does not act on it and parsers ignore lines they do not know.
export const dynamic = "force-dynamic";

const open = ["Allow: /", "Disallow: /admin", "Disallow: /api/"];

// Ordinary search engines: found in results.
const SEARCH_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "Slurp",
  "DuckDuckBot",
  "Baiduspider",
  "YandexBot",
  "Applebot",
];
// AI search and agents that fetch a page because a person asked: shown in answers, no training.
const AI_ASSISTANT_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];
// Crawlers that collect text for training models.
const AI_TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
];

const group = (agents: string[], signal: string) =>
  [
    ...agents.map((a) => `User-agent: ${a}`),
    ...open,
    `Content-Signal: ${signal}`,
  ].join("\n");

export function GET() {
  const pointers = [
    `# ${SITE_URL}`,
    `# Sitemap:       ${SITE_URL}/sitemap.xml`,
    `# llms.txt:      ${SITE_URL}/llms.txt`,
    `# llms-full.txt: ${SITE_URL}/llms-full.txt`,
    `# Policy: search engines and AI assistants may read and show this site; AI training is allowed too.`,
  ];
  const body =
    [
      pointers.join("\n"),
      group(["*"], "search=yes, ai-input=yes, ai-train=yes"),
      group(SEARCH_CRAWLERS, "search=yes"),
      group(AI_ASSISTANT_CRAWLERS, "search=yes, ai-input=yes"),
      group(AI_TRAINING_CRAWLERS, "search=yes, ai-input=yes, ai-train=yes"),
      `Sitemap: ${SITE_URL}/sitemap.xml`,
    ].join("\n\n") + "\n";
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
