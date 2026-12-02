const fs = require('fs');
const path = require('path');
const BASE = __dirname;

function read(p) { return fs.readFileSync(path.join(BASE, p), 'utf8').replace(/\r\n/g, '\n'); }
function write(p, s) { fs.writeFileSync(path.join(BASE, p), s.replace(/\n/g, '\r\n'), 'utf8'); }
function must(cond, msg) { if (!cond) throw new Error('CHECK FAILED: ' + msg); }

/* ---------------- news.html ---------------- */
let n = read('news.html');

const block = `                <!-- Latest Update: November 12 -->
                <div class="bg-white border-2 border-slate-200 rounded-[40px] p-8 md:p-12 shadow-sm mb-12">
                    <div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 12, 2026</div>
                    <h1 class="text-4xl md:text-5xl font-black mb-6 leading-tight">Canada Adds Early Childhood Educators to Its Work-Permit Exceptions as Childcare Shortages Become Immigration Policy</h1>
                    <p class="text-lg text-slate-600 mb-8 leading-relaxed font-medium">From November 6, early childhood educators can be hired through the low-wage stream in Canadian cities with unemployment above six per cent &mdash; an exception previously reserved for healthcare, construction and food processing. The same reform doubles low-wage permit validity to two years, and it is the clearest admission yet that a rich country cannot staff its childcare from domestic supply alone.</p>
                    <div class="prose prose-slate prose-lg max-w-none">
                        <p class="mb-6">Employment and Social Development Canada published the package of targeted reforms to the Temporary Foreign Worker Program on November 6, 2026. Two changes took effect that day. Labour Market Impact Assessment applications filed under the Low-wage Stream now carry a maximum duration of up to two years rather than one, and early childhood educators were added to the list of occupations exempt from the freeze on low-wage applications in census metropolitan areas with an unemployment rate of 6 per cent or higher &mdash; a freeze that already carried exceptions for healthcare, construction and food processing. The department's stated reason is the one the sector has been making for years: the exception exists &ldquo;to further respond to ongoing labour needs across the country.&rdquo; Budget 2026 adds $151.5 million over five years to support and enhance service delivery, and a further $82 million over four years for the Migrant Worker Support Program, which helps temporary foreign workers understand and exercise their rights. A second tranche of changes is proposed for March 1, 2027, contingent on provinces and territories opting in: in large census metropolitan areas with unemployment below 6 per cent, employers would get targeted access to low-wage workers only for occupations identified in the Canadian Occupational Projection System plus any additional occupations a province nominates, and provinces may remove occupations as well; rural communities would keep full access to all occupations in the stream; and opted-in provinces could let eligible employers hire up to 15 per cent of their workforce through the low-wage stream, up from 10 per cent, while priority sectors keep the existing 20 per cent cap. The release is careful to balance its message. It notes that temporary foreign workers are about 1 per cent of Canada's labour force, that the economy added 214,000 private-sector jobs over the past year, and that unemployment has fallen to 6.5 per cent. It also states, twice, that Canadians must remain first in line for available jobs. What the document does not say is why child-care employers in the tightest labour markets now need access that the department had restricted to health care and construction &mdash; and that gap is the story. A government only reclassifies an occupation as a structural shortage when the domestic pipeline has failed to fill it. Canada has spent years pushing child-care fees down; fees are a demand-side instrument, and the people who staff the spaces are a supply-side one. The reform is an admission that the second did not keep pace with the first, and it shifts the adjustment onto migration. For families, the arithmetic is indirect but real. Wages in the sector are the largest component of the fee a parent pays, and a sector that cannot recruit domestically has two options: raise pay, which raises fees, or import labour, which holds fees down and holds wages down with them. Canada has chosen the second, at least for the next two years. The retention question that follows &mdash; whether an educator recruited on a two-year permit stays long enough to justify the training and relocation cost &mdash; is the one the release leaves unanswered.</p>
                        <p class="mb-10 font-bold text-red-600 uppercase tracking-tight italic">"On November 6, 2026, early childhood educators will be added to the list of exceptions to further respond to ongoing labour needs across the country." &mdash; Employment and Social Development Canada, November 6, 2026</p>
                    </div>
                    <div class="bg-teal-50 border-l-8 border-teal-600 p-8 rounded-r-3xl">
                        <div class="flex flex-col md:flex-row items-center gap-8">
                            <img src="https://images3.penguinrandomhouse.com/cover/9780807025109" class="w-32 h-44 object-contain rounded-lg shadow-lg">
                            <div><h3 class="text-xl font-black text-teal-900 mb-2">Essential Reading for November 12:</h3><p class="text-sm text-teal-800 mb-4 italic">Ordinary Days and Tender Places</p><p class="text-xs text-teal-700 mb-6">If the state is now importing the people who raise children, the household should know how wide the definition of kin has always been.</p><a href="blog/ordinary-days-tender-places-review.html" class="inline-block bg-teal-600 text-white font-black px-6 py-3 rounded-xl hover:bg-teal-700 transition text-xs">Read Review &rarr;</a></div>
                        </div>
                    </div>
                </div>
                <!-- Latest Update: November 11 -->
`;

const marker = '                <!-- Latest Update: November 11 -->\n';
must(n.split(marker).length === 2, 'nov11 marker count');
n = n.replace(marker, block);

const oldBadge = '<div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 11, 2026</div>';
const newBadge = '<div class="bg-slate-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Previous Update &bull; November 11, 2026</div>';
must(n.split(oldBadge).length === 2, 'nov11 badge count');
n = n.replace(oldBadge, newBadge);

const oldH1 = 'mb-6 leading-tight">UNESCO, UNICEF and OECD';
const newH1 = 'mb-6 leading-tight text-slate-700">UNESCO, UNICEF and OECD';
must(n.split(oldH1).length === 2, 'nov11 h1 count');
n = n.replace(oldH1, newH1);
write('news.html', n);

/* ---------------- resources.html ---------------- */
let r = read('resources.html');
const oldDate = `Today's Trending Picks <span class="text-amber-500 text-sm ml-2">November 11, 2026</span>`;
const newDate = `Today's Trending Picks <span class="text-amber-500 text-sm ml-2">November 12, 2026</span>`;
must(r.split(oldDate).length === 2, 'resources date');
r = r.replace(oldDate, newDate);

const cards = [
  {
    key: 'Everything You Know About Postpartum Is Wrong',
    img: 'https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781761639715/screen-smart-children-9781761639715_lg.jpg',
    alt: 'Screen Smart Children',
    title: 'Screen Smart Children',
    blurb: 'Mark Williams and Gavin McCormack&rsquo;s November 10 guide to the screen hours a household pays for without noticing.',
    review: 'blog/screen-smart-children-review.html',
    amazon: 'https://www.amazon.com/s?k=Screen+Smart+Children+Mark+Williams+Gavin+McCormack&tag=childcost2026-20',
    buy: 'cyan'
  },
  {
    key: 'The Parent Behind the Athlete',
    img: 'https://images3.penguinrandomhouse.com/cover/9780807025109',
    alt: 'Ordinary Days and Tender Places',
    title: 'Ordinary Days and Tender Places',
    blurb: 'Margaret Bendroth&rsquo;s November 3 history of adoption, and the costs that arrive before the child does.',
    review: 'blog/ordinary-days-tender-places-review.html',
    amazon: 'https://www.amazon.com/s?k=Ordinary+Days+and+Tender+Places+Margaret+Bendroth&tag=childcost2026-20',
    buy: 'teal'
  },
  {
    key: 'What Should My Children Do?',
    img: 'https://images4.penguinrandomhouse.com/cover/9781969889042',
    alt: 'The Birth Hour',
    title: 'The Birth Hour',
    blurb: 'Bryn Huntpalmer&rsquo;s October 27 collection of forty births, and the branch of the plan nobody budgets for.',
    review: 'blog/birth-hour-review.html',
    amazon: 'https://www.amazon.com/s?k=The+Birth+Hour+Bryn+Huntpalmer&tag=childcost2026-20',
    buy: 'violet'
  }
];

const lines = r.split('\n');
for (const c of cards) {
  let idx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('alt="' + c.key + '"') && lines[i].includes('w-full h-48 object-contain')) { idx = i; break; }
  }
  must(idx !== -1, 'card not found: ' + c.key);
  must(lines[idx + 1].includes('Read Review'), 'buttons line missing: ' + c.key);
  lines[idx] = '<img src="' + c.img + '" alt="' + c.alt + '" class="w-full h-48 object-contain mb-6 rounded-xl"><h3 class="font-bold text-lg mb-2 leading-tight">' + c.title + '</h3><p class="text-slate-500 text-sm mb-6 leading-relaxed">' + c.blurb + '</p>';
  lines[idx + 1] = '                    <div class="flex space-x-2"><a href="' + c.review + '" class="block w-1/2 text-center bg-slate-800 text-white text-xs font-bold py-3 rounded-xl hover:bg-slate-900 transition tracking-tighter">Read Review</a><a href="' + c.amazon + '" target="_blank" class="block w-1/2 text-center bg-' + c.buy + '-600 text-white text-xs font-bold py-3 rounded-xl hover:bg-' + c.buy + '-700 transition tracking-tighter">Buy on Amazon</a></div>';
}
r = lines.join('\n');
write('resources.html', r);

/* ---------------- blog.html ---------------- */
let b = read('blog.html');
const newCards = `            <!-- Article: Screen Smart Children -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-cyan-500/20 overflow-hidden hover:shadow-md transition"><img src="https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781761639715/screen-smart-children-9781761639715_lg.jpg" class="w-full h-64 object-cover"><div class="p-8"><span class="text-cyan-600 font-bold text-xs uppercase tracking-widest">Tech & Screens</span><h2 class="text-xl font-bold mt-4 mb-4">Screen Smart Children: The Screen-Time Bill Nobody Audits</h2><p class="text-slate-500 text-sm mb-6">A neuroscientist and a Montessori educator on why the subscription stack, not the device, is the household's real screen cost.</p><a href="blog/screen-smart-children-review.html" class="inline-block font-bold text-cyan-600 hover:text-cyan-700">Read Article &rarr;</a></div></div>
            <!-- Article: Ordinary Days and Tender Places -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-teal-500/20 overflow-hidden hover:shadow-md transition"><img src="https://images3.penguinrandomhouse.com/cover/9780807025109" class="w-full h-64 object-cover"><div class="p-8"><span class="text-teal-600 font-bold text-xs uppercase tracking-widest">Adoption & Kinship</span><h2 class="text-xl font-bold mt-4 mb-4">Ordinary Days and Tender Places: What Adoption Costs Before the Child Arrives</h2><p class="text-slate-500 text-sm mb-6">Margaret Bendroth's November 3 history of adoption, and why the &ldquo;normal family&rdquo; story is the expensive part.</p><a href="blog/ordinary-days-tender-places-review.html" class="inline-block font-bold text-teal-600 hover:text-teal-700">Read Article &rarr;</a></div></div>
            <!-- Article: The Birth Hour -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-violet-500/20 overflow-hidden hover:shadow-md transition"><img src="https://images4.penguinrandomhouse.com/cover/9781969889042" class="w-full h-64 object-cover"><div class="p-8"><span class="text-violet-600 font-bold text-xs uppercase tracking-widest">Birth & Money</span><h2 class="text-xl font-bold mt-4 mb-4">The Birth Hour: Forty Birth Stories and the Bill at the End of Them</h2><p class="text-slate-500 text-sm mb-6">Bryn Huntpalmer's collection of forty births, and what it costs to be surprised by the branch you did not plan.</p><a href="blog/birth-hour-review.html" class="inline-block font-bold text-violet-600 hover:text-violet-700">Read Article &rarr;</a></div></div>
`;
const gm = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">\n';
must(b.split(gm).length === 2, 'blog grid marker count');
b = b.replace(gm, gm + newCards);
write('blog.html', b);

/* ---------------- index.html ---------------- */
let i = read('index.html');
must(i.split('>Nov 11<').length === 2, 'index badge');
i = i.replace('>Nov 11<', '>Nov 12<');
must(i.split('Updated for November 11, 2026').length === 2, 'index date');
i = i.replace('Updated for November 11, 2026', 'Updated for November 12, 2026');
write('index.html', i);

console.log('site pages updated');
