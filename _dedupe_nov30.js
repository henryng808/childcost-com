const fs = require('fs');
let lines = fs.readFileSync('blog.html', 'utf8').split(/\r?\n/);
const idx = lines.findIndex(l => l.includes('Ad4db3f70c1e1420380947e62224d910dX.png') && l.includes('h-64 object-cover') && l.includes('a-mothers-brain-review.html'));
if (idx === -1) { console.log('not found'); process.exit(1); }
const start = (lines[idx - 1] && lines[idx - 1].includes("Article: A Mother's Brain")) ? idx - 1 : idx;
console.log('removing lines', start + 1, 'to', idx + 1);
lines.splice(start, idx - start + 1);
fs.writeFileSync('blog.html', lines.join('\r\n'), 'utf8');
console.log('duplicate card removed');
