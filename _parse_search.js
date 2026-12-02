const fs = require('fs');
const file = process.argv[2];
const h = fs.readFileSync(file, 'utf8');
const parts = h.split('data-asin="');
const seen = new Set();
let i = 0;
for (const p of parts.slice(1)) {
  const asin = p.slice(0, 10);
  if (!/^[A-Z0-9]{10}$/.test(asin) || seen.has(asin)) continue;
  const titleM = p.match(/<h2[^>]*>[\s\S]{0,400}?<span[^>]*>([^<]{5,200})<\/span>/);
  if (!titleM) continue;
  seen.add(asin);
  i++;
  const title = titleM[1].replace(/&#x27;/g, "'").replace(/&amp;/g, '&').trim();
  console.log(i + '. ' + asin + ' | ' + title);
  if (i >= 30) break;
}
