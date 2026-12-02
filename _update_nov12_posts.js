const fs = require('fs');
const path = require('path');
const BASE = __dirname;
const DATE = 'November 12, 2026';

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
<p><strong>Screen Smart Children: A guide to helping kids thrive in a world that never switches off</strong> by Dr Mark A. Williams and Gavin McCormack is published on November 10, 2026 by Simon &amp; Schuster Australia. It runs 256 pages and lists at $19.00, with an ebook and an unabridged audio edition released the same day. Williams is a cognitive neuroscientist with more than twenty-five years of research behind him, over seventy published papers, three books and positions at institutions including MIT. He was awarded the Medal of the Order of Australia for his contribution to education, lives in Sydney, and describes himself, in the author note, as the Uber driver for his two teenagers. McCormack spent more than twenty-five years in classrooms, including a decade as a trained Montessori teacher, co-founded Upschool.co, has built schools, libraries and teacher-training centres in Nepal, and has been named by <em>The Educator</em> as one of Australia's most influential educators for five consecutive years.</p>
<p>Screen time is the only line in a child's budget that gets cheaper and more expensive in the same year. The hardware costs less than it did a decade ago; the hours cost more. And unlike a swimming lesson or a tutor, it is not a decision a family makes once a term. It is a decision made daily, usually while tired, and it is the one category where the household's own usage sets the benchmark for the child's.</p>
<h2 class="text-3xl font-black mb-6 italic">Neither the Ban Nor the Aisle</h2>
<p>The publisher's framing is deliberately unhelpful to both camps. This is a guide to raising &ldquo;capable, compassionate and tech-wise kids in a hyperconnected age&rdquo;, and it promises a roadmap &ldquo;without banning screens or battling over devices&rdquo;. That sentence is the book's commercial risk and its actual value. The abstinence shelf sells certainty in a slim hardback; the permissive shelf sells nothing at all. A book that refuses both positions has to do the harder work of describing what a workable arrangement actually looks like on a Tuesday.</p>
<p>The division of labour follows the authors' backgrounds. Williams supplies the neuroscience: how screen exposure shapes attention, what the evidence supports, and what it does not. McCormack supplies the classroom, where thirty children arrive with thirty different domestic arrangements and no teacher has the authority to fix any of them. The publisher's summary of the payoff is unusually concrete for the category &mdash; understand the impact of technology on development, learn to reduce the risks of overexposure, and gain tools that support mental health and wellbeing across the whole family. The last clause is the one that matters. The unit of intervention is the household, not the child, which is both the more honest framing and the more expensive one to accept.</p>
<h2 class="text-3xl font-black mb-6">What the Book Actually Asks You to Buy</h2>
<p>Almost nothing. The recommendations are behavioural and mostly architectural: where the device lives, when the house is offline, whose phone is face-down at dinner. The Sydney Morning Herald review quoted by the publisher calls it &ldquo;easy to read and full of useful counsel&rdquo; that &ldquo;takes the angst out of helping children get screen smart&rdquo;. Dr Justin Coulson's line &mdash; that the book &ldquo;doesn't just explain the problem &ndash; it hands you the solutions&rdquo; &mdash; is the blurb that matters, because this shelf is long on diagnosis and short on scripts. Angela Falkenberg, president of the Australian Primary Principals Association, frames it as &ldquo;a practical, research-informed guide to fostering healthy brain development, resilience and meaningful connection&rdquo;, which is the language schools use when they want parents to stop asking them to solve it.</p>
<p>That is also the book's limitation, stated plainly: it is not a programme, and it will not produce a number. A family looking for a threshold &mdash; two hours, ninety minutes, none before three &mdash; will not find one defended here, because the authors treat exposure and context as the variables rather than ownership. For a household that wants a rule, this is frustrating. For a household that has already tried the rule and abandoned it in the school holidays, it is the more useful book.</p>
<h2 class="text-3xl font-black mb-6">The Line Item Nobody Audits</h2>
<p>There is a household finance argument buried in the subject. A family will scrutinise a tutoring invoice and never audit the subscription stack: three streaming services, two game passes, an app that promises better sleep, another that promises better reading, a maths programme bought in September and forgotten by November. Each is small. The aggregate is a second childcare payment, billed monthly, invisible because it arrives in increments.</p>
<p><em>Screen Smart Children</em> does not price any of this, and it is not a budgeting book. But its central claim &mdash; that exposure, not ownership, is the variable &mdash; has a direct consequence for spending. The marginal device is rarely the problem; the marginal hour always is. A family that audits hours before it audits hardware will usually find that the most expensive screen in the house is the one belonging to the adult who is too tired to negotiate.</p>
<h3 class="text-2xl font-bold mb-4">Lessons for Families:</h3>
<ul class="list-disc pl-6 mb-8 space-y-4"><li><strong>Audit the Stack Before the Rules:</strong> Add up the subscriptions before writing the screen-time policy. Most families are paying for four things they cannot name and one they cannot cancel.</li><li><strong>Change the Room, Not the Rule:</strong> A device that charges in the kitchen is cheaper than an argument, and it holds up on the days the argument does not.</li><li><strong>Price Your Own Attention:</strong> The benchmark a child learns is the household's usage. The most expensive screen-time intervention is the one the parent will not follow.</li></ul>
<h2 class="text-3xl font-black mb-6 text-cyan-600">The ChildCost Verdict</h2>
<p><em>Screen Smart Children</em> arrives nine days before the holiday hardware season, which is the week the category's spending gets decided in kitchens and delivered in boxes. At $19.00 it costs less than one month of the subscriptions it will make a family question, and it is the rare title on this shelf that argues for fewer purchases rather than a better device. It will not tell you how many hours are acceptable. It will tell you, with a neuroscientist's precision and a teacher's patience, which hours are the ones worth paying to remove &mdash; and that is the only version of the question a household can actually budget for.</p>
`;

build('screen-smart-children-review.html',
  'Screen Smart Children Review',
  'Tech &amp; Screens',
  'Screen Smart Children: The Screen-Time Bill Nobody Audits',
  'https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781761639715/screen-smart-children-9781761639715_lg.jpg',
  '8', body1, 'cyan',
  'Read It Before the Holiday Hardware',
  'A neuroscientist and a Montessori educator argue for changing the household, not banning the device &mdash; and for auditing the hours before the hardware.',
  'https://www.amazon.com/s?k=Screen+Smart+Children+Mark+Williams+Gavin+McCormack&tag=childcost2026-20');

/* ---------------------------------------------------------------- 2 */
const body2 = `
<p><strong>Ordinary Days and Tender Places</strong> by Margaret Bendroth is published on November 3, 2026 by Beacon Press. It runs 184 pages and lists at $27.95 in hardcover. Bendroth is a historian and an adoptive parent, and the book is what its publisher calls a blend of personal memoir, history, and broader reflection on American culture &mdash; three registers that rarely share a page, and that here are forced to.</p>
<p>Adoption is the only route to parenthood with an itemised bill at the front. Home studies, agency fees, legal work, travel, translation: the costs arrive before the child does, and they arrive in a sequence of invoices that a family pays while being assessed. Every other child expense in this site's arithmetic is spread across eighteen years and can be deferred, renegotiated or refused. This one cannot. That structural difference is why a book about the meaning of adoption belongs in a conversation about its price.</p>
<h2 class="text-3xl font-black mb-6 italic">The Bill at the Front</h2>
<p>Bendroth is careful not to write a consumer guide, and the book will disappoint anyone hoping for a fee schedule. What it offers instead is the part that a fee schedule cannot answer: why the transaction feels unlike any other, and why the discomfort is not a flaw in the process but a signal about what the process is doing.</p>
<p>Her starting observation is that adoption touches &ldquo;some of our most vexing social questions, about race and sexuality, abortion rights, economic inequality, even foreign policy and global poverty&rdquo;, and then &ldquo;prods us in tender places, reminding us of our own questions about belonging and separation, identity and alienation, our worries about what is determined by fate and what is freely choose.&rdquo; That list is why the subject attracts bad writing from both directions: the account that treats adoption as charity, and the account that treats it as theft. Bendroth refuses both, which is harder than it sounds and considerably less marketable.</p>
<h2 class="text-3xl font-black mb-6">The Normal Family Is the Expensive Story</h2>
<p>The book's central move is historical. &ldquo;Raising children born to someone else is a time-honored human practice,&rdquo; she writes, and the modern American ideal of the two-parent, biologically related nuclear family is &ldquo;an oddity&rdquo; within the long history of humanity. Our ideas about kinship, and our beliefs about what constitutes a normal household, are &ldquo;surprisingly narrow and, in the end, not all that helpful.&rdquo;</p>
<p>For a household, the practical consequence of that argument is about the story rather than the money. A family that measures itself against a norm it cannot meet will keep buying things to close the gap &mdash; the family-tree project, the heritage test, the second opinion on attachment, the therapy that begins with the premise that something is missing. A family that understands its arrangement as one of many human arrangements spends differently: less on normalisation, more on the ordinary work of raising a person.</p>
<p>Bendroth does not let the reader off with that consolation. She takes seriously &ldquo;the criticisms and the personal pain many adoptees face&rdquo;, and the book's second half draws on biology and evolutionary anthropology &mdash; findings about kinship practices, genetics and inheritance, even motherhood itself &mdash; to show how much of what feels natural is actually recent and local. Rhonda M. Roorda, a Black transracial adoptee, describes feeling &ldquo;a deep connection to this work&rdquo;; Barbara Katz Rothman calls it a thoughtful history &ldquo;with its limitations, problems, and concerns&rdquo;. A book that earns praise from adoptees and from adoption's critics is doing something more useful than advocacy.</p>
<h2 class="text-3xl font-black mb-6">What the Historian Adds to the Ledger</h2>
<p>The financial argument is implicit but consistent. Adoption's costs are front-loaded, its risks are distributed unevenly, and its returns are the same as any other childhood's: unpredictable, slow, and not a repayment. A family that has priced the process but not the story will spend the next eighteen years paying for the difference. Bendroth's contribution is to make the story legible before the invoice arrives, which is the only order in which it can help.</p>
<h3 class="text-2xl font-bold mb-4">Lessons for Families:</h3>
<ul class="list-disc pl-6 mb-8 space-y-4"><li><strong>Budget the Wait, Not Just the Fee:</strong> Adoption's costs cluster before placement, which is exactly when a household's income is under the most strain. Plan for the sequence, not the total.</li><li><strong>Treat &ldquo;Normal&rdquo; as a Cost Centre:</strong> Every purchase aimed at making a family look ordinary is money not spent on the family it actually is.</li><li><strong>Ask Who the Book Is Answering:</strong> Adoption writing is split between adoptive parents and adoptees. A book that can be read by both is worth the hardcover price.</li></ul>
<h2 class="text-3xl font-black mb-6 text-teal-600">The ChildCost Verdict</h2>
<p><em>Ordinary Days and Tender Places</em> is short, unsentimental and unusually well positioned: a historian's argument about kinship that doubles as a mirror for the reader's own assumptions about what a family is supposed to cost. At 184 pages it is a single evening, and at $27.95 it is cheaper than most of the normalisation purchases it might talk a family out of. It will not tell you what adoption costs. It will tell you which parts of the cost are the process, and which parts are the story you brought with you &mdash; and the second category is the one a household can actually control.</p>
`;

build('ordinary-days-tender-places-review.html',
  'Ordinary Days and Tender Places Review',
  'Adoption &amp; Kinship',
  'Ordinary Days and Tender Places: What Adoption Costs Before the Child Arrives',
  'https://images3.penguinrandomhouse.com/cover/9780807025109',
  '7', body2, 'teal',
  'Read It Before the Home Study',
  'A historian and adoptive parent on the one path to parenthood with an itemised bill at the front &mdash; and on why the &ldquo;normal family&rdquo; story is the expensive part.',
  'https://www.amazon.com/s?k=Ordinary+Days+and+Tender+Places+Margaret+Bendroth&tag=childcost2026-20');

/* ---------------------------------------------------------------- 3 */
const body3 = `
<p><strong>The Birth Hour</strong> by Bryn Huntpalmer is published on October 27, 2026 by Blue Star Press. It runs 224 pages and lists at $19.99 in paperback, with a shorter ebook edition. Huntpalmer founded the podcast of the same name, which has spent a decade collecting first-person birth accounts, and the book carries a foreword by the board-certified OB-GYN Dr. Nicole Rankins. Its premise is simple and, in a category built on reassurance, slightly radical: the most useful preparation for birth is other people's births.</p>
<p>Birth is the first large medical event of parenthood and the first time a family discovers that the plan and the bill are two different documents. A birth plan describes a preference. A bill describes what happened. The distance between them is where the money goes, and it is almost always a distance nobody priced in advance.</p>
<h2 class="text-3xl font-black mb-6 italic">Forty Stories, No Ranking</h2>
<p>The book collects more than forty accounts covering hospital births, home births, birth center births, inductions, planned and unplanned C-sections, VBACs, water births, twins, NICU stays and international deliveries. The publisher is explicit that these are presented &ldquo;without ranking one experience above another&rdquo;, which is the editorial decision that makes the collection useful. A book that ranks outcomes is a book that sells one; a book that presents them side by side is a book that prepares a reader for the possibility that the outcome will not be chosen.</p>
<p>Each story closes with practical material &mdash; questions to ask an OB-GYN, a midwife or a doula, notes on common interventions, guidance for the emotional work of a plan that changed. The format is deliberately flexible, readable end to end or by experience, which matters for a reader who has four weeks left and one specific fear.</p>
<h2 class="text-3xl font-black mb-6">The Birth Plan Is a Budget</h2>
<p>Read as a financial document, the collection is a map of branches. An unplanned C-section is the expensive branch. A NICU stay is the catastrophic one. An induction that leads to either is the branch that begins with a routine appointment and ends with a different year. None of these outcomes can be budgeted precisely, and the book does not try. What it does is establish that the branches exist before the reader is standing in one at two in the morning, being asked to consent to something she has never heard described by anyone who lived it.</p>
<p>That has a cash consequence beyond the hospital bill. Families spend on birth preparation in proportion to their fear of the unknown, and the market is happy to supply that fear back as a product: the course, the doula package, the consultant, the tens machine, the second consultant. Information is the cheapest input in that list and the only one that does not expire at discharge.</p>
<h2 class="text-3xl font-black mb-6">What the Stories Are For</h2>
<p>The praise the publisher collects is notably practical rather than literary. Danae Mercer describes listening to the podcast &ldquo;obsessively&rdquo; through two pregnancies and credits it with creating space for women to describe &ldquo;the paths that felt right for them, without shame or judgment&rdquo;. Jen McLellan of Plus Size Birth welcomes stories that &ldquo;reflect the diversity of bodies and experiences&rdquo;. Shafia Monroe, a midwife, makes the clinical case: &ldquo;We need birth stories to normalize the variations in birth, so that all births are celebrated.&rdquo; <em>Publishers Weekly</em> called the result &ldquo;a supportive companion for expecting mothers&rdquo;, which is a modest verdict and an accurate one.</p>
<p>It is also, quietly, an argument about where expertise sits. A midwife's twenty years and a stranger's forty minutes are both evidence, of different kinds. The book's wager is that a reader who has heard forty ordinary births will make calmer decisions than one who has read a single protocol &mdash; and calmer decisions, in a delivery room, are usually cheaper ones.</p>
<h3 class="text-2xl font-bold mb-4">Lessons for Families:</h3>
<ul class="list-disc pl-6 mb-8 space-y-4"><li><strong>Prepare for the Branch You Did Not Choose:</strong> Read the C-section and NICU stories even if your plan excludes them. That is where the bill and the fear both live.</li><li><strong>Ask the Billing Question in the Appointment:</strong> Cost is easier to discuss at thirty-two weeks than at three centimetres. The book supplies the questions; the family supplies the nerve.</li><li><strong>Buy Information Before Equipment:</strong> Birth preparation is the only purchase in the category that cannot be obsolete by the time it arrives.</li></ul>
<h2 class="text-3xl font-black mb-6 text-violet-600">The ChildCost Verdict</h2>
<p><em>The Birth Hour</em> is not a finance book and does not pretend to be, but it is the rare birth title that treats an unplanned outcome as normal rather than as a failure to prepare. At $19.99 it costs roughly what a family spends on one optional item from the birth list, and it is the only one of those items that will still be useful if the plan changes at hour fourteen. Forty strangers describing what actually happened is not a guarantee of anything. It is, however, the cheapest way to stop being surprised by your own invoice.</p>
`;

build('birth-hour-review.html',
  'The Birth Hour Review',
  'Birth &amp; Money',
  'The Birth Hour: Forty Birth Stories and the Bill at the End of Them',
  'https://images4.penguinrandomhouse.com/cover/9781969889042',
  '7', body3, 'violet',
  'Read It Before the Birth Plan',
  'Bryn Huntpalmer&rsquo;s October 2026 collection of forty births &mdash; hospital, home, C-section, NICU &mdash; and what it costs to be surprised by the branch you did not plan.',
  'https://www.amazon.com/s?k=The+Birth+Hour+Bryn+Huntpalmer&tag=childcost2026-20');

console.log('posts written');
