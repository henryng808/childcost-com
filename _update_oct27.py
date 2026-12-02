import io, re, sys

BASE = r"C:\Users\Administrator\.accio\accounts\1713649526\agents\DID-F456DA-37F456DAU1777376-4260-0E9F2B\project\childcost.com"

def read(p):
    with io.open(p, "r", encoding="utf-8", newline="") as f:
        return f.read()

def write(p, s):
    with io.open(p, "w", encoding="utf-8", newline="") as f:
        f.write(s)

# ---------------- news.html ----------------
p = BASE + r"\news.html"
s = read(p)

new_block = '''                <!-- Latest Update: October 27 -->
                <div class="bg-white border-2 border-slate-200 rounded-[40px] p-8 md:p-12 shadow-sm mb-12">
                    <div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; October 27, 2026</div>
                    <h1 class="text-4xl md:text-5xl font-black mb-6 leading-tight">UN Women and World Bank: Mothers Get Nearly Eight Times More Paid Leave Than Fathers</h1>
                    <p class="text-lg text-slate-600 mb-8 leading-relaxed font-medium">Across 190 economies, mothers average 196 days of paid leave and fathers 25 &mdash; and in 66 economies fathers are guaranteed none at all. UN agencies say the gap is why women still carry the care economy, and why the fix has to start with leave.</p>
                    <div class="prose prose-slate prose-lg max-w-none">
                        <p class="mb-6">Published on October 22, 2026, the policy brief <em>From Parenthood Leave to Childcare Services</em> from UN Women and the World Bank Group puts a number on a gap that has mostly been described qualitatively. Mothers around the world receive an average of 196 days of paid leave; fathers receive 25. In 66 of the 190 economies surveyed, fathers are guaranteed no paid leave at all, and in half of the remaining economies they get less than two weeks. Mothers are not universally protected either: in 61 economies they receive less than the International Labour Organization standard of 14 weeks, and in six they are guaranteed no paid leave whatsoever. The brief argues the consequences outlast infancy. Where fathers take leave, they share more childcare and housework over the longer term &mdash; a meaningful shift given that women spend on average 2.5 times more hours per day on unpaid care work than men. Paternity leave is associated with higher earnings and employment for mothers, and with a smaller motherhood penalty for their female colleagues. Children show the difference too: one analysis cited in the brief links more responsible fathering to better cognitive functioning, language, emotion regulation and behaviour. The demand side is shifting as well &mdash; recent research finds more than 64 per cent of men would support higher taxes to expand public care services. Caregiving also rarely stops with children: roughly one in four parents is simultaneously caring for an older person, often with little or no support. The brief lands days before the International Day of Care and Support on October 29, when UN agencies are calling for care systems that recognise men and boys as caregivers rather than treating care as a maternal default.</p>
                        <p class="mb-10 font-bold text-red-600 uppercase tracking-tight italic">"Care sustains our families, societies and economies, yet women continue to shoulder a disproportionate share of it." &mdash; Nyaradzayi Gumbonzvanda, Deputy Executive Director, UN Women</p>
                    </div>
                    <div class="bg-indigo-50 border-l-8 border-indigo-600 p-8 rounded-r-3xl">
                        <div class="flex flex-col md:flex-row items-center gap-8">
                            <img src="https://sc02.alicdn.com/kf/Ad4db3f70c1e1420380947e62224d910dX.png" class="w-32 h-44 object-contain rounded-lg shadow-lg">
                            <div><h3 class="text-xl font-black text-indigo-900 mb-2">Essential Reading for October 27:</h3><p class="text-sm text-indigo-800 mb-4 italic">Notice and Do</p><p class="text-xs text-indigo-700 mb-6">If policy leaves the noticing to mothers, Sam Kelly's October 20 book asks what it would take to hand that work back to the whole household.</p><a href="blog/notice-and-do-review.html" class="inline-block bg-indigo-600 text-white font-black px-6 py-3 rounded-xl hover:bg-indigo-700 transition text-xs">Read Review &rarr;</a></div>
                        </div>
                    </div>
                </div>
                <!-- Latest Update: October 26 -->
'''

marker = "                <!-- Latest Update: October 26 -->\n"
assert s.count(marker) == 1, "news marker count %d" % s.count(marker)
s = s.replace(marker, new_block)

old_badge = '<div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update &bull; October 26, 2026</div>'
if old_badge not in s:
    old_badge = '<div class="bg-red-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Latest Update \u2022 October 26, 2026</div>'
new_badge = '<div class="bg-slate-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest inline-block mb-6">Previous Update \u2022 October 26, 2026</div>'
assert old_badge in s, "oct26 badge not found"
s = s.replace(old_badge, new_badge, 1)

old_h1 = 'mb-6 leading-tight">Hechinger Report:'
new_h1 = 'mb-6 leading-tight text-slate-700">Hechinger Report:'
assert old_h1 in s, "oct26 h1 not found"
s = s.replace(old_h1, new_h1, 1)
write(p, s)

# ---------------- resources.html ----------------
p = BASE + r"\resources.html"
s = read(p)

old_date = "Today's Trending Picks <span class=\"text-amber-500 text-sm ml-2\">October 26, 2026</span>"
new_date = "Today's Trending Picks <span class=\"text-amber-500 text-sm ml-2\">October 27, 2026</span>"
assert old_date in s
s = s.replace(old_date, new_date, 1)

cards = {
"Vibe": ('<img src="https://sc02.alicdn.com/kf/A33d6024e23204ca6a8464265b2f708fep.png" alt="Notice and Do" class="w-full h-48 object-contain mb-6 rounded-xl"><h3 class="font-bold text-lg mb-2 leading-tight">Notice and Do</h3><p class="text-slate-500 text-sm mb-6 leading-relaxed">Sam Kelly&rsquo;s October 20 method for ending the mental load and raising capable kids.</p>\n'
         '                    <div class="flex space-x-2"><a href="blog/notice-and-do-review.html" class="block w-1/2 text-center bg-slate-800 text-white text-xs font-bold py-3 rounded-xl hover:bg-slate-900 transition tracking-tighter">Read Review</a><a href="https://www.amazon.com/s?k=Notice+and+Do+Sam+Kelly&tag=childcost2026-20" target="_blank" class="block w-1/2 text-center bg-indigo-600 text-white text-xs font-bold py-3 rounded-xl hover:bg-indigo-700 transition tracking-tighter">Buy on Amazon</a></div>'),
"American Girl": ('<img src="https://sc02.alicdn.com/kf/Ad4db3f70c1e1420380947e62224d910dX.png" alt="A Mother&rsquo;s Brain" class="w-full h-48 object-contain mb-6 rounded-xl"><h3 class="font-bold text-lg mb-2 leading-tight">A Mother&rsquo;s Brain</h3><p class="text-slate-500 text-sm mb-6 leading-relaxed">Susana Carmona&rsquo;s October 6 MIT Press science of the neuro-maternal revolution.</p>\n'
         '                    <div class="flex space-x-2"><a href="blog/a-mothers-brain-review.html" class="block w-1/2 text-center bg-slate-800 text-white text-xs font-bold py-3 rounded-xl hover:bg-slate-900 transition tracking-tighter">Read Review</a><a href="https://www.amazon.com/s?k=A+Mother%27s+Brain+Susana+Carmona&tag=childcost2026-20" target="_blank" class="block w-1/2 text-center bg-emerald-600 text-white text-xs font-bold py-3 rounded-xl hover:bg-emerald-700 transition tracking-tighter">Buy on Amazon</a></div>'),
"The Spirits": ('<img src="https://sc02.alicdn.com/kf/A204abac3d0364c328f52d4bcd93f24657.png" alt="Restoring Childhood" class="w-full h-48 object-contain mb-6 rounded-xl"><h3 class="font-bold text-lg mb-2 leading-tight">Restoring Childhood</h3><p class="text-slate-500 text-sm mb-6 leading-relaxed">Peter Gray&rsquo;s case for independence, free play, and a childhood that costs less.</p>\n'
         '                    <div class="flex space-x-2"><a href="blog/restoring-childhood-review.html" class="block w-1/2 text-center bg-slate-800 text-white text-xs font-bold py-3 rounded-xl hover:bg-slate-900 transition tracking-tighter">Read Review</a><a href="https://www.amazon.com/s?k=Restoring+Childhood+Peter+Gray&tag=childcost2026-20" target="_blank" class="block w-1/2 text-center bg-rose-600 text-white text-xs font-bold py-3 rounded-xl hover:bg-rose-700 transition tracking-tighter">Buy on Amazon</a></div>'),
}

lines = s.split("\n")
for i, ln in enumerate(lines):
    for key, repl in cards.items():
        if ('alt="%s"' % key) in ln and "Read Review" in ln:
            lines[i] = repl.replace("\n", "")
            cards[key] = None
s = "\n".join(lines)
assert all(v is None for v in cards.values()), "some resource cards were not replaced"
write(p, s)

# ---------------- blog.html ----------------
p = BASE + r"\blog.html"
s = read(p)

new_cards = '''            <!-- Article: Notice and Do -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-indigo-500/20 overflow-hidden hover:shadow-md transition"><img src="https://sc02.alicdn.com/kf/A33d6024e23204ca6a8464265b2f708fep.png" class="w-full h-64 object-cover"><div class="p-8"><span class="text-indigo-600 font-bold text-xs uppercase tracking-widest">Family & Mental Load</span><h2 class="text-xl font-bold mt-4 mb-4">Notice and Do: The Chore Chart Was Never the Problem</h2><p class="text-slate-500 text-sm mb-6">Sam Kelly's October 20 book on the labor no one budgets for.</p><a href="blog/notice-and-do-review.html" class="inline-block font-bold text-indigo-600 hover:text-indigo-700">Read Article &rarr;</a></div></div>
            <!-- Article: A Mother's Brain -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-emerald-500/20 overflow-hidden hover:shadow-md transition"><img src="https://sc02.alicdn.com/kf/Ad4db3f70c1e1420380947e62224d910dX.png" class="w-full h-64 object-cover"><div class="p-8"><span class="text-emerald-600 font-bold text-xs uppercase tracking-widest">Family & Neuroscience</span><h2 class="text-xl font-bold mt-4 mb-4">A Mother's Brain: The Rewiring Nobody Budgets For</h2><p class="text-slate-500 text-sm mb-6">Susana Carmona's October 6 MIT Press account of the maternal brain.</p><a href="blog/a-mothers-brain-review.html" class="inline-block font-bold text-emerald-600 hover:text-emerald-700">Read Article &rarr;</a></div></div>
            <!-- Article: Restoring Childhood -->
            <div class="bg-white rounded-3xl shadow-sm border-2 border-rose-500/20 overflow-hidden hover:shadow-md transition"><img src="https://sc02.alicdn.com/kf/A204abac3d0364c328f52d4bcd93f24657.png" class="w-full h-64 object-cover"><div class="p-8"><span class="text-rose-600 font-bold text-xs uppercase tracking-widest">Family & Independence</span><h2 class="text-xl font-bold mt-4 mb-4">Restoring Childhood: The Case Against the Leash</h2><p class="text-slate-500 text-sm mb-6">Peter Gray's September book on anxiety, free play, and the cost of supervision.</p><a href="blog/restoring-childhood-review.html" class="inline-block font-bold text-rose-600 hover:text-rose-700">Read Article &rarr;</a></div></div>
'''
gm = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">\n'
assert s.count(gm) == 1, "blog grid marker %d" % s.count(gm)
s = s.replace(gm, gm + new_cards, 1)
write(p, s)

# ---------------- index.html ----------------
p = BASE + r"\index.html"
s = read(p)
assert ">Oct 26<" in s
s = s.replace(">Oct 26<", ">Oct 27<", 1)
assert "Updated for October 26, 2026" in s
s = s.replace("Updated for October 26, 2026", "Updated for October 27, 2026", 1)
write(p, s)

print("OK")
