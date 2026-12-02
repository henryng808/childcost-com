const fs = require('fs');
const path = require('path');
const BASE = __dirname;

function read(p) { return fs.readFileSync(path.join(BASE, p), 'utf8').replace(/\r\n/g, '\n'); }
function write(p, s) { fs.writeFileSync(path.join(BASE, p), s.replace(/\n/g, '\r\n'), 'utf8'); }
function must(cond, msg) { if (!cond) throw new Error('CHECK FAILED: ' + msg); }

/* ---------------- news.html ---------------- */
let n = read('news.html');

const block = `                <!-- Latest Update: November 29 -->
                <div class="bg-white border-2 border-slate-200 rounded-[40px] p-8 md:p-12 shadow-sm mb-12">
                    <div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 29, 2026</div>
                    <h1 class="text-4xl md:text-5xl font-black mb-6 leading-tight">UNESCO Prices the World's Childcare Gap at $35 Billion a Year &mdash; and Inaction at Up to 7% of GDP</h1>
                    <p class="text-lg text-slate-600 mb-8 leading-relaxed font-medium">The 2026 Global Report on Early Childhood Care and Education, published on World Children's Day by UNESCO, UNICEF and the OECD, puts a number on the shortfall for the first time: $69 billion a year is needed through 2030, public financing covers half of it, and the missing $35 billion is the difference between a target and a promise.</p>
                    <div class="prose prose-slate prose-lg max-w-none">
                        <p class="mb-6">The report was launched at UNESCO headquarters in Paris on 20 November 2026, in the presence of Sheikha Jawaher bint Mohammed Al Qasimi, chairperson of the Sharjah Family and Community Council, and ten ministers. It is the second edition of the series mandated by the Tashkent Declaration, and where the first edition argued that investment in the early years pays, this one assumes the argument is settled and prices the work. The arithmetic is unsentimental. Low- and lower-middle-income countries would need to invest an average of $69 billion each year between 2027 and 2030 to deliver one year of pre-primary education at minimum quality standards; public financing is projected to cover only half, leaving an average annual gap of $35 billion. Government spending on pre-primary education accounts for just 3 to 4 per cent of education budgets in those countries, which is why classrooms are overcrowded, staff underqualified and inclusion services thin. Access has stopped improving: enrolment rose from 64 per cent in 2003 to 75 per cent in 2024, but growth has stalled for a decade, and only 59 per cent of children entering primary school worldwide have attended at least one year of pre-school &mdash; a figure that has barely moved since 2015. The regional spread is wider than the global average suggests. Participation in the year before primary entry exceeded 90 per cent in Europe and Northern America and in Latin America and the Caribbean, while it remained close to 50 per cent in Northern Africa and Western Asia and in sub-Saharan Africa. Only 64 per cent of children aged 24 to 59 months are developing as expected for their age, falling to 53 per cent in sub-Saharan Africa. The workforce gap is of the same order: the world needs about 6 million additional pre-primary educators by 2030, and only 57 per cent of pre-primary teachers in low-income countries meet minimum training requirements.</p>
                        <p class="mb-6">The report's second half is the part a finance ministry reads first. Underinvestment carries a price as well as a cost: the cost of inaction is estimated at an average of 3 per cent of GDP globally, rising to as much as 7 per cent in low-income countries. Against that, every dollar invested in closing childcare policy gaps could generate an estimated $3.76 in additional global GDP by 2035. The report sets out five priorities &mdash; predictable multi-year financing for the early years, a dedicated push on children under three, coordinated government-led systems across education, health and social protection, investment in a qualified and supported workforce, and financing inclusion while reducing costs for families. It is that last clause that makes the document relevant to a household budget: the report treats the cost borne by parents as a financing instrument, not a private misfortune.</p>
                        <p class="mb-10 font-bold text-red-600 uppercase tracking-tight italic">"UNESCO calls on all countries to establish sustainable, equitable and coordinated financing systems that keep the needs of the youngest and most disadvantaged children at the core." &mdash; Khaled El-Enany, UNESCO Director-General, November 20, 2026</p>
                    </div>
                    <div class="bg-amber-50 border-l-8 border-amber-600 p-8 rounded-r-3xl">
                        <div class="flex flex-col md:flex-row items-center gap-8">
                            <img src="https://catalogimages.wiley.com/images/db/jimages/9781394422401.jpg" class="w-32 h-44 object-contain rounded-lg shadow-lg">
                            <div><h3 class="text-xl font-black text-amber-900 mb-2">Essential Reading for November 29:</h3><p class="text-sm text-amber-800 mb-4 italic">Lost in Place</p><p class="text-xs text-amber-700 mb-6">If governments are counting the years before a child enters school, the household should count the ones that arrive after it leaves.</p><a href="blog/lost-in-place-review.html" class="inline-block bg-amber-600 text-white font-black px-6 py-3 rounded-xl hover:bg-amber-700 transition text-xs">Read Review &rarr;</a></div>
                        </div>
                    </div>
                </div>
                <!-- Latest Update: November 12 -->
`;

const marker = '                <!-- Latest Update: November 12 -->\n';
must(n.split(marker).length === 2, 'nov12 marker count');
n = n.replace(marker, block);

const oldBadge = '<div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 12, 2026</div>';
const newBadge = '<div class="bg-slate-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Previous Update &bull; November 12, 2026</div>';
must(n.split(oldBadge).length === 2, 'nov12 badge count');
n = n.replace(oldBadge, newBadge);

const oldH1 = 'mb-6 leading-tight">Canada Adds Early Childhood Educators';
const newH1 = 'mb-6 leading-tight text-slate-700">Canada Adds Early Childhood Educators';
must(n.split(oldH1).length === 2, 'nov12 h1 count');
n = n.replace(oldH1, newH1);
write('news.html', n);

/* ---------------- resources.html ---------------- */
let r = read('resources.html');
const oldDate = `Today's Trending Picks <span class="text-amber-500 text-sm ml-2">November 12, 2026</span>`;
const newDate = `Today's Trending Picks <span class="text-amber-500 text-sm ml-2">November 29, 2026</span>`;
must(r.split(oldDate).length === 2, 'resources date');
r = r.replace(oldDate, newDate);

const cards = [
  {
    key: 'Screen Smart Children',
    img: 'https://catalogimages.wiley.com/images/db/jimages/9781394422401.jpg',
    alt: 'Lost in Place',
    title: 'Lost in Place',
    blurb: 'Kim Muench&rsquo;s November 24 guide to the adult child who has not launched, and the subsidy with no end date.',
    review: 'blog/lost-in-place-review.html',
    amazon: 'https://www.amazon.com/s?k=Lost+in+Place+Kim+Muench&tag=childcost2026-20',
    buy: 'amber'
  },
  {
    key: 'Ordinary Days and Tender Places',
    img: 'https://shewritespress.com/wp-content/uploads/2026/08/Fault-Line-Boy_Cover.jpg',
    alt: 'Fault Line Boy',
    title: 'Fault Line Boy',
    blurb: 'Jen Murphy Parker&rsquo;s November 17 account of pediatric epilepsy, and the $2 million centre her family had to fund first.',
    review: 'blog/fault-line-boy-review.html',
    amazon: 'https://www.amazon.com/s?k=Fault+Line+Boy+Jen+Murphy+Parker&tag=childcost2026-20',
    buy: 'rose'
  },
  {
    key: 'The Birth Hour',
    img: 'https://images.penguinrandomhouse.com/cover/9780262054782',
    alt: 'A Mother\'s Brain',
    title: 'A Mother\'s Brain',
    blurb: 'Susana Carmona&rsquo;s MIT Press study of matrescence, and the nine months of renovation no invoice ever covers.',
    review: 'blog/a-mothers-brain-review.html',
    amazon: 'https://www.amazon.com/s?k=A+Mother%27s+Brain+Susana+Carmona&tag=childcost2026-20',
    buy: 'indigo'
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
const newCards = `            <!-- Article: Lost in Place -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-amber-500/20 overflow-hidden hover:shadow-md transition"><img src="https://catalogimages.wiley.com/images/db/jimages/9781394422401.jpg" class="w-full h-64 object-cover"><div class="p-8"><span class="text-amber-600 font-bold text-xs uppercase tracking-widest">Adult Children & Money</span><h2 class="text-xl font-bold mt-4 mb-4">Lost in Place: The One Childcare Bill With No End Date</h2><p class="text-slate-500 text-sm mb-6">A parent coach on the expense that arrives after the family thought it had finished paying, and why an unbounded subsidy is not generosity.</p><a href="blog/lost-in-place-review.html" class="inline-block font-bold text-amber-600 hover:text-amber-700">Read Article &rarr;</a></div></div>
            <!-- Article: Fault Line Boy -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-rose-500/20 overflow-hidden hover:shadow-md transition"><img src="https://shewritespress.com/wp-content/uploads/2026/08/Fault-Line-Boy_Cover.jpg" class="w-full h-64 object-cover"><div class="p-8"><span class="text-rose-600 font-bold text-xs uppercase tracking-widest">Caregiving & Cost</span><h2 class="text-xl font-bold mt-4 mb-4">Fault Line Boy: The Two Million Dollars Behind One Diagnosis</h2><p class="text-slate-500 text-sm mb-6">Jen Murphy Parker's account of pediatric epilepsy, and of the care centre her family had to fund before the treatment could exist.</p><a href="blog/fault-line-boy-review.html" class="inline-block font-bold text-rose-600 hover:text-rose-700">Read Article &rarr;</a></div></div>
            <!-- Article: A Mother's Brain -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-indigo-500/20 overflow-hidden hover:shadow-md transition"><img src="https://images.penguinrandomhouse.com/cover/9780262054782" class="w-full h-64 object-cover"><div class="p-8"><span class="text-indigo-600 font-bold text-xs uppercase tracking-widest">Maternal Health</span><h2 class="text-xl font-bold mt-4 mb-4">A Mother's Brain: The Most Expensive Renovation Is Never Invoiced</h2><p class="text-slate-500 text-sm mb-6">Susana Carmona on how pregnancy rebuilds the brain more profoundly than adolescence, and why support decides the outcome.</p><a href="blog/a-mothers-brain-review.html" class="inline-block font-bold text-indigo-600 hover:text-indigo-700">Read Article &rarr;</a></div></div>
`;
const gm = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">\n';
must(b.split(gm).length === 2, 'blog grid marker count');
b = b.replace(gm, gm + newCards);
write('blog.html', b);

/* ---------------- index.html ---------------- */
let i = read('index.html');
must(i.split('>Nov 12<').length === 2, 'index badge');
i = i.replace('>Nov 12<', '>Nov 29<');
must(i.split('Updated for November 12, 2026').length === 2, 'index date');
i = i.replace('Updated for November 12, 2026', 'Updated for November 29, 2026');
write('index.html', i);

console.log('site pages updated');
