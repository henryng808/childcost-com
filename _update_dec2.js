const fs = require('fs');
const path = require('path');
const BASE = __dirname;

function read(p) { return fs.readFileSync(path.join(BASE, p), 'utf8').replace(/\r\n/g, '\n'); }
function write(p, s) { fs.writeFileSync(path.join(BASE, p), s.replace(/\n/g, '\r\n'), 'utf8'); }
function must(cond, msg) { if (!cond) throw new Error('CHECK FAILED: ' + msg); }

/* ---------------- news.html ---------------- */
let n = read('news.html');

const block = `                <!-- Latest Update: December 2 -->
                <div class="bg-white border-2 border-slate-200 rounded-[40px] p-8 md:p-12 shadow-sm mb-12">
                    <div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; December 2, 2026</div>
                    <h1 class="text-4xl md:text-5xl font-black mb-6 leading-tight">Japan Offers Families &yen;10 Million for a Third Child &mdash; and Quietly Admits the Monthly Bill Is the Real Problem</h1>
                    <p class="text-lg text-slate-600 mb-8 leading-relaxed font-medium">The ruling Liberal Democratic Party's population strategy panel has proposed benefits and services worth about 10 million yen for every third and subsequent child, alongside a new government agency for population decline and a call to extend free childcare to children under three. It is the most expensive pronatalist offer in the developed world, and it is aimed squarely at the one birth a household is least likely to have.</p>
                    <div class="prose prose-slate prose-lg max-w-none">
                        <p class="mb-6">Kyodo reported on November 28, 2026 that the panel had settled the proposal and would submit it to Prime Minister Sanae Takaichi shortly, ahead of the government's plan to adopt a comprehensive population strategy by the end of the year. Read past the headline number and the design logic is unusually explicit. A family with two children is not offered anything to stop at two. The money is attached to the marginal child &mdash; the third, and the fourth, and any after that &mdash; because the panel is not trying to make child-rearing affordable in general. It is trying to buy the specific birth that a household has already decided against, usually for arithmetic reasons, and it has concluded that the arithmetic of the third child is the cheapest arithmetic to change.</p>
                        <p class="mb-6">The bundle is worth about 10 million yen, which Newsweek put at roughly $62,500 at current rates when it covered the proposal on November 30. The verb matters more than the figure. Reporting describes benefits and services <em>worth</em> that amount rather than a payment of it, which means the total can include entitlements a family already receives &mdash; the per-child allowance that rises for later children, the birth grant, the free preschool that has been available to children aged three to five in principle since the current expansion. A household reading the headline as a cheque will be disappointed by the deposit. A household reading it as an eighteen-year subsidy schedule is reading it correctly, and that difference is the whole policy.</p>
                        <p class="mb-6">Two other lines in the same document are, for a family budget, more consequential than the ten million. The first asks that free childcare be extended below the current threshold of three to five years, which is where the monthly cost of working parenthood actually sits: infant and toddler care is the most expensive, least available and most rationing-by-waitlist segment of the market. The second calls for national funding so that the cost of medical care, childcare and school lunches does not vary by region. That is a quiet admission that Japan's childcare system is not one system. Where a family lives currently determines what it pays, and the panel is proposing to nationalise the difference.</p>
                        <p class="mb-6">What the panel says out loud is the sentence worth carrying out of the story: the costs of raising children should be shared more broadly across society. That principle is the opposite of a targeted bonus. A bonus says the third child is a public good and pays the parents for producing one. Sharing costs across society says the first child, the second child and the monthly invoice for care are also public infrastructure, and that a country which funds only the marginal birth has decided that the two children a family already has are a private matter. The same document, meanwhile, urges a review of employment policy for older people including raising the retirement age &mdash; the other half of the same ledger, in which a shrinking workforce funds both the care of the young and the pensions of the old.</p>
                        <p class="mb-10 font-bold text-red-600 uppercase tracking-tight italic">&quot;The panel said the costs of raising children should be shared more broadly across society.&quot; &mdash; Kyodo News, reporting the LDP population strategy panel's proposal, November 28, 2026</p>
                    </div>
                    <div class="bg-amber-50 border-l-8 border-amber-600 p-8 rounded-r-3xl">
                        <div class="flex flex-col md:flex-row items-center gap-8">
                            <img src="https://images4.penguinrandomhouse.com/cover/9780593994474" class="w-32 h-44 object-contain rounded-lg shadow-lg">
                            <div><h3 class="text-xl font-black text-amber-900 mb-2">Essential Reading for December 2:</h3><p class="text-sm text-amber-800 mb-4 italic">I See You</p><p class="text-xs text-amber-700 mb-6">A state can attach a subsidy to a birth. It cannot attach one to the decade that costs the most, which a household still has to budget alone.</p><a href="blog/i-see-you-review.html" class="inline-block bg-amber-600 text-white font-black px-6 py-3 rounded-xl hover:bg-amber-700 transition text-xs">Read Review &rarr;</a></div>
                        </div>
                    </div>
                </div>
`;

const marker = '                <!-- Latest Update: November 30 -->\n';
must(n.split(marker).length === 2, 'nov30 marker count');
n = n.replace(marker, block + marker);

const oldBadge = '<div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 30, 2026</div>';
const newBadge = '<div class="bg-slate-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Previous Update &bull; November 30, 2026</div>';
must(n.split(oldBadge).length === 2, 'nov30 badge count');
n = n.replace(oldBadge, newBadge);

const oldH1 = 'mb-6 leading-tight">Uruguay Made Care a Right';
const newH1 = 'mb-6 leading-tight text-slate-700">Uruguay Made Care a Right';
must(n.split(oldH1).length === 2, 'nov30 h1 count');
n = n.replace(oldH1, newH1);
write('news.html', n);

/* ---------------- resources.html ---------------- */
let r = read('resources.html');
const oldDate = `Today's Trending Picks <span class="text-amber-500 text-sm ml-2">November 30, 2026</span>`;
const newDate = `Today's Trending Picks <span class="text-amber-500 text-sm ml-2">December 2, 2026</span>`;
must(r.split(oldDate).length === 2, 'resources date');
r = r.replace(oldDate, newDate);

const cards = [
  {
    key: 'Lost in Place',
    img: 'https://images4.penguinrandomhouse.com/cover/9780593994474',
    alt: 'I See You',
    title: 'I See You',
    blurb: 'Jenny Hwang&rsquo;s December 1 guide to the teen years, and the decade of child-rearing nobody writes a budget for.',
    review: 'blog/i-see-you-review.html',
    amazon: 'https://www.amazon.com/s?k=I+See+You+Jenny+Hwang&tag=childcost2026-20',
    buy: 'amber'
  },
  {
    key: 'Fault Line Boy',
    img: 'https://images2.penguinrandomhouse.com/cover/9780807045114',
    alt: 'Smart and Capable',
    title: 'Smart and Capable',
    blurb: 'Jennifer Keys Adair&rsquo;s December 1 case for the nine childhood experiences that no enrichment programme can sell you.',
    review: 'blog/smart-and-capable-review.html',
    amazon: 'https://www.amazon.com/s?k=Smart+and+Capable+Jennifer+Keys+Adair&tag=childcost2026-20',
    buy: 'rose'
  },
  {
    key: "A Mother's Brain",
    img: 'https://images2.penguinrandomhouse.com/cover/9798217179718',
    alt: 'The Sensory Code',
    title: 'The Sensory Code',
    blurb: 'Laura Petix&rsquo;s occupational therapy guide to the nervous system under the behaviour, and the waitlist nobody prices.',
    review: 'blog/the-sensory-code-review.html',
    amazon: 'https://www.amazon.com/s?k=The+Sensory+Code+Laura+Petix&tag=childcost2026-20',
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
const newCards = `            <!-- Article: I See You -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-sky-500/20 overflow-hidden hover:shadow-md transition"><img src="https://images4.penguinrandomhouse.com/cover/9780593994474" class="w-full h-64 object-cover"><div class="p-8"><span class="text-sky-600 font-bold text-xs uppercase tracking-widest">Teens &amp; Independence</span><h2 class="text-xl font-bold mt-4 mb-4">I See You: The Most Expensive Decade Is the One Nobody Budgets</h2><p class="text-slate-500 text-sm mb-6">A clinical psychologist on why disconnection with a teenager is a doorway rather than an impasse, and why the parent is the cheaper variable to change.</p><a href="blog/i-see-you-review.html" class="inline-block font-bold text-sky-600 hover:text-sky-700">Read Article &rarr;</a></div></div>
            <!-- Article: Smart and Capable -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-emerald-500/20 overflow-hidden hover:shadow-md transition"><img src="https://images2.penguinrandomhouse.com/cover/9780807045114" class="w-full h-64 object-cover"><div class="p-8"><span class="text-emerald-600 font-bold text-xs uppercase tracking-widest">Early Childhood</span><h2 class="text-xl font-bold mt-4 mb-4">Smart and Capable: The Cheapest Enrichment Is the One Nobody Sells</h2><p class="text-slate-500 text-sm mb-6">Jennifer Keys Adair on the nine experiences that build a young child's agency, and why none of them appears on a price list.</p><a href="blog/smart-and-capable-review.html" class="inline-block font-bold text-emerald-600 hover:text-emerald-700">Read Article &rarr;</a></div></div>
            <!-- Article: The Sensory Code -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-violet-500/20 overflow-hidden hover:shadow-md transition"><img src="https://images2.penguinrandomhouse.com/cover/9798217179718" class="w-full h-64 object-cover"><div class="p-8"><span class="text-violet-600 font-bold text-xs uppercase tracking-widest">Neurodiversity &amp; Care</span><h2 class="text-xl font-bold mt-4 mb-4">The Sensory Code: The Cheapest Item in the Sensory Support Pathway</h2><p class="text-slate-500 text-sm mb-6">An occupational therapist on decoding the nervous system under the behaviour, and on why the environment is cheaper than the intervention.</p><a href="blog/the-sensory-code-review.html" class="inline-block font-bold text-violet-600 hover:text-violet-700">Read Article &rarr;</a></div></div>
`;
const gm = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">\n';
must(b.split(gm).length === 2, 'blog grid marker count');
b = b.replace(gm, gm + newCards);
write('blog.html', b);

/* ---------------- index.html ---------------- */
let i = read('index.html');
must(i.split('>Nov 30<').length === 2, 'index badge');
i = i.replace('>Nov 30<', '>Dec 2<');
must(i.split('Updated for November 30, 2026').length === 2, 'index date');
i = i.replace('Updated for November 30, 2026', 'Updated for December 2, 2026');
write('index.html', i);

console.log('site pages updated');
