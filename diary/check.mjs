import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const entries = JSON.parse(readFileSync(new URL('entries.json', import.meta.url), 'utf8'));
assert(Array.isArray(entries) && entries.length, 'Expected entries, newest first');
const hasCopy = value => typeof value === 'string' && value.trim().length > 0;
for (const [index, entry] of entries.entries()) {
  const where = 'Entry ' + (index + 1);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(entry.date), where + ' needs YYYY-MM-DD');
  assert.equal(new Date(entry.date).toISOString().slice(0, 10), entry.date, where + ' has an invalid date');
  if (index) assert(entry.date <= entries[index - 1].date, where + ' is out of order');
  for (const lang of ['en', 'zh']) {
    const paragraphs = entry.body?.[lang];
    assert(hasCopy(entry.title?.[lang]), where + ' needs a title for ' + lang);
    assert(Array.isArray(paragraphs) && paragraphs.length && paragraphs.every(hasCopy), where + ' needs text for ' + lang);
  }
  if ('film' in entry) {
    assert(hasCopy(entry.film) && /^[a-z0-9-]+$/.test(entry.film), where + ' has an invalid film stem');
    for (const suffix of ['webp', 'mp4']) {
      const file = new URL('../assets/pier/' + entry.film + '.' + suffix, import.meta.url);
      assert(statSync(file).isFile() && statSync(file).size, where + ' needs ' + file.pathname);
    }
  }
}
console.log(entries.length, 'bilingual entries checked. Latest', entries[0].date);
