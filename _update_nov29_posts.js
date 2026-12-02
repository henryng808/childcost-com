const fs = require('fs');
const path = require('path');
const BASE = __dirname;
const DATE = 'November 29, 2026';

const HEAD = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>{title} | ChildCost - {cat}</title><script src="https://cdn.tailwindcss.com"></script><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap" rel="stylesheet"><style>body{font-family:'Inter',sans-serif}</style></head>
<body class="bg-white text-slate-900 leading-relaxed">
<nav class="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-50"><div class="max-w-6xl mx-auto flex justify-between items-center"><div class="flex items-center space-x-2"><svg class="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z"></path></svg><a href="../index.html" class="text-xl font-extrabold tracking-tight">ChildCost<span class="text-blue-600">.com</span></a></div><div class="flex items-center space-x-4"><a href="../news.html" class="text-xs font-bold uppercase tracking-widest hover:text-blue-600 transition">News</a><a href="../blog.html" class="text-xs font-bold uppercase tracking-widest text-blue-600">Blog</a></div></div></nav>
<article class="max-w-3xl mx-auto px-6 py-20"><div class="mb-12 text-center"><span class="bg-{c}-100 text-{c}-600 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">{cat}</span><h1 class="text-4xl md:text-6xl font-black mb-8 leading-tight">{h1}</h1><div class="flex items-center justify-center space-x-4 mb-12"><img src="{cover}" class="w-12 h-12 rounded-full bg-slate-100 object-cover"><div class="text-left"><div class="text-sm font-bold">ChildCost Editorial Team</div><div class="text-xs text-slate-500">{date} &bull; {mins} min read</div></div></div></div>
<div class="prose prose-slate prose-lg max-w-none mb-16">
`;

const TAIL = `</div>
<div class="bg-{c}-900 rounded-[40px] p-10 text-white text-center"><h3 class="text-3xl font-black mb-6">{cta_h}</h3><p class="text-{c}-200 mb-8 max-w-md mx-auto">{cta_p}</p><a href="{amazon}" target="_blank" class="inline-block bg-{c}-500 text-white font-black px-10 py-5 rounded-2xl hover:bg-{c}-600 transition shadow-2xl">Buy on Amazon</a></div></article>
<footer class="bg-slate-50 py-20 border-t border-slate-200"><div class="max-w-6xl mx-auto px-6 text-center"><p class="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">&copy; 2026 ChildCost Global</p><p class="text-slate-500 text-[10px]">As an Amazon Associate, we earn from qualifying purchases.</p></div></footer>
</body></html>`;

function build(fn, title, cat, h1, cover, mins, body, c, cta_h, cta_p, amazon) {
  let s = HEAD
    .replace(/\{title\}/g, title)
    .replace(/\{cat\}/g, cat)
    .replace(/\{h1\}/g, h1)
    .replace(/\{cover\}/g, cover)
    .replace(/\{date\}/g, DATE)
    .replace(/\{mins\}/g, mins)
    .replace(/\{c\}/g, c);
  s += body.trim() + '\n';
  s += TAIL
    .replace(/\{c\}/g, c)
    .replace(/\{cta_h\}/g, cta_h)
    .replace(/\{cta_p\}/g, cta_p)
    .replace(/\{amazon\}/g, amazon);
  fs.writeFileSync(path.join(BASE, 'blog', fn), s.replace(/\n/g, '\r\n'), 'utf8');
}

/* ---------------------------------------------------------------- 1 */
const body1 = `
<p><strong>Lost in Place: How to Support, Motivate, and Launch an Adult Child</strong> by Kim Muench is published on November 24, 2026 by Jossey-Bass. It runs 256 pages and lists at $30.00 in hardcover, with an ebook edition at $18.00. Muench is a certified parent coach who works specifically with parents of emerging adults aged 18 to 30, and her practice rests on two credentials that rarely appear together: professional coach training, and having parented through addiction and mental health crises in her own family.</p>
<p>Every other line item on this site assumes a deadline. Formula, preschool, tuition, the cello rental: each has an end date printed on it. The adult child who has not launched is the one expense with no end date at all, and it arrives after a family believes it has finished paying. The publisher's framing number is blunt: one in three adults in the United States aged 18 to 34 still lives at home. Whatever a household thinks it has budgeted for the eighteenth year, the arithmetic has been quietly rewritten for a decade or more past it.</p>
<h2 class="text-3xl font-black mb-6 italic">Three Things a Parent Controls</h2>
<p>The book's structure is what makes it usable rather than consoling. Muench builds the framework around three variables she argues are actually within a parent's reach: how you show up, what you provide, and how you respond. That list is deliberately narrower than the problem. It excludes the job market, the housing market, the mental health system and the child's own motivation, which is where most parental energy goes and where none of it works.</p>
<p>The chapter that will be dog-eared first is the one about financial boundaries. The publisher promises tools for &ldquo;setting healthy financial boundaries when adult children rely on parental support for housing, groceries, and utilities&rdquo; &mdash; a sentence that describes a recurring expense as much as a relationship. The distinction Muench draws is between support that is bounded and support that is ambient: rent that is agreed, dated and reviewed, versus a household in which an adult's groceries simply join the family's and nobody ever says a number out loud.</p>
<p>The rest of the framework follows from that. Strategies for addressing motivation gaps and mental health struggles sit alongside guidance on replacing fear-based reactions with calm, confident responses. The case studies and the &ldquo;Parent Points to Ponder&rdquo; prompts are the mechanism for changing behaviour, and the publisher notes QR-linked resources that extend the material beyond the page &mdash; a small thing that matters in a category where the appendix is usually a list of other books.</p>
<h2 class="text-3xl font-black mb-6">Why &ldquo;Shame-Free&rdquo; Is a Cost Argument</h2>
<p>The book is marketed as secular and shame-free, and both adjectives are doing financial work. Shame is expensive. A parent who feels judged for the arrangement stops negotiating it, and an arrangement that is never negotiated has no ceiling. The tough-love shelf sells the opposite product: an ultimatum, a date, a door. That approach has a real appeal for a household that has already spent five figures on a year it did not plan, but an ultimatum is a single transaction with an unknown failure cost, and it is not a policy.</p>
<p>Muench's alternative is closer to what a family actually needs from a budget: a stated contribution, a review date, and a definition of progress that both parties can see. It is less satisfying than a deadline and considerably cheaper than a rupture.</p>
<h2 class="text-3xl font-black mb-6">The Line Item Nobody Names</h2>
<p>There is a second cost that the book's subject exposes, and it is not the one in the bank account. A parent who is managing an adult child's housing, medication, applications and mood is doing unpaid case management, and that labour usually displaces paid work, sleep or both. The framework's first element &mdash; how you show up &mdash; is therefore not a wellness instruction. It is a capacity constraint. A household cannot sustain an open-ended subsidy on a closed supply of energy.</p>
<p>That is the honest reason to buy the book rather than simply have the conversation. Most families in this position have had the conversation, several times, at the wrong hour, without a structure, and the result was an argument rather than a plan. Two hundred and fifty-six pages is a cheap way to arrive at the second attempt with a framework instead of a grievance.</p>
<h3 class="text-2xl font-bold mb-4">Lessons for Families:</h3>
<ul class="list-disc pl-6 mb-8 space-y-4"><li><strong>Put a Number and a Date on the Support:</strong> An unbounded subsidy is not generosity, it is an unmonitored expense. A stated monthly contribution with a review date converts it into a decision.</li><li><strong>Separate the Money From the Love:</strong> The framework's three variables are all about parental behaviour, not the child's. Budget for what you will do; stop budgeting for what you can make them do.</li><li><strong>Count the Unpaid Case Management:</strong> Hours spent managing an adult child's applications, appointments and crises are hours not spent earning or resting. Price them, or they will be spent anyway.</li></ul>
<h2 class="text-3xl font-black mb-6 text-amber-600">The ChildCost Verdict</h2>
<p><em>Lost in Place</em> arrives in the week when the year's family budgets are being written, which is precisely when the adult child's line item gets either formalised or ignored for another twelve months. At $30.00 it costs roughly what a month of an unbudgeted household contribution costs, and it is the only item in that comparison that gets cheaper the earlier you buy it. It will not launch anyone. It will tell a parent which of the three things they control is currently out of control &mdash; and for most families in this position, that alone is worth more than the hardcover.</p>
`;

build('lost-in-place-review.html',
  'Lost in Place Review',
  'Adult Children &amp; Money',
  'Lost in Place: The One Childcare Bill With No End Date',
  'https://catalogimages.wiley.com/images/db/jimages/9781394422401.jpg',
  '8', body1, 'amber',
  'Read It Before You Renew the Subsidy',
  'A parent coach on the expense that arrives after the family thought it had finished paying &mdash; and on why an unbounded subsidy is not generosity.',
  'https://www.amazon.com/s?k=Lost+in+Place+Kim+Muench&tag=childcost2026-20');

/* ---------------------------------------------------------------- 2 */
const body2 = `
<p><strong>Fault Line Boy: A Mother&rsquo;s Reckoning with Epilepsy</strong> by Jen Murphy Parker is published on November 17, 2026 by She Writes Press. It runs 232 pages in paperback. Parker earned her master&rsquo;s degree from Northwestern University&rsquo;s Medill School of Journalism and writes a monthly Substack; her essays have appeared in a range of literary outlets. She is the mother of four children and lives in Hillsborough, California, with her husband and youngest son.</p>
<p>The book begins with a sentence a household cannot budget for: when her youngest son, Lew, starts having relentless seizures, the ordinary chaos of raising four children disappears overnight. What follows is described by the publisher as a crash course in pediatric neurology &mdash; ambulance rides, ICU nights, medication trials, and what Parker calls the slow, brutal math of risk. That last phrase is the most accurate description of a medical budget anyone has put on a cover this year.</p>
<h2 class="text-3xl font-black mb-6 italic">The Invoice Arrives in Instalments</h2>
<p>A rare diagnosis does not present a bill. It presents a sequence: the first ambulance, the first hospital, the first specialist who is not the right specialist, the second opinion, the medication that works for eleven weeks, the medication that does not, the school meeting, the therapy that is not covered, the home modification nobody mentioned. Each item is small enough to absorb. The sequence is not. Families in this position rarely describe a catastrophe; they describe a decade.</p>
<p>Parker's structure reflects that. The narrative moves through intensive care and then out of it, into the long middle where the medical system becomes a recurring appointment rather than an emergency, and where the family's other four-fifths of ordinary life continues to require dinner. The publisher's summary is careful to promise humour alongside the lyricism, which is not decoration: a household under this kind of pressure either develops a comic register or stops functioning.</p>
<h2 class="text-3xl font-black mb-6">The Two Million Dollars Nobody Budgeted</h2>
<p>The detail that belongs on this site is in the author biography rather than the narrative. In partnership with Dr. Joseph Sullivan, Lew's neurologist, Parker raised more than $2 million to establish a pediatric centre for comprehensive epilepsy care at UCSF Benioff Children's Hospital.</p>
<p>Read that as an economic fact and it is startling. The expertise her son needed did not exist as a purchasable service at the moment he needed it, so his family's response was to fund the capital cost of building it. Most households in that position cannot do this, and the ones who can are rarely inclined to. The $2 million is not a medical bill; it is the price of the infrastructure that turns a rare diagnosis from a private emergency into a treatable condition &mdash; and it was raised by a parent, privately, because the system had not priced it.</p>
<p>That is the argument for reading a memoir on a site about costs. The published price of a treatment is the visible part. The invisible part is the centre that had to be built, the neurologist who had to be recruited, and the years of unpaid advocacy that preceded both.</p>
<h2 class="text-3xl font-black mb-6">What the Book Refuses to Do</h2>
<p>It refuses to resolve. The publisher's language is about endurance and recalibration, about learning to live alongside uncertainty and finding &ldquo;a quiet thread of resilience&rdquo; rather than a cure. For a reader looking for the ending where the seizures stop, this will be an unsatisfying book. For a family currently inside the first year of a diagnosis, it is the more useful one, because the useful information is about how a household reorganises its money, its marriage and its attention around a condition that will not be finished.</p>
<p>It is also, quietly, a book about marriage under financial and emotional load, and about the strange intimacy of long-term caregiving &mdash; two subjects that parenting books usually approach with a worksheet. Parker approaches them with a journalist's scene-building and a mother's recall.</p>
<h3 class="text-2xl font-bold mb-4">Lessons for Families:</h3>
<ul class="list-disc pl-6 mb-8 space-y-4"><li><strong>Budget the Sequence, Not the Event:</strong> A diagnosis produces a decade of instalments. A family that plans for the first hospital stay and not the fifth year will be surprised by the wrong thing.</li><li><strong>Ask Who Else Needs This:</strong> The centre Parker helped fund now serves families she will never meet. Philanthropy is not a financing plan, but it is the reason the service exists.</li><li><strong>Protect the Household's Other Four-Fifths:</strong> Siblings, marriage and income do not pause during a medical crisis. The families that last are the ones that kept paying attention to all of it.</li></ul>
<h2 class="text-3xl font-black mb-6 text-rose-600">The ChildCost Verdict</h2>
<p><em>Fault Line Boy</em> is the rare illness memoir that is honest about the arithmetic: the medication trials, the ICU nights, the two million dollars of infrastructure that had to exist before the care could. At 232 pages it is a weekend, and it costs less than one uncovered specialist visit. It will not tell a family how to pay for a rare diagnosis. It will tell them, precisely and without sentimentality, what the next ten years will actually ask them to fund &mdash; and that is the only version of the news a household can plan against.</p>
`;

build('fault-line-boy-review.html',
  'Fault Line Boy Review',
  'Caregiving &amp; Cost',
  'Fault Line Boy: The Two Million Dollars Behind One Diagnosis',
  'https://shewritespress.com/wp-content/uploads/2026/08/Fault-Line-Boy_Cover.jpg',
  '7', body2, 'rose',
  'Read It Before the Second Opinion',
  'A mother&rsquo;s account of pediatric epilepsy, and of the care centre her family had to fund before the treatment her son needed could exist.',
  'https://www.amazon.com/s?k=Fault+Line+Boy+Jen+Murphy+Parker&tag=childcost2026-20');

/* ---------------------------------------------------------------- 3 */
const body3 = `
<p><strong>A Mother&rsquo;s Brain</strong> by Susana Carmona, translated by Lily Meyer, is published on October 6, 2026 by MIT Press. It runs 192 pages and lists at $27.95 in hardcover. Carmona is one of the neuroscientists who first documented structural change in the maternal brain, and among her current projects is a longitudinal database tracking how mothers' brains change from preconception to several years after childbirth.</p>
<p>The book's premise is a number: 85 per cent of women experience pregnancy at some point in their lives. It is the most common major biological event in the species, and until recently it had almost no rigorous study behind it. That gap is not a mystery. It is a funding decision, and it is the kind of decision that a household pays for indirectly every time a new mother is told that what she is experiencing is hormonal, temporary and unremarkable.</p>
<h2 class="text-3xl font-black mb-6 italic">The Renovation Nobody Quotes</h2>
<p>Carmona's central comparison is that pregnancy transforms the brain more profoundly than adolescence does. Adolescence, by contrast, has an entire industry of books, clinics and school programmes attached to it. Matrescence has a small shelf and, until very recently, a thin evidence base.</p>
<p>The mechanism she describes is not metaphor. Pregnancy triggers rapid, hormone-guided changes in the brain that appear to support maternal wellbeing and the mother&ndash;infant bond. Her account runs from the reshaping of the immune system and hormonal dynamics to the geography of the cortex and its plasticity. And then the detail that stops a reader: some cells carrying the baby's genetic code cross into the mother and reside in her brain for the rest of her life. The publisher's summary calls this a paradigm shift, and for once the phrase is proportionate.</p>
<h2 class="text-3xl font-black mb-6">What the Cost Conversation Gets Wrong</h2>
<p>Households price a baby by buying things: the cot, the pram, the car seat, the monitor. Those are the visible expenditures, and they are the ones a registry can hold. The invisible expenditure is the mother's recovery, which has no line item, no invoice and no standard of completion. A brain that has been reorganised over nine months does not return to its previous configuration on the discharge date, and a household that budgets six weeks of leave is budgeting for a fraction of the event.</p>
<p>Carmona is careful in the direction the evidence points. <em>USA Today</em>, summarising her argument, notes both sides: the changes are a superpower, and neuroplasticity can also create vulnerabilities when birth is difficult, social support is thin, or financial and emotional stress is high. That sentence is the most financially loaded claim in the book. The same biology that produces adaptability produces exposure, and the variable that decides which one a mother gets is largely the support she is given &mdash; which is to say, the money a household and a state are willing to spend.</p>
<p>The reception has been unusually cross-disciplinary for a neuroscience title. <em>Nature</em> described it as directing attention back to the people who are often overlooked once the baby arrives, and asking what about the mother. <em>Science News</em> called it a love letter to mothers who have been invisible to the scientific gaze. <em>Publishers Weekly</em> called it a clarifying overview of the science of the maternal brain. The endorsements run from Lisa Mosconi and Joseph LeDoux to Sarah Blaffer Hrdy and Lucy Jones, whose <em>Matrescence</em> put the word into general circulation.</p>
<h2 class="text-3xl font-black mb-6">The 192-Page Argument for Spending Earlier</h2>
<p>The practical consequence for a family is about sequencing. Money spent on a mother's sleep, support and postnatal care in the first year is not a luxury layered on top of the necessary purchases; it is the input that determines whether the neurological changes of matrescence resolve into resilience or into vulnerability. Carmona does not write a spending guide and MIT Press did not publish a budgeting manual. But a household that understands the size of what is happening will reorder its list, and the reordering is the saving.</p>
<h3 class="text-2xl font-bold mb-4">Lessons for Families:</h3>
<ul class="list-disc pl-6 mb-8 space-y-4"><li><strong>Price the Recovery, Not Just the Equipment:</strong> The registry covers the cot. Nothing covers the nine months of neural reorganisation that follows birth, and that is the larger expenditure.</li><li><strong>Treat Support as an Input, Not a Gift:</strong> The evidence points to social and financial support as the variable that decides whether plasticity becomes resilience or vulnerability.</li><li><strong>Read the Science Before the Marketing:</strong> A category that has been under-studied for decades is a category full of confident claims. 192 pages of evidence is the cheapest correction available.</li></ul>
<h2 class="text-3xl font-black mb-6 text-indigo-600">The ChildCost Verdict</h2>
<p><em>A Mother&rsquo;s Brain</em> is the rare science book that changes a household's budget by changing what it counts. At $27.95 and 192 pages it costs less than a single postnatal appointment and considerably less than the pram it will argue you do not need first. It will not tell you what to buy. It will tell you, with a pioneer's precision, what has already been bought on the mother's side of the ledger &mdash; and why the first year after birth is the most under-funded period in the whole eighteen-year arithmetic.</p>
`;

build('a-mothers-brain-review.html',
  'A Mother\'s Brain Review',
  'Maternal Health',
  'A Mother\'s Brain: The Most Expensive Renovation Is Never Invoiced',
  'https://images.penguinrandomhouse.com/cover/9780262054782',
  '7', body3, 'indigo',
  'Read It Before the First Postnatal Month',
  'A neuroscientist on how pregnancy rebuilds the brain more profoundly than adolescence &mdash; and why support, not equipment, decides the outcome.',
  'https://www.amazon.com/s?k=A+Mother%27s+Brain+Susana+Carmona&tag=childcost2026-20');

console.log('posts written');
