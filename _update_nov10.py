import io, re, sys

BASE = r"C:\Users\Administrator\.accio\accounts\1713649526\agents\DID-F456DA-37F456DAU1777376-4260-0E9F2B\project\childcost.com"
DATE_LONG = "November 10, 2026"

def read(p):
    with io.open(p, "r", encoding="utf-8", newline="") as f:
        return f.read().replace("\r\n", "\n")

def write(p, s):
    with io.open(p, "w", encoding="utf-8", newline="") as f:
        f.write(s.replace("\n", "\r\n"))

# ---------------- news.html ----------------
p = BASE + r"\news.html"
s = read(p)

new_block = '''                <!-- Latest Update: November 10 -->
                <div class="bg-white border-2 border-slate-200 rounded-[40px] p-8 md:p-12 shadow-sm mb-12">
                    <div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 10, 2026</div>
                    <h1 class="text-4xl md:text-5xl font-black mb-6 leading-tight">OECD: Korea's Birth Rate Held at 0.8 While Families Spend Three Times the OECD Average on Education</h1>
                    <p class="text-lg text-slate-600 mb-8 leading-relaxed font-medium">Korea has the lowest fertility rate recorded anywhere in the world. A review published on November 4 finds the most-cited reason couples give is money &mdash; and that private education spending above five per cent of household consumption is one of the costs persuading families to stop at one child.</p>
                    <div class="prose prose-slate prose-lg max-w-none">
                        <p class="mb-6">The OECD review <em>Exploring Korea's Fertility, Work, and Family Policy Trends</em>, published on November 4, 2026, traces a fall from a total fertility rate of six children per woman in 1960 to 0.72 in 2023, with a partial recovery to 0.8 in 2025 that the report says does not imply a sustained reversal. Parenthood remains tightly bound to marriage, marriages are happening later, and the average age at first birth reached 33.7 years in 2024 against an OECD average of 31.1. Korean families are also unusually small by choice or by constraint: 57 per cent of births in 2022 were firstborns, the highest share in the OECD. Asked why their intended family size went unmet, Koreans most often cite financial limitations, and the report connects that answer to a labour market where only 12 per cent of employees hold high-wage regular contracts in large firms while about a third work non-regular jobs in smaller firms, earning roughly 40 per cent of what the high-wage group makes. Four out of five Koreans in their twenties still live in the parental home, which delays family formation further, and the maternal employment rate sits at 64 per cent against an OECD average of 71. Education is where the arithmetic becomes explicit: spending on education as a share of final household consumption exceeded 5 per cent in 2024, more than three times the OECD average, and the report states plainly that these outlays have pushed fertility down because many parents feel they cannot afford a second child. Public support has grown substantially &mdash; family benefits rose from 0.1 per cent of GDP in 1998 to 1.8 per cent in 2023, against an OECD average of 2.3 per cent &mdash; and roughly two-thirds of children aged 0 to 2 now participate in early childhood education and care. Paid leave is generous on paper, with about 91 weeks available to mothers and about 82 weeks earmarked for fathers, though coverage of earnings-related benefits still lags for non-regular and self-employed workers. The report's recommendation is a &ldquo;societal covenant&rdquo; among policymakers, employers, parents and students, including agreed guidelines on teaching hours and fees.</p>
                        <p class="mb-10 font-bold text-red-600 uppercase tracking-tight italic">"The most commonly cited reason for not achieving intended fertility in Korea lies in 'financial limitations.'" &mdash; OECD, Exploring Korea's Fertility, Work, and Family Policy Trends</p>
                    </div>
                    <div class="bg-indigo-50 border-l-8 border-indigo-600 p-8 rounded-r-3xl">
                        <div class="flex flex-col md:flex-row items-center gap-8">
                            <img src="https://sc02.alicdn.com/kf/A30486f822ca547568ef20b3bd2a05108o.png" class="w-32 h-44 object-contain rounded-lg shadow-lg">
                            <div><h3 class="text-xl font-black text-indigo-900 mb-2">Essential Reading for November 10:</h3><p class="text-sm text-indigo-800 mb-4 italic">Actually, You're Fine</p><p class="text-xs text-indigo-700 mb-6">If cost is what stops families at one child, the cheapest thing a parent can learn is which expenses are answering a real problem and which are buying a label.</p><a href="blog/actually-youre-fine-review.html" class="inline-block bg-indigo-600 text-white font-black px-6 py-3 rounded-xl hover:bg-indigo-700 transition text-xs">Read Review &rarr;</a></div>
                        </div>
                    </div>
                </div>
                <!-- Latest Update: November 7 -->
'''

marker = "                <!-- Latest Update: November 7 -->\n"
assert s.count(marker) == 1, "nov7 marker count %d" % s.count(marker)
s = s.replace(marker, new_block, 1)

old_badge = '<div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; November 7, 2026</div>'
new_badge = '<div class="bg-slate-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Previous Update &bull; November 7, 2026</div>'
assert s.count(old_badge) == 1, "nov7 badge count %d" % s.count(old_badge)
s = s.replace(old_badge, new_badge, 1)

old_h1 = 'mb-6 leading-tight">The 74: Voters Approve'
new_h1 = 'mb-6 leading-tight text-slate-700">The 74: Voters Approve'
assert s.count(old_h1) == 1, "nov7 h1 count %d" % s.count(old_h1)
s = s.replace(old_h1, new_h1, 1)
write(p, s)

# ---------------- resources.html ----------------
p = BASE + r"\resources.html"
s = read(p)

old_date = "Today's Trending Picks <span class=\"text-amber-500 text-sm ml-2\">November 7, 2026</span>"
new_date = "Today's Trending Picks <span class=\"text-amber-500 text-sm ml-2\">November 10, 2026</span>"
assert s.count(old_date) == 1
s = s.replace(old_date, new_date, 1)

cards = [
    dict(key="Connecting",
         img="https://sc02.alicdn.com/kf/A30486f822ca547568ef20b3bd2a05108o.png",
         alt="Actually, You're Fine",
         title="Actually, You&#39;re Fine",
         blurb="Dr. Katie S. Davis&rsquo;s October 13 guide to telling an ordinary struggle from a disorder.",
         review="blog/actually-youre-fine-review.html",
         amazon="https://www.amazon.com/s?k=Actually+You%27re+Fine+Katie+Davis&tag=childcost2026-20",
         buy="rose"),
    dict(key="The Dysregulated Kid",
         img="https://sc02.alicdn.com/kf/Ad3d2cd38581d4d88afe44259ec6a7704I.png",
         alt="You Are the Parent",
         title="You Are the Parent",
         blurb="Siggie Cohen&rsquo;s September framework for ending the over-parenting power struggle.",
         review="blog/you-are-the-parent-review.html",
         amazon="https://www.amazon.com/s?k=You+Are+the+Parent+Siggie+Cohen&tag=childcost2026-20",
         buy="sky"),
    dict(key="The Hand It Back Method",
         img="https://sc02.alicdn.com/kf/A273428583cb54fcda021065a5947190eB.png",
         alt="Raising Conscious Daughters",
         title="Raising Conscious Daughters",
         blurb="Dr. Shefali&rsquo;s September guide to girls who excel in public and unravel in private.",
         review="blog/raising-conscious-daughters-review.html",
         amazon="https://www.amazon.com/s?k=Raising+Conscious+Daughters+Shefali+Tsabary&tag=childcost2026-20",
         buy="violet"),
]

lines = s.split("\n")
for c in cards:
    idx = None
    for i, ln in enumerate(lines):
        if ('alt="%s"' % c["key"]) in ln and "w-full h-48 object-contain" in ln:
            idx = i
            break
    assert idx is not None, "card line not found: " + c["key"]
    assert "Read Review" in lines[idx + 1], "buttons line missing for " + c["key"]
    lines[idx] = ('<img src="%s" alt="%s" class="w-full h-48 object-contain mb-6 rounded-xl">'
                  '<h3 class="font-bold text-lg mb-2 leading-tight">%s</h3>'
                  '<p class="text-slate-500 text-sm mb-6 leading-relaxed">%s</p>'
                  % (c["img"], c["alt"], c["title"], c["blurb"]))
    lines[idx + 1] = ('                    <div class="flex space-x-2">'
                      '<a href="%s" class="block w-1/2 text-center bg-slate-800 text-white text-xs font-bold py-3 rounded-xl hover:bg-slate-900 transition tracking-tighter">Read Review</a>'
                      '<a href="%s" target="_blank" class="block w-1/2 text-center bg-%s-600 text-white text-xs font-bold py-3 rounded-xl hover:bg-%s-700 transition tracking-tighter">Buy on Amazon</a></div>'
                      % (c["review"], c["amazon"], c["buy"], c["buy"]))
s = "\n".join(lines)
write(p, s)

# ---------------- blog.html ----------------
p = BASE + r"\blog.html"
s = read(p)

new_cards = '''            <!-- Article: Actually, You're Fine -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-rose-500/20 overflow-hidden hover:shadow-md transition"><img src="https://sc02.alicdn.com/kf/A30486f822ca547568ef20b3bd2a05108o.png" class="w-full h-64 object-cover"><div class="p-8"><span class="text-rose-600 font-bold text-xs uppercase tracking-widest">Family & Diagnosis</span><h2 class="text-xl font-bold mt-4 mb-4">Actually, You're Fine: The Label Is Not the Answer</h2><p class="text-slate-500 text-sm mb-6">Dr. Katie S. Davis's October 13 argument against paying for a diagnosis your child may not need.</p><a href="blog/actually-youre-fine-review.html" class="inline-block font-bold text-rose-600 hover:text-rose-700">Read Article &rarr;</a></div></div>
            <!-- Article: You Are the Parent -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-amber-500/20 overflow-hidden hover:shadow-md transition"><img src="https://sc02.alicdn.com/kf/Ad3d2cd38581d4d88afe44259ec6a7704I.png" class="w-full h-64 object-cover"><div class="p-8"><span class="text-amber-600 font-bold text-xs uppercase tracking-widest">Family & Discipline</span><h2 class="text-xl font-bold mt-4 mb-4">You Are the Parent: The Power Struggle You Keep Losing</h2><p class="text-slate-500 text-sm mb-6">Siggie Cohen's September scripts for the over-explaining, over-negotiating household.</p><a href="blog/you-are-the-parent-review.html" class="inline-block font-bold text-amber-600 hover:text-amber-700">Read Article &rarr;</a></div></div>
            <!-- Article: Raising Conscious Daughters -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-violet-500/20 overflow-hidden hover:shadow-md transition"><img src="https://sc02.alicdn.com/kf/A273428583cb54fcda021065a5947190eB.png" class="w-full h-64 object-cover"><div class="p-8"><span class="text-violet-600 font-bold text-xs uppercase tracking-widest">Family & Girls</span><h2 class="text-xl font-bold mt-4 mb-4">Raising Conscious Daughters: The Cost of a Perfect Girl</h2><p class="text-slate-500 text-sm mb-6">Dr. Shefali's September account of girls who excel on paper and unravel in private.</p><a href="blog/raising-conscious-daughters-review.html" class="inline-block font-bold text-violet-600 hover:text-violet-700">Read Article &rarr;</a></div></div>
'''

gm = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">\n'
assert s.count(gm) == 1, "blog grid marker %d" % s.count(gm)
s = s.replace(gm, gm + new_cards, 1)
write(p, s)

# ---------------- index.html ----------------
p = BASE + r"\index.html"
s = read(p)
assert s.count(">Nov 7<") == 1, "Nov 7 badge count %d" % s.count(">Nov 7<")
s = s.replace(">Nov 7<", ">Nov 10<", 1)
assert s.count("Updated for November 7, 2026") == 1
s = s.replace("Updated for November 7, 2026", "Updated for November 10, 2026", 1)
write(p, s)

print("OK")
