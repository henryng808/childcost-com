const fs = require('fs');
for (const f of process.argv.slice(2)) {
  const h = fs.readFileSync(f, 'utf8');
  const parts = h.split('<li class="zg-no-numbers">');
  console.log('=== ' + f + ' items ' + (parts.length - 1));
  parts.slice(1, 16).forEach((x, i) => {
    const alt = (x.match(/<img alt="([^"]+)"/) || [])[1] || '';
    const asin = (x.match(/data-asin="([A-Z0-9]{10})"/) || [])[1] || '';
    console.log((i + 1) + '. ' + alt.substring(0, 120) + ' | ' + asin);
  });
}
