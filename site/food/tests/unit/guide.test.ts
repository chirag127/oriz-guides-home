import { describe, expect, it } from 'vitest';
import { extractChecklist } from '@/lib/guide';

describe('extractChecklist', () => {
  it('returns the items of the post own checklist section', () => {
    const body =
      '## Intro\n\ntext\n\n## A short checklist\n\n- [ ] First **item**\n- [ ] Second [link](/x/)\n\n## Next\n';
    expect(extractChecklist(body)).toEqual(['First item', 'Second link']);
  });
  it('returns nothing when there is no checklist section', () => {
    expect(extractChecklist('## Intro\n\n- one\n- two\n')).toEqual([]);
  });
});
