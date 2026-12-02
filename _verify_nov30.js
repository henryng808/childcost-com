const fs = require('fs');
['news.html', 'resources.html', 'blog.html', 'index.html'].forEach(f => {
  const t = fs.readFileSync(f, 'utf8');
  const links = [...t.matchAll(/href="(blog\/[^"]+\.html)"/g)].map(m => m[1]);
  const uniq = [...new Set(links)];
  const missing = uniq.filter(l => !fs.existsSync(l));
  console.log(f, 'unique blog links', uniq.length, 'missing', missing.length ? missing.join(',') : 'none');
});
const b = fs.readFileSync('blog.html', 'utf8');
console.log('article comments total', (b.match(/<!-- Article:/g) || []).length);
['Lost in Place', 'Fault Line Boy', "A Mother"].forEach(k => console.log(k, b.split('Article: ' + k).length - 1));
const r = fs.readFileSync('resources.html', 'utf8');
['Lost in Place', 'Fault Line Boy', "A Mother"].forEach(k => console.log('resources', k, r.split('alt="' + k + '"').length - 1));
