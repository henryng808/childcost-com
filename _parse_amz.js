const fs = require('fs');
const html = fs.readFileSync('_amz_parenting.html', 'utf8');
const blocks = html.split('<li class="zg-no-numbers">');
const out = [];
for (const b of blocks.slice(1)) {
  const asin = (b.match(/data-asin="([A-Z0-9]{10})"/) || [])[1];
  const alt = (b.match(/<img alt="([^"]+)"/) || [])[1];
  const badge = (b.match(/zg-bdg-text">([^<]+)</) || [])[1];
  const author = (b.match(/class="a-size-small a-color-base"[^>]*>([^<]+)</) || [])[1];
  const dateM = b.match(/(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2}, 20\d\d/);
  if (alt) out.push({ badge, asin, title: alt.replace(/&#x27;/g, "'").replace(/&amp;/g, '&').trim(), author: (author || '').trim(), date: dateM ? dateM[0] : '' });
}
console.log('items', out.length);
out.forEach((o, i) => console.log(`${i + 1}. ${o.title} | ${o.author} | ${o.asin} | ${o.date}`));
