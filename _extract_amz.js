const fs = require('fs');
const file = process.argv[2];
const h = fs.readFileSync(file, 'utf8');
function txt(s) {
  return s.replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
}
const title = (h.match(/<span id="productTitle"[^>]*>\s*([^<]+)/) || [])[1];
const byline = (h.match(/id="bylineInfo"[\s\S]{0,400}?<a[^>]*>([^<]+)</) || [])[1];
const img = (h.match(/id="landingImage"[^>]*src="([^"]+)"/) || [])[1] || (h.match(/"hiRes":"([^"]+)"/) || [])[1];
const t = txt(h);
const descM = t.match(/Publisher[\s\S]{0,40}?(?:About the author|Product details|From the Publisher)/);
const pub = (t.match(/Publisher\s*[:\u200f]*\s*([A-Za-z0-9&.,'\- ]{3,50})\s*Publication date/) || [])[1];
const date = (t.match(/Publication date\s*[:\u200f]*\s*([A-Za-z]+ \d{1,2}, \d{4})/) || [])[1];
const pages = (t.match(/Print length\s*[:\u200f]*\s*(\d+)/) || [])[1];
const price = (h.match(/"priceAmount":\s*([0-9.]+)/) || [])[1];
const isbn = (t.match(/ISBN-13\s*[:\u200f]*\s*(97[0-9\-]{10,17})/) || [])[1];
// book description block
const bdIdx = h.indexOf('bookDescription_feature_div');
let desc = '';
if (bdIdx > -1) {
  const seg = h.slice(bdIdx, bdIdx + 12000);
  const m = seg.match(/<div[^>]*class="[^"]*a-expander-content[^"]*"[^>]*>([\s\S]*?)<\/div>/);
  desc = txt(m ? m[1] : seg).slice(0, 2500);
}
console.log(JSON.stringify({ title: (title || '').trim(), byline: (byline || '').trim(), pub, date, pages, price, isbn, img, desc: desc.trim() }, null, 1));
