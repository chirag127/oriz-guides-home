// Pulls the visible "Frequently asked questions" section out of a post body for FAQPage JSON-LD.
// Each "### Question" under that "## " heading becomes one item; its answer is the plain text after it.

export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

const FAQ_HEADING = /^##\s+(frequently asked questions|faqs?|common questions)\s*$/i;

function plain(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[(VERIFIED|LIKELY|GUESS)[^\]]*\]/g, ' ')
    .replace(/[*_`>|]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractFaq(body: string): FaqEntry[] {
  const lines = body.split(/\r?\n/);
  const start = lines.findIndex((line) => FAQ_HEADING.test(line.trim()));
  if (start < 0) return [];
  const items: FaqEntry[] = [];
  let question: string | null = null;
  let answer: string[] = [];
  const flush = (): void => {
    const text = plain(answer.join('\n'));
    if (question && text) items.push({ question: plain(question), answer: text });
    answer = [];
  };
  for (const line of lines.slice(start + 1)) {
    if (/^##\s/.test(line)) break;
    const h3 = /^###\s+(.+)$/.exec(line);
    if (h3) {
      flush();
      question = h3[1] ?? null;
    } else if (question) {
      answer.push(line);
    }
  }
  flush();
  return items;
}
