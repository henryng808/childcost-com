const fs = require('fs');
const path = require('path');
const BASE = __dirname;

function read(p) { return fs.readFileSync(path.join(BASE, p), 'utf8').replace(/\r\n/g, '\n'); }
function write(p, s) { fs.writeFileSync(path.join(BASE, p), s.replace(/\n/g, '\r\n'), 'utf8'); }
function must(cond, msg) { if (!cond) throw new Error('CHECK FAILED: ' + msg); }

/* ---------------- news.html ---------------- */
let n = read('news.html');

const block = `                <!-- Latest Update: November 30 -->
                 <div class="bg-white border-2 border-slate-200 rounded-[40px] p-8 md:p-12 shadow-sm mb-12">
                     <div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 30, 2026</div>
                     <h1 class="text-4xl md:text-5xl font-black mb-6 leading-tight">Uruguay Made Care a Right, Built It Into Public Infrastructure &mdash; and Still Cannot Fully Pay For It</h1>
                     <p class="text-lg text-slate-600 mb-8 leading-relaxed font-medium">A decade after a law declared care for children, older people and people with disabilities a right rather than a private burden, Uruguay's integrated care system reaches about 78,000 children and more than 6,000 people with severe disabilities. It is the clearest working model of care as public infrastructure &mdash; and its own architect now calls it "absolutely underfunded."</p>
                     <div class="prose prose-slate prose-lg max-w-none">
                         <p class="mb-6">Vox published its account of Uruguay's Sistema Nacional Integrado de Cuidados on November 20, 2026, and the ordinary day it describes is the point: a family drops a two-year-old at a neighbourhood childcare centre for little or no fee, sends a four-year-old to free public preschool nearby, and receives a government-subsidised personal assistant for an 82-year-old father some eighty hours a month. The system is not means-tested into irrelevance. A little more than a decade ago the country passed a law declaring that care for children, seniors, people with disabilities and the caregivers themselves is a right, and it has been trying to make good on the promise since. Across a country of about 3.4 million people, SNIC now provides early childhood care for some 78,000 children, subsidised home assistants for more than 6,000 people with severe disabilities, and day centres and emergency call services for older adults, through a network of community-run centres, certified care workers and a national agency that coordinates the whole. Uruguay's leaders describe it as the &ldquo;fourth pillar&rdquo; of social protection, alongside education, social security and health.</p>
                         <p class="mb-6">The financing is where a household budget and a national budget finally meet. Uruguay frames care as a &ldquo;co-responsibility&rdquo; rather than a state monopoly: government regulates and helps fund, while families, communities, employers and private providers share the work. That design kept the system politically survivable and kept its costs visible. The country spends less than 0.1 per cent of GDP on long-term care, but a government-convened commission estimated that universal coverage would require roughly ten times that, and more than 7,000 people are currently waiting for a subsidised personal care assistant. The demographic pressure is the same one now arriving in richer countries: Uruguay has one of the oldest populations in Latin America and a fertility rate estimated at about 1.2 children per woman, well below replacement, which means more people needing care, fewer workers to fund it, and smaller families to absorb the difference. Fernando Filgueira, a sociologist who helped design the system and now heads the UN Population Fund in Uruguay, told Vox that when the battle comes over resources, care &ldquo;usually gets the short stick,&rdquo; and described the system as &ldquo;absolutely underfunded.&rdquo;</p>
                         <p class="mb-6">What makes the case worth reading from outside Latin America is the order of operations. Uruguay did not wait for affluence to build a care system; it built one and is now arguing about how to pay for it, which is the reverse of the sequence most English-language policy debates assume. The system also exists because of measurement: the country's first time-use survey, run in 2003 by researchers at the Universidad de la Rep&uacute;blica, found that women in Montevideo and its metropolitan area were doing about two-thirds of all unpaid work, and that once paid and unpaid work were added together, women were working roughly six hours a week more than men. Care became a fiscal subject only after it became a counted one. The transferable lesson is unglamorous and cheap: a country that never measures unpaid care never budgets for it, and neither does a household.</p>
                         <p class="mb-10 font-bold text-red-600 uppercase tracking-tight italic">"When the battle comes regarding resources, it usually gets the short stick... The system is absolutely underfunded." &mdash; Fernando Filgueira, UN Population Fund, Uruguay, in Vox, November 20, 2026</p>
                     </div>
                     <div class="bg-amber-50 border-l-8 border-amber-600 p-8 rounded-r-3xl">
                         <div class="flex flex-col md:flex-row items-center gap-8">
                             <img src="https://catalogimages.wiley.com/images/db/jimages/9781394422401.jpg" class="w-32 h-44 object-contain rounded-lg shadow-lg">
                             <div><h3 class="text-xl font-black text-amber-900 mb-2">Essential Reading for November 30:</h3><p class="text-sm text-amber-800 mb-4 italic">Lost in Place</p><p class="text-xs text-amber-700 mb-6">If a state can treat care as infrastructure, a household can at least write a review date into the care it gives an adult child.</p><a href="blog/lost-in-place-review.html" class="inline-block bg-amber-600 text-white font-black px-6 py-3 rounded-xl hover:bg-amber-700 transition text-xs">Read Review &rarr;</a></div>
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
const newDate = `Today's Trending Picks <span class="text-amber-500 text-sm ml-2">November 30, 2026</span>`;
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
    img: 'https://mit-press-new-us.imgix.net/covers/9780262054782.jpg?auto=format&w=600',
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
            <div class="bg-white rounded-3xl shadow-sm border-2 border-amber-500/20 overflow-hidden hover:shadow-md transition"><img src="https://catalogimages.wiley.com/images/db/jimages/9781394422401.jpg" class="w-full h-64 object-cover"><div class="p-8"><span class="text-amber-600 font-bold text-xs uppercase tracking-widest">Adult Children &amp; Money</span><h2 class="text-xl font-bold mt-4 mb-4">Lost in Place: The Childcare Bill With No End Date</h2><p class="text-slate-500 text-sm mb-6">A parent coach on the expense that arrives after the family thought it had finished paying, and why an unbounded subsidy is not generosity.</p><a href="blog/lost-in-place-review.html" class="inline-block font-bold text-amber-600 hover:text-amber-700">Read Article &rarr;</a></div></div>
            <!-- Article: Fault Line Boy -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-rose-500/20 overflow-hidden hover:shadow-md transition"><img src="https://shewritespress.com/wp-content/uploads/2026/08/Fault-Line-Boy_Cover.jpg" class="w-full h-64 object-cover"><div class="p-8"><span class="text-rose-600 font-bold text-xs uppercase tracking-widest">Caregiving &amp; Cost</span><h2 class="text-xl font-bold mt-4 mb-4">Fault Line Boy: The Two Million Dollars Behind One Diagnosis</h2><p class="text-slate-500 text-sm mb-6">Jen Murphy Parker's account of pediatric epilepsy, and of the care centre her family had to fund before the treatment could exist.</p><a href="blog/fault-line-boy-review.html" class="inline-block font-bold text-rose-600 hover:text-rose-700">Read Article &rarr;</a></div></div>
            <!-- Article: A Mother's Brain -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-indigo-500/20 overflow-hidden hover:shadow-md transition"><img src="https://mit-press-new-us.imgix.net/covers/9780262054782.jpg?auto=format&w=600" class="w-full h-64 object-cover"><div class="p-8"><span class="text-indigo-600 font-bold text-xs uppercase tracking-widest">Maternal Health</span><h2 class="text-xl font-bold mt-4 mb-4">A Mother's Brain: The Most Expensive Renovation Is Never Invoiced</h2><p class="text-slate-500 text-sm mb-6">Susana Carmona on how pregnancy rebuilds the brain more profoundly than adolescence, and why support decides the outcome.</p><a href="blog/a-mothers-brain-review.html" class="inline-block font-bold text-indigo-600 hover:text-indigo-700">Read Article &rarr;</a></div></div>
`;
const gm = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">\n';
must(b.split(gm).length === 2, 'blog grid marker count');
b = b.replace(gm, gm + newCards);
write('blog.html', b);

/* ---------------- index.html ---------------- */
let i = read('index.html');
must(i.split('>Nov 12<').length === 2, 'index badge');
i = i.replace('>Nov 12<', '>Nov 30<');
must(i.split('Updated for November 12, 2026').length === 2, 'index date');
i = i.replace('Updated for November 12, 2026', 'Updated for November 30, 2026');
write('index.html', i);

console.log('site pages updated');
