const fs = require('fs');
const path = require('path');
const BASE = __dirname;
const DATE = 'November 30, 2026';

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
<p><strong>Lost in Place: How to Support, Motivate, and Launch an Adult Child</strong> by Kim Muench is published on November 24, 2026 by Jossey-Bass. It runs 256 pages and lists at $30.00 in hardcover, with the ebook at $18.00. Muench is a certified parent coach who works with parents of emerging adults aged 18 to 30, and her practice combines professional coaching training with the harder credential: she has parented through addiction and mental health crises in her own family.</p>
<p>Every other line item on this site carries an end date. Formula stops, preschool ends, tuition graduates, the cello rental goes back. The adult child who has not launched is the one expense with no expiry printed on it, and it arrives after a household believes the expensive part is over. The publisher's framing figure is blunt: one in three adults in the United States aged 18 to 34 still lives at home. Whatever a family budgeted for the eighteenth year has been quietly extended, in many cases for a decade or more past it.</p>
<h2 class="text-3xl font-black mb-6 italic">Three Variables a Parent Actually Controls</h2>
<p>The book's usefulness comes from its narrowness. Muench builds the framework around three things she argues are within a parent's reach: how you show up, what you provide, and how you respond. That list deliberately excludes the job market, the housing market, the mental health system and the young adult's own motivation &mdash; which is where most parental energy goes, and where almost none of it works.</p>
<p>The chapter most likely to be dog-eared first is the one on money. The publisher promises tools for &ldquo;setting healthy financial boundaries when adult children rely on parental support for housing, groceries, and utilities,&rdquo; a sentence that describes a recurring expense as much as a relationship. The distinction the book draws is between support that is bounded and support that is ambient: rent that is agreed, dated and reviewed, versus a household where an adult's groceries simply join the family's and nobody ever says a number out loud. The table of contents shows how far the structure is pushed: a chapter on when helping hurts and its hidden cost, another on the family living agreement that turns insight into structure, and specifically named chapters on substance use, and on gaming and gambling as &ldquo;the illusion of control.&rdquo;</p>
<h2 class="text-3xl font-black mb-6">Why &ldquo;Shame-Free&rdquo; Is a Cost Argument</h2>
<p>The book is marketed as secular and shame-free, and both adjectives do financial work. Shame is expensive. A parent who feels judged for the arrangement stops negotiating it, and an arrangement that is never negotiated has no ceiling. The tough-love shelf sells the opposite product: an ultimatum, a date, a door. That has obvious appeal for a household that has already absorbed five figures of unplanned support, but an ultimatum is a single transaction with an unknown failure cost. It is not a policy.</p>
<p>Muench's alternative is closer to what a family actually needs from a budget: a stated contribution, a review date, and a definition of progress both parties can see. The epilogue &mdash; set eighteen months later, and honest in its title about what happened when the plan did not work &mdash; is the part that distinguishes this from the genre's usual before-and-after. A framework that survives its own follow-up is worth more than one that promises a launch date.</p>
<h2 class="text-3xl font-black mb-6">The Line Item Nobody Names</h2>
<p>There is a second cost in the book's subject that never appears in a bank statement. A parent managing an adult child's housing, medication, applications and mood is performing unpaid case management, and that labour displaces paid work, sleep, or both. The first variable &mdash; how you show up &mdash; is therefore not a wellness instruction. It is a capacity constraint. No household can sustain an open-ended subsidy on a closed supply of energy, which is why the chapter on not sinking with them belongs in a book about money at all.</p>
<p>That is the practical reason to buy the book rather than simply have the conversation. Most families in this position have had the conversation, several times, at the wrong hour, without a structure, and it ended as an argument rather than a plan. Two hundred and fifty-six pages is a cheap way to arrive at the second attempt with a framework instead of a grievance.</p>
<h3 class="text-2xl font-bold mb-4">Lessons for Families:</h3>
<ul class="list-disc pl-6 mb-8 space-y-4"><li><strong>Put a Number and a Date on the Support:</strong> An unbounded subsidy is not generosity, it is an unmonitored expense. A stated monthly contribution with a review date converts it into a decision a household can revisit.</li><li><strong>Separate the Money From the Love:</strong> All three variables concern parental behaviour, not the child's. Budget for what you will do; stop budgeting for what you can make them do.</li><li><strong>Count the Unpaid Case Management:</strong> Hours spent chasing appointments, applications and crises are hours not spent earning or resting. Price them, or they will be spent anyway.</li></ul>
<h2 class="text-3xl font-black mb-6 text-amber-600">The ChildCost Verdict</h2>
<p><em>Lost in Place</em> arrives in the week when next year's family budgets are being written, which is exactly when an adult child's line item gets either formalised or ignored for another twelve months. At $30.00 it costs roughly what one unbudgeted month of household support costs, and it is the only item in that comparison that gets cheaper the earlier it is bought. It will not launch anyone. It will show a parent which of the three things they control is currently out of control, and for most families in this position that is worth more than the hardcover.</p>
`;

build('lost-in-place-review.html',
  'Lost in Place Review',
  'Adult Children &amp; Money',
  'Lost in Place: The Childcare Bill With No End Date',
  'https://catalogimages.wiley.com/images/db/jimages/9781394422401.jpg',
  '8', body1, 'amber',
  'Read It Before You Renew the Subsidy',
  'A parent coach on the expense that arrives after a family thought it had finished paying &mdash; and on why an unbounded subsidy is not generosity.',
  'https://www.amazon.com/s?k=Lost+in+Place+Kim+Muench&tag=childcost2026-20');

/* ---------------------------------------------------------------- 2 */
const body2 = `
<p><strong>Fault Line Boy: A Mother&rsquo;s Reckoning with Epilepsy</strong> by Jen Murphy Parker is published on November 17, 2026 by She Writes Press. Parker holds a master&rsquo;s degree from Northwestern University&rsquo;s Medill School of Journalism, writes a monthly Substack, and has published essays in <em>Hobart</em>, <em>Heimat Review</em> and <em>Cleaver Magazine</em>. She is the mother of four and lives in Hillsborough, California, with her husband and youngest son.</p>
<p>The book opens on a sentence no household can budget for. When her youngest son, Lew, begins having relentless seizures, the ordinary chaos of raising four children disappears overnight. What follows is, in the publisher&rsquo;s phrase, a crash course in pediatric neurology: ambulance rides, ICU nights, medication trials, and what Parker calls the slow, brutal math of risk. That last phrase is the most accurate description of a medical budget anyone has put on a cover this year.</p>
<h2 class="text-3xl font-black mb-6 italic">The Invoice Arrives in Instalments</h2>
<p>A rare diagnosis does not present a bill. It presents a sequence: the first ambulance, the first hospital, the first specialist who turns out not to be the right specialist, the second opinion, the medication that works for eleven weeks, the medication that does not, the school meeting, the therapy that is not covered, the modification to the house that nobody mentioned. Each item is small enough to absorb. The sequence is not. Families in this position rarely describe a catastrophe; they describe a decade.</p>
<p>Parker&rsquo;s structure reflects that shape. The narrative moves through intensive care and then out of it again, into the long middle where the medical system becomes a recurring appointment rather than an emergency, and where the other four-fifths of ordinary family life still require dinner. The publisher promises humour alongside the lyricism, which is not decoration: a household under this kind of load either develops a comic register or stops functioning.</p>
<h2 class="text-3xl font-black mb-6">The Two Million Dollars Nobody Budgeted</h2>
<p>The detail that belongs on this site is in the author biography rather than the narrative. In partnership with Dr. Joseph Sullivan, Lew&rsquo;s neurologist, Parker raised more than $2 million to establish a pediatric centre for comprehensive epilepsy care at UCSF Benioff Children&rsquo;s Hospital.</p>
<p>Read that as an economic fact and it is startling. The expertise her son needed did not exist as a purchasable service at the moment he needed it, so his family&rsquo;s response was to fund the capital cost of building it. Most households in that position cannot do this, and the ones who can are rarely inclined to. The $2 million is not a medical bill. It is the price of the infrastructure that converts a rare diagnosis from a private emergency into a treatable condition &mdash; raised privately, by a parent, because the system had not priced it.</p>
<p>That is the argument for reading a memoir on a site about costs. The published price of a treatment is the visible part. The invisible part is the centre that had to be built first, the neurologist who had to be recruited, and the years of unpaid advocacy that preceded both.</p>
<h2 class="text-3xl font-black mb-6">What the Book Refuses to Do</h2>
<p>It refuses to resolve. The publisher&rsquo;s language is about endurance and recalibration, about living alongside uncertainty and finding &ldquo;a quiet thread of resilience&rdquo; rather than a cure. A reader hoping for the ending where the seizures stop will find this an unsatisfying book. A family currently inside the first year of a diagnosis will find it the more useful one, because the information that helps is about how a household reorganises its money, its marriage and its attention around a condition that will not be finished.</p>
<p>It is also, quietly, a book about a marriage under financial and emotional load, and about the strange intimacy that grows inside long-term caregiving &mdash; two subjects parenting books usually approach with a worksheet. Parker approaches them with a reporter&rsquo;s scene-building and a mother&rsquo;s recall, which is the combination the material requires.</p>
<h3 class="text-2xl font-bold mb-4">Lessons for Families:</h3>
<ul class="list-disc pl-6 mb-8 space-y-4"><li><strong>Budget the Sequence, Not the Event:</strong> A diagnosis produces a decade of instalments. A family that plans for the first hospital stay and not the fifth year will be surprised by the wrong thing.</li><li><strong>Ask Who Else Needs This:</strong> The centre Parker helped fund now serves families she will never meet. Philanthropy is not a financing plan, but it is often the reason the service exists at all.</li><li><strong>Protect the Household&rsquo;s Other Four-Fifths:</strong> Siblings, marriage and income do not pause during a medical crisis. The families that hold are the ones that kept paying attention to all of it.</li></ul>
<h2 class="text-3xl font-black mb-6 text-rose-600">The ChildCost Verdict</h2>
<p><em>Fault Line Boy</em> is the rare illness memoir that is honest about the arithmetic: the medication trials, the ICU nights, the two million dollars of infrastructure that had to exist before the care could. It costs less than a single uncovered specialist visit and takes a weekend. It will not tell a family how to pay for a rare diagnosis. It will tell them, precisely and without sentimentality, what the next ten years will ask them to fund &mdash; and that is the only version of the news a household can plan against.</p>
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
<p><strong>A Mother&rsquo;s Brain: The New Science of the Neuro-Maternal Revolution</strong> by Susana Carmona, translated by Lily Meyer, is published by the MIT Press. It runs 192 pages with eight black-and-white illustrations and lists at $27.95 in hardcover. Carmona founded the Neuromaternal lab in Madrid, has led international research projects, and has published in <em>Science Advances</em> and <em>Nature Neuroscience</em>.</p>
<p>The book&rsquo;s premise is a number: 85 per cent of women experience pregnancy at some point in their lives. It is the most common major biological event in the species, and until recently it had almost no rigorous study behind it. That gap is not a mystery. It is a funding decision, and households pay for it indirectly every time a new mother is told that what she is experiencing is hormonal, temporary and unremarkable.</p>
<h2 class="text-3xl font-black mb-6 italic">The Renovation Nobody Quotes</h2>
<p>Carmona&rsquo;s central comparison is that pregnancy transforms the brain more profoundly than adolescence does. Adolescence, by contrast, has an entire industry of books, clinics and school programmes attached to it. Matrescence has a small shelf and, until very recently, a thin evidence base.</p>
<p>The mechanism she describes is not metaphor. Pregnancy triggers rapid, hormone-guided changes in the brain that appear to support maternal wellbeing and the mother&ndash;infant bond. Her account runs from the reshaping of the immune system and hormonal dynamics to the geography of the cortex and its plasticity. Then comes the detail that stops a reader: some cells carrying the baby&rsquo;s genetic code cross into the mother and reside in her brain for the rest of her life. The publisher calls this a paradigm shift, and for once the phrase is proportionate.</p>
<h2 class="text-3xl font-black mb-6">What the Cost Conversation Gets Wrong</h2>
<p>Households price a baby by buying things: the cot, the pram, the car seat, the monitor. Those are the visible expenditures, and they are the ones a registry can hold. The invisible expenditure is the mother&rsquo;s recovery, which has no line item, no invoice and no standard of completion. A brain reorganised over nine months does not return to its previous configuration on the discharge date, and a household budgeting six weeks of leave is budgeting for a fraction of the event.</p>
<p>Carmona is careful about which direction the evidence points. Summarising her argument, <em>USA Today</em> noted both sides: the changes are a superpower, and neuroplasticity can also create vulnerabilities when birth is difficult, social support is thin, or financial and emotional stress is high. That sentence is the most financially loaded claim in the book. The same biology that produces adaptability produces exposure, and the variable deciding which one a mother gets is largely the support she is given &mdash; which is to say, the money a household and a state are willing to spend.</p>
<p>The reception has been unusually cross-disciplinary for a neuroscience title. <em>Nature</em> described it as directing attention back to the people often overlooked once the baby arrives, and asking what about the mother. <em>Science News</em> called it a love letter to mothers who have been invisible to the scientific gaze. <em>Publishers Weekly</em> called it a clarifying overview of the science of the maternal brain. The endorsements run from Lisa Mosconi and Joseph LeDoux to Sarah Blaffer Hrdy and Lucy Jones, whose <em>Matrescence</em> put the word into general circulation.</p>
<h2 class="text-3xl font-black mb-6">The 192-Page Argument for Spending Earlier</h2>
<p>The practical consequence for a family is about sequencing. Money spent on a mother&rsquo;s sleep, support and postnatal care in the first year is not a luxury layered on top of the necessary purchases; it is the input that determines whether the neurological changes of matrescence resolve into resilience or into vulnerability. Carmona has not written a spending guide, and the MIT Press has not published a budgeting manual. But a household that understands the size of what is happening will reorder its list, and the reordering is the saving.</p>
<h3 class="text-2xl font-bold mb-4">Lessons for Families:</h3>
<ul class="list-disc pl-6 mb-8 space-y-4"><li><strong>Price the Recovery, Not Just the Equipment:</strong> The registry covers the cot. Nothing covers the nine months of neural reorganisation that follows birth, and that is the larger expenditure.</li><li><strong>Treat Support as an Input, Not a Gift:</strong> The evidence points to social and financial support as the variable that decides whether plasticity becomes resilience or vulnerability.</li><li><strong>Read the Science Before the Marketing:</strong> A category under-studied for decades is a category full of confident claims. 192 pages of evidence is the cheapest available correction.</li></ul>
<h2 class="text-3xl font-black mb-6 text-indigo-600">The ChildCost Verdict</h2>
<p><em>A Mother&rsquo;s Brain</em> is the rare science book that changes a household budget by changing what the household counts. At $27.95 and 192 pages it costs less than a single postnatal appointment and considerably less than the pram it will argue you do not need first. It will not tell you what to buy. It will tell you, with a pioneer&rsquo;s precision, what has already been bought on the mother&rsquo;s side of the ledger &mdash; and why the first year after birth is the most under-funded period in the whole eighteen-year arithmetic.</p>
`;

build('a-mothers-brain-review.html',
  'A Mother\'s Brain Review',
  'Maternal Health',
  'A Mother\'s Brain: The Most Expensive Renovation Is Never Invoiced',
  'https://mit-press-new-us.imgix.net/covers/9780262054782.jpg?auto=format&w=600',
  '7', body3, 'indigo',
  'Read It Before You Budget the First Year',
  'A neuroscientist on how pregnancy rebuilds the brain more profoundly than adolescence &mdash; and why support decides whether that becomes resilience or risk.',
  'https://www.amazon.com/s?k=A+Mother%27s+Brain+Susana+Carmona&tag=childcost2026-20');

console.log('3 posts written');
