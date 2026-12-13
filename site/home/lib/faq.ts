// Build-time FAQ extraction: a "?" heading (h2 or h3) followed by a plain paragraph becomes a FAQPage entry.
import type { FaqItem } from './seo';

function plain(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractFaqs(body: string): FaqItem[] {
  const lines = body.replace(/\r\n?/g, '\n').split('\n');
  const faqs: FaqItem[] = [];
  let fenced = false;
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? '';
    if (line.trimStart().startsWith('```')) {
      fenced = !fenced;
      continue;
    }
    if (fenced) continue;
    const match = /^#{2,3}\s+(.+?)\s*#*$/.exec(line);
    const question = match?.[1] ? plain(match[1]) : '';
    if (!question.endsWith('?')) continue;
    let j = i + 1;
    while (j < lines.length && !(lines[j] ?? '').trim()) j += 1;
    const block: string[] = [];
    while (j < lines.length && (lines[j] ?? '').trim()) {
      block.push(lines[j] ?? '');
      j += 1;
    }
    const first = block[0] ?? '';
    if (!first || /^[#<|`>*\-\d]/.test(first.trim())) continue;
    const answer = plain(block.join(' '));
    if (answer.length >= 25) faqs.push({ question, answer });
  }
  return faqs;
}
