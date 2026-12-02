const fs = require('fs');
const path = require('path');
const BASE = __dirname;

function read(p) { return fs.readFileSync(path.join(BASE, p), 'utf8').replace(/\r\n/g, '\n'); }
function write(p, s) { fs.writeFileSync(path.join(BASE, p), s.replace(/\n/g, '\r\n'), 'utf8'); }
function must(cond, msg) { if (!cond) { throw new Error('CHECK FAILED: ' + msg); } }

// ---------------- news.html ----------------
let n = read('news.html');

const block = `                <!-- Latest Update: November 11 -->
                <div class="bg-white border-2 border-slate-200 rounded-[40px] p-8 md:p-12 shadow-sm mb-12">
                    <div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 11, 2026</div>
                    <h1 class="text-4xl md:text-5xl font-black mb-6 leading-tight">UNESCO, UNICEF and OECD Will Launch a Global Childcare Financing Report as Access Stagnates and the Gap Widens</h1>
                    <p class="text-lg text-slate-600 mb-8 leading-relaxed font-medium">The second edition of the Global Report on Early Childhood Care and Education will be unveiled at UNESCO headquarters in Paris on 20 November, World Children's Day. Its subject is not whether early childhood pays off but who pays for it &mdash; and the co-publishers say access is stagnating even as the financing gap widens.</p>
                    <div class="prose prose-slate prose-lg max-w-none">
                        <p class="mb-6">UNESCO announced the launch on 10 November. The report is the biennial review mandated by the Tashkent Declaration, adopted by 155 countries at the first intergovernmental world conference on early childhood care and education in November 2022, and it is the second edition of a series that began in 2024 with <em>The Right to a Strong Foundation</em>, published by UNESCO and UNICEF. The 2026 edition adds the OECD as co-publisher and shifts the question. The first report argued that investment in the early years pays; this one assumes the argument is settled and asks how governments actually finance access at scale, moving from &ldquo;the case for investment&rdquo; to pathways, costing and policy options. The concept note is blunt about the starting position: early childhood care and education continues to suffer from chronic underinvestment, fragmented governance across ministries, and persistent data gaps that prevent equity-focused planning and resource allocation. With less than four years left before the 2030 deadline for the sustainable development target that promises quality pre-primary education to every child, UNESCO's own summary of the report's context is that access is stagnating while the financing gap widens. The findings stay under embargo until the launch, but the programme is public. The first day, 19 November, is a technical and partners dialogue organised around four thematic sessions, including how to cost realistic investment plans and how to close the data gaps that keep early childhood invisible in national budgets. The second day is political: ministerial dialogues, a commitment roundtable, and statements from heads of state and government, framed as intentions to be turned into costed pledges at a World Summit on Financing Early Childhood Care and Education scheduled for June 2027. The timing is deliberate. The launch sits between the July 2026 follow-up to the Transforming Education Summit and a Global Education Meeting in Thailand in March 2027, and the organisers state plainly that the aim is to place early childhood inside the post-2030 education agenda rather than beside it.</p>
                        <p class="mb-10 font-bold text-red-600 uppercase tracking-tight italic">"ECCE continues to suffer from chronic underinvestment, fragmented governance across ministries, and persistent data gaps that prevent equity-focused planning and resource allocation." &mdash; UNESCO, UNICEF and OECD, 2026 Global Report concept note</p>
                    </div>
                    <div class="bg-emerald-50 border-l-8 border-emerald-600 p-8 rounded-r-3xl">
                        <div class="flex flex-col md:flex-row items-center gap-8">
                            <img src="https://postpartumu.com/wp-content/uploads/2026/07/Book-image_lo-res-scaled.webp" class="w-32 h-44 object-contain rounded-lg shadow-lg">
                            <div><h3 class="text-xl font-black text-emerald-900 mb-2">Essential Reading for November 11:</h3><p class="text-sm text-emerald-800 mb-4 italic">Everything You Know About Postpartum Is Wrong</p><p class="text-xs text-emerald-700 mb-6">If governments are arguing about who pays for the first years of care, the household should know what the first six weeks actually leave unpaid.</p><a href="blog/postpartum-is-wrong-review.html" class="inline-block bg-emerald-600 text-white font-black px-6 py-3 rounded-xl hover:bg-emerald-700 transition text-xs">Read Review &rarr;</a></div>
                        </div>
                    </div>
                </div>
                <!-- Latest Update: November 10 -->
`;

const marker = '                <!-- Latest Update: November 10 -->\n';
must(n.split(marker).length === 2, 'nov10 marker count');
n = n.replace(marker, block);

const oldBadge = '<div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 10, 2026</div>';
const newBadge = '<div class="bg-slate-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Previous Update &bull; November 10, 2026</div>';
must(n.split(oldBadge).length === 2, 'nov10 badge count');
n = n.replace(oldBadge, newBadge);

const oldH1 = 'mb-6 leading-tight">OECD: Korea';
const newH1 = 'mb-6 leading-tight text-slate-700">OECD: Korea';
must(n.split(oldH1).length === 2, 'nov10 h1 count');
n = n.replace(oldH1, newH1);
write('news.html', n);

// ---------------- resources.html ----------------
let r = read('resources.html');
const oldDate = `Today's Trending Picks <span class="text-amber-500 text-sm ml-2">November 10, 2026</span>`;
const newDate = `Today's Trending Picks <span class="text-amber-500 text-sm ml-2">November 11, 2026</span>`;
must(r.split(oldDate).length === 2, 'resources date');
r = r.replace(oldDate, newDate);

const cards = [
  {
    key: 'Actually, You\'re Fine',
    img: 'https://postpartumu.com/wp-content/uploads/2026/07/Book-image_lo-res-scaled.webp',
    alt: 'Everything You Know About Postpartum Is Wrong',
    title: 'Everything You Know About Postpartum Is Wrong',
    blurb: 'Maranda Bower&rsquo;s November 24 case that postpartum is a two-year event, not a six-week billing code.',
    review: 'blog/postpartum-is-wrong-review.html',
    amazon: 'https://www.amazon.com/s?k=Everything+You+Know+About+Postpartum+Is+Wrong+Maranda+Bower&tag=childcost2026-20',
    buy: 'emerald'
  },
  {
    key: 'You Are the Parent',
    img: 'https://invisiblescoreboard.com/assets/img/book-cover.jpg',
    alt: 'The Parent Behind the Athlete',
    title: 'The Parent Behind the Athlete',
    blurb: 'BJ Johnson&rsquo;s November 17 account of the youth-sports investment and the parent holding the invoice.',
    review: 'blog/parent-behind-the-athlete-review.html',
    amazon: 'https://www.amazon.com/s?k=The+Parent+Behind+the+Athlete+BJ+Johnson&tag=childcost2026-20',
    buy: 'orange'
  },
  {
    key: 'Raising Conscious Daughters',
    img: 'https://cwsimages.ingramcontent.com/cdsImages/imageloader?id=BSYf9JJty7pxX2ABozYHhhFvLhLD2KdEP9LNrzDlGAW1Hbh0YlFo9l+QLS09T67UhqR2BhrHgKZcjMN5UJL/NYfTlHSyRZ8wpVLrWj6kfck+KMH/9QyQEvLiT5w9gg3hpN8pZxdz59glzK/9CeAtivE1Pm1Pw+N5U6mGpOb97b8=&amp;size=640',
    alt: 'What Should My Children Do?',
    title: 'What Should My Children Do?',
    blurb: 'Daniel Susskind&rsquo;s November 17 guide to what education spending buys in an AI labour market.',
    review: 'blog/what-should-my-children-do-review.html',
    amazon: 'https://www.amazon.com/s?k=What+Should+My+Children+Do+Daniel+Susskind&tag=childcost2026-20',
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

// ---------------- blog.html ----------------
let b = read('blog.html');
const newCards = `            <!-- Article: Everything You Know About Postpartum Is Wrong -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-emerald-500/20 overflow-hidden hover:shadow-md transition"><img src="https://postpartumu.com/wp-content/uploads/2026/07/Book-image_lo-res-scaled.webp" class="w-full h-64 object-cover"><div class="p-8"><span class="text-emerald-600 font-bold text-xs uppercase tracking-widest">Health & Recovery</span><h2 class="text-xl font-bold mt-4 mb-4">Everything You Know About Postpartum Is Wrong: The Six-Week Bill You Keep Paying</h2><p class="text-slate-500 text-sm mb-6">Maranda Bower's November 24 argument that postpartum is a two-year physiological event the billing system treats as a six-week one.</p><a href="blog/postpartum-is-wrong-review.html" class="inline-block font-bold text-emerald-600 hover:text-emerald-700">Read Article &rarr;</a></div></div>
            <!-- Article: The Parent Behind the Athlete -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-orange-500/20 overflow-hidden hover:shadow-md transition"><img src="https://invisiblescoreboard.com/assets/img/book-cover.jpg" class="w-full h-64 object-cover"><div class="p-8"><span class="text-orange-600 font-bold text-xs uppercase tracking-widest">Sports & Money</span><h2 class="text-xl font-bold mt-4 mb-4">The Parent Behind the Athlete: The Investment That Doesn't Owe You a Return</h2><p class="text-slate-500 text-sm mb-6">BJ Johnson's November 17 account of what travel teams cost a family, and what the spending does to the parent.</p><a href="blog/parent-behind-the-athlete-review.html" class="inline-block font-bold text-orange-600 hover:text-orange-700">Read Article &rarr;</a></div></div>
            <!-- Article: What Should My Children Do? -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-indigo-500/20 overflow-hidden hover:shadow-md transition"><img src="https://cwsimages.ingramcontent.com/cdsImages/imageloader?id=BSYf9JJty7pxX2ABozYHhhFvLhLD2KdEP9LNrzDlGAW1Hbh0YlFo9l+QLS09T67UhqR2BhrHgKZcjMN5UJL/NYfTlHSyRZ8wpVLrWj6kfck+KMH/9QyQEvLiT5w9gg3hpN8pZxdz59glzK/9CeAtivE1Pm1Pw+N5U6mGpOb97b8=&amp;size=640" class="w-full h-64 object-cover"><div class="p-8"><span class="text-indigo-600 font-bold text-xs uppercase tracking-widest">AI & Education</span><h2 class="text-xl font-bold mt-4 mb-4">What Should My Children Do?: Buying Capabilities Instead of Credentials</h2><p class="text-slate-500 text-sm mb-6">Daniel Susskind's November 17 guide to what a family's largest line item actually buys.</p><a href="blog/what-should-my-children-do-review.html" class="inline-block font-bold text-indigo-600 hover:text-indigo-700">Read Article &rarr;</a></div></div>
`;
const gm = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">\n';
must(b.split(gm).length === 2, 'blog grid marker count');
b = b.replace(gm, gm + newCards);
write('blog.html', b);

// ---------------- index.html ----------------
let i = read('index.html');
must(i.split('>Nov 10<').length === 2, 'index badge');
i = i.replace('>Nov 10<', '>Nov 11<');
must(i.split('Updated for November 10, 2026').length === 2, 'index date');
i = i.replace('Updated for November 10, 2026', 'Updated for November 11, 2026');
write('index.html', i);

console.log('site pages updated');
