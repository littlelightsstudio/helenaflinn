#!/usr/bin/env python3
"""Build the teacher page sections and the four PDFs from content.py.

  python3 tools/teachers/build.py           # page + PDFs + thumbnails
  python3 tools/teachers/build.py --page    # only rewrite teachers.html sections

Needs Google Chrome (headless print to PDF) and Pillow (thumbnails).
Writes: public/teachers.html (between GEN markers), public/downloads/teachers/*.pdf,
public/images/young-explorers/web/pdf-*.webp. Print sources go to tools/teachers/pdf/.
"""
import html, re, subprocess, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
PUBLIC = ROOT / "public"  # static files Astro copies to dist/
sys.path.insert(0, str(HERE))
from content import BOOKS, STEM, FACT_FICTION  # noqa: E402

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PDF_DIR = PUBLIC / "downloads" / "teachers"
THUMB_DIR = PUBLIC / "images" / "young-explorers" / "web"
SRC_DIR = HERE / "pdf"
SITE = "helenaflinn.com/teachers"


def esc(s):
    s = html.escape(s, quote=False)
    return re.sub(r"\*(.+?)\*", r"<em>\1</em>", s)


# --------------------------------------------------------------- page parts

PDFS = [
    dict(file="mission-briefing.pdf", thumb="pdf-mission-briefing.webp", name="Mission Briefing",
         who="For teachers", pages="1 page",
         desc="The series on one page: both books, age range, themes, content notes and curriculum links. Everything you need to decide in a minute."),
    dict(file="field-debrief-training-exercises.pdf", thumb="pdf-field-debrief.webp", name="Field Debrief & Training Exercises",
         who="For teachers", pages=None,
         desc="All 16 reading sequences with discussion questions and vocabulary, plus writing prompts and classroom activities."),
    dict(file="dream-essence-design-worksheet.pdf", thumb="pdf-dream-essence.webp", name="Dream Essence Design",
         who="Student worksheet", pages="1 page",
         desc="Students invent a new Dream Essence: source plant, where it grows, how it is processed, the feeling it creates and its Bureau classification."),
    dict(file="bureau-field-report-template.pdf", thumb="pdf-field-report.webp", name="Bureau Field Report",
         who="Student worksheet", pages="1 page",
         desc="Students document a creature they invent, in the official Bureau voice: Latin name, habitat, behaviour, field notes and a sketch."),
]

DL_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>'


def downloads_html(page_counts):
    out = []
    for p in PDFS:
        pages = p["pages"] or f"{page_counts.get(p['file'], '?')} pages"
        size = page_counts.get(p["file"] + ":size", "")
        out.append(f'''      <a class="pdf-card" href="/downloads/teachers/{p["file"]}" download>
        <div class="pdf-thumb"><img src="/images/young-explorers/web/{p["thumb"]}" width="420" height="594" alt="" loading="lazy"></div>
        <div class="pdf-meta">
          <div class="pdf-for">{esc(p["who"])}</div>
          <h3 class="pdf-name">{esc(p["name"])}</h3>
          <p class="pdf-desc">{esc(p["desc"])}</p>
          <span class="pdf-dl">{DL_ICON} Download PDF &middot; {pages}{(" &middot; " + size) if size else ""}</span>
        </div>
      </a>''')
    return "\n".join(out)


def books_html():
    out = []
    for i, b in enumerate(BOOKS):
        facts = "".join(f"<div><dt>{esc(k)}</dt><dd>{esc(v)}</dd></div>" for k, v in b["facts"])
        themes = "".join(f"<li>{esc(t)}</li>" for t in b["themes"])
        notes = "".join(f"<li>{esc(n)}</li>" for n in b["content_notes"])
        arc = "".join(f"<dt>{esc(k)}</dt><dd>{esc(v)}</dd>" for k, v in b["arc"])
        out.append(f'''      <article class="book-overview">
        <span class="book-overview-label">{b["short"]}</span>
        <h3 class="book-overview-title"><em>{esc(b["title"])}</em></h3>
        <p class="book-logline">{esc(b["logline"])}</p>
        <dl class="book-facts">{facts}</dl>
        <ul class="theme-chips" aria-label="Themes">{themes}</ul>
        <details class="more"><summary>Content notes for parents and teachers <span class="spoiler-tag">Contains spoilers</span></summary>
          <div class="more-body"><ul>{notes}</ul></div></details>
        <details class="more"><summary>How Helena changes <span class="spoiler-tag">Contains spoilers</span></summary>
          <div class="more-body"><dl class="arc">{arc}</dl></div></details>
        <a class="book-guide-link" href="#book-{i+1}" data-book="book-{i+1}">Discussion guide for {b["short"]} &rarr;</a>
      </article>''')
    return "\n".join(out)


def guide_html():
    out = ['    <div class="book-toggle" role="tablist" aria-label="Choose a book">']
    for i, b in enumerate(BOOKS):
        sel = "true" if i == 0 else "false"
        ti = "" if i == 0 else ' tabindex="-1"'
        label = esc(b["title"].replace("Helena Flinn and the ", "The "))
        out.append(f'      <button class="book-toggle-btn" role="tab" id="tab-book-{i+1}" data-book="book-{i+1}" aria-controls="panel-book-{i+1}" aria-selected="{sel}"{ti}>{b["short"]}: {label}</button>')
    out.append("    </div>")
    for i, b in enumerate(BOOKS):
        out.append(f'    <div class="book-panel" role="tabpanel" id="panel-book-{i+1}" aria-labelledby="tab-book-{i+1}"{"" if i == 0 else " hidden"}>')
        for n, s in enumerate(b["sequences"], 1):
            qs = "".join(f'<li><span class="q-type">{esc(t)}</span>{esc(q)}</li>' for t, q in s["questions"])
            note = f'<p class="teacher-note"><b>Teacher note</b>{esc(s["teacher_note"])}</p>' if s.get("teacher_note") else ""
            vocab = "".join(f"<dt>{esc(w)}</dt><dd>{esc(d)}</dd>" for w, d in s["vocab"])
            events = "".join(f"<li>{esc(e)}</li>" for e in s["events"])
            out.append(f'''      <details class="seq" id="b{i+1}-seq-{n}">
        <summary class="seq-head"><span class="seq-number">Sequence {n} <span>&middot; {esc(s["chapters"])}</span></span><span class="seq-title">{esc(s["title"])}</span></summary>
        <div class="seq-body">
        <ol class="seq-questions">{qs}</ol>
        {note}
        <details class="more"><summary>Vocabulary &middot; {len(s["vocab"])} words</summary>
          <div class="more-body"><dl class="vocab">{vocab}</dl></div></details>
        <details class="more"><summary>Summary and key events <span class="spoiler-tag">For teachers, contains spoilers</span></summary>
          <div class="more-body">
            <span class="sub">Chapters</span><p>{esc(s["chapter_list"])}</p>
            <span class="sub">Summary</span><p>{esc(s["summary"])}</p>
            <span class="sub">Key events (chapter)</span><ul>{events}</ul>
            <span class="sub">Themes</span><p>{esc(s["themes"])}</p>
            <span class="sub">Content notes</span><p>{esc(s["notes"])}</p>
          </div></details>
        </div>
      </details>''')
        out.append("    </div>")
    return "\n".join(out)


def stem_html():
    return "\n".join(f'''      <div class="stem-card">
        <div class="stem-subject">{esc(subj)}</div>
        <h3 class="stem-topic">{esc(topic)}</h3>
        <p class="stem-desc">{esc(desc)}</p>
        <p class="stem-connects"><b>Connects to</b>{esc(conn)}</p>
      </div>''' for subj, topic, desc, conn in STEM)


def facts_html():
    return "\n".join(f"          <tr><td>{esc(a)}</td><td>{esc(b)}</td></tr>" for a, b in FACT_FICTION)


def fill(page, marker, body):
    pat = re.compile(rf"(<!-- GEN:{marker} -->\n).*?(<!-- /GEN:{marker} -->)", re.S)
    if not pat.search(page):
        sys.exit(f"marker {marker} missing in teachers.html")
    return pat.sub(lambda m: m.group(1) + body + "\n" + m.group(2), page)


def build_page(page_counts):
    p = PUBLIC / "teachers.html"
    page = p.read_text()
    page = fill(page, "DOWNLOADS", downloads_html(page_counts))
    page = fill(page, "BOOKS", books_html())
    page = fill(page, "GUIDE", guide_html())
    page = fill(page, "STEM", stem_html())
    page = fill(page, "FACTS", facts_html())
    p.write_text(page)
    print("teachers.html updated")


# --------------------------------------------------------------- PDFs

PRINT_CSS = """
@page{size:A4;margin:13mm 15mm 15mm}
*{box-sizing:border-box;margin:0;padding:0}
:root{--ink:#1d1830;--soft:#4a4460;--teal:#0f766e;--teal-l:#ccfbf1;--purple:#6d28d9;--line:#d9d4e4;--gold:#a16207}
html{font-size:10.5pt}
body{font-family:'Literata',serif;color:var(--ink);line-height:1.45;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.band{display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid var(--teal);padding-bottom:2.5mm;margin-bottom:5mm}
.band span{font-family:'Josefin Sans',sans-serif;font-size:7.5pt;letter-spacing:.22em;text-transform:uppercase;color:var(--teal)}
h1{font-family:'Cinzel',serif;font-weight:600;font-size:21pt;letter-spacing:.03em;line-height:1.15}
.sub{font-family:'Josefin Sans',sans-serif;font-size:8pt;letter-spacing:.2em;text-transform:uppercase;color:var(--soft);margin:1.5mm 0 4mm}
h2{font-family:'Cinzel',serif;font-weight:600;font-size:12.5pt;margin:5mm 0 2mm;color:var(--ink)}
h3{font-family:'Cinzel',serif;font-weight:600;font-size:10.5pt;margin:0 0 1mm}
.lbl{font-family:'Josefin Sans',sans-serif;font-size:7pt;letter-spacing:.18em;text-transform:uppercase;color:var(--teal)}
p{margin:0 0 2mm}
em{font-style:italic}
ul{padding-left:4.5mm;margin:0 0 2mm}
li{margin:.6mm 0}
@media screen{body{padding:13mm 15mm}}
.aside{font-style:italic;color:var(--soft);border-left:2px solid var(--teal);padding-left:3mm;margin-top:3mm}
"""

FONTS = '<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&family=Josefin+Sans:wght@400&display=swap" rel="stylesheet">'


def doc(title, css, body, foot_left):
    mb = "font-family:'Josefin Sans',sans-serif;font-size:6.5pt;letter-spacing:.15em;text-transform:uppercase;color:#8a849a;vertical-align:top;padding-top:4mm"
    pages = '@bottom-center{content:counter(page) " / " counter(pages);%s}' % mb if "Debrief" in title else ""
    page_css = '@page{@bottom-left{content:"%s";%s}@bottom-right{content:"%s";%s}%s}' % (foot_left.replace("&middot;", "·"), mb, SITE, mb, pages)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{esc(title)}</title>{FONTS}
<style>{PRINT_CSS}{page_css}{css}</style></head><body>
{body}</body></html>"""


def mission_briefing():
    css = """
html{font-size:9.4pt}
h1{font-size:19pt}
h2{margin:3.6mm 0 1.6mm;font-size:11.5pt}
.sub{margin-bottom:3mm}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.box{border:1px solid var(--line);border-radius:2mm;padding:2.5mm 3.5mm}
.box h3{font-size:9.6pt}
.box .lbl{display:block;margin-bottom:1mm}
.facts{display:grid;grid-template-columns:auto 1fr;gap:.3mm 3mm;font-size:8.6pt;margin-top:1.5mm}
.facts dt{font-family:'Josefin Sans',sans-serif;font-size:7pt;letter-spacing:.14em;text-transform:uppercase;color:var(--soft);padding-top:.6mm}
.logline{font-style:italic;font-size:9pt;margin-bottom:1mm}
.series{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;font-size:8.6pt}
.series div{background:#f4f1f8;border-radius:2mm;padding:2mm 3mm}
.chips{display:flex;flex-wrap:wrap;gap:1.2mm;font-size:8.2pt}
.chips span{border:1px solid #c9b8ec;border-radius:3mm;padding:.5mm 2.5mm}
.stem{display:grid;grid-template-columns:1fr 1fr 1fr;gap:1.6mm 4mm;font-size:8.6pt}
.stem b{font-family:'Josefin Sans',sans-serif;font-weight:400;font-size:7pt;letter-spacing:.15em;text-transform:uppercase;color:var(--teal);display:block}
.notes li{font-size:8.8pt;margin:.3mm 0}
"""
    b1, b2 = BOOKS
    def bookbox(b):
        facts = "".join(f"<dt>{esc(k)}</dt><dd>{esc(v)}</dd>" for k, v in b["facts"] if k != "English learners")
        return f'<div class="box"><span class="lbl">{b["short"]}</span><h3><em>{esc(b["title"])}</em></h3><p class="logline">{esc(b["logline"])}</p><dl class="facts">{facts}</dl></div>'
    themes = ["Belonging and friendship", "Sleep and ways to cope with bad nights", "Courage and agency", "Creativity working with science",
              "Family, secrets and trust", "Teamwork and asking for help", "Different ways of learning", "Nature and responsibility"]
    curr = [("Physics", "forms of energy, waves (reflection, transmission), measurement"),
            ("Biology", "biomes, bioluminescence, sustainable harvesting, classification"),
            ("History & Geography", "ancient Egypt, Vienna, European folklore"),
            ("Sleep Science", "why we dream, sleep routines, coping with bad dreams"),
            ("Engineering & Design", "systems, inputs and outputs, testing and iteration"),
            ("Computational Thinking", "templates, variables, if-then rules")]
    stem = "".join(f"<div><b>{esc(a)}</b>{esc(c)}</div>" for a, c in curr)
    body = f"""
<div class="band"><span>IBMDN Field Training Division</span><span>Young Explorers Programme</span></div>
<h1>Mission Briefing</h1>
<div class="sub">The Helena Flinn Chronicles &middot; for teachers and librarians &middot; ages 8 to 12 &middot; English learners from about CEFR B1</div>
<div class="series">
 <div><span class="lbl">The series</span><br>Middle-grade fantasy set in today's Vienna and a hidden goblin city beneath it.</div>
 <div><span class="lbl">Published</span><br>Books 1 and 2: paperback, hardcover, eBook. Read in order.</div>
 <div><span class="lbl">Coming</span><br>Book 3, <em>Helena Flinn and the Song of the Ancients</em>, early 2027.</div>
</div>
<h2>The books</h2>
<div class="cols">{bookbox(b1)}{bookbox(b2)}</div>
<h2>Themes</h2>
<div class="chips">{"".join(f"<span>{esc(t)}</span>" for t in themes)}</div>
<h2>Content notes</h2>
<ul class="notes">
 <li>Sleep problems and bad dreams are central. They are handled with warmth and practical coping strategies: breathing, meditation, talking, a good bedtime routine.</li>
 <li>Suspense and peril at night, including shadow creatures and a rescue mission. Every danger is resolved with help from friends and trusted adults.</li>
 <li>In Book 1 Helena keeps the nocturnal world secret from her parents; in Book 2 she tells them, and they support her.</li>
 <li>Book 2: a beloved animal companion appears to die and is saved in the next chapter. Two goblin leaders hold extreme views about humans and nature; the book answers with nuance.</li>
 <li>No romance, no swearing, no graphic violence.</li>
</ul>
<h2>Curriculum connections</h2>
<div class="stem">{stem}</div>
<p class="aside">Free discussion guides for all 16 reading sequences, vocabulary for English learners, activities and worksheets: {SITE}</p>
"""
    return doc("Mission Briefing", css, body, "Young Explorers Programme &middot; Mission Briefing")


def field_debrief():
    css = """
.intro{font-size:9.8pt}
.book{break-before:page}
.book:first-of-type{break-before:auto}
.bookhead{border-bottom:1px solid var(--line);padding-bottom:2mm;margin-bottom:3mm}
.bookhead h2{margin:0 0 1mm;font-size:14pt}
.bookhead p{font-style:italic;font-size:9.5pt;color:var(--soft);margin:0}
.seq{break-inside:avoid;margin:0 0 4.5mm;padding-bottom:3mm;border-bottom:1px dashed var(--line)}
.seq .lbl{display:block;margin-bottom:.5mm}
.seq h3{font-size:11pt;margin-bottom:1.5mm}
ol.q{list-style:none;padding:0;margin:0 0 2mm}
ol.q li{font-size:9.5pt;margin:0 0 1.2mm}
ol.q b{font-family:'Josefin Sans',sans-serif;font-weight:400;font-size:6.8pt;letter-spacing:.15em;text-transform:uppercase;color:var(--purple);margin-right:1.5mm}
.note{font-size:8.8pt;border-left:2px solid var(--gold);background:#fdf8ec;padding:1.2mm 2.5mm;margin:0 0 2mm}
.vocab{font-size:8.5pt;color:var(--soft);columns:2;column-gap:6mm}
.vocab div{break-inside:avoid;margin-bottom:.6mm}
.vocab b{color:var(--ink);font-weight:600}
.prompts li{font-size:9.6pt;margin-bottom:1.8mm}
.act{break-inside:avoid;margin-bottom:3.5mm}
.act p{font-size:9.6pt}
"""
    parts = [f"""
<div class="band"><span>IBMDN Field Training Division</span><span>Young Explorers Programme</span></div>
<h1>Field Debrief &amp; Training Exercises</h1>
<div class="sub">Discussion guide &middot; vocabulary &middot; writing prompts &middot; activities</div>
<p class="intro">Each book is divided into eight reading sequences. Every sequence has four questions: comprehension, inference, a personal response and a cross-curricular link. The vocabulary lists help English learners. Teacher summaries of every sequence (with spoilers) are on {SITE}.</p>
"""]
    for b in BOOKS:
        parts.append(f'<section class="book"><div class="bookhead"><span class="lbl">{b["short"]}</span><h2><em>{esc(b["title"])}</em></h2><p>{esc(b["logline"])}</p></div>')
        for n, s in enumerate(b["sequences"], 1):
            qs = "".join(f"<li><b>{esc(t)}</b>{esc(q)}</li>" for t, q in s["questions"])
            note = f'<p class="note"><b>Teacher note:</b> {esc(s["teacher_note"])}</p>' if s.get("teacher_note") else ""
            vocab = "".join(f"<div><b>{esc(w)}</b>: {esc(d)}</div>" for w, d in s["vocab"])
            parts.append(f'<div class="seq"><span class="lbl">Sequence {n} &middot; {esc(s["chapters"])}</span><h3>{esc(s["title"])}</h3><ol class="q">{qs}</ol>{note}<div class="vocab">{vocab}</div></div>')
        parts.append("</section>")
    parts.append("""
<section class="book">
<h2 style="margin-top:0">Writing prompts</h2>
<ol class="prompts">
 <li><b>A Secret World.</b> Helena's English class gets the free writing prompt "A Secret World" (Book 2, Ch. 4). Write about a hidden world that only you can see. Where is the entrance?</li>
 <li><b>A new ending.</b> In Book 1, Ch. 3, the sleep group invents new endings for bad dreams. Think of a scary story or film scene and rewrite its ending so the main character takes control.</li>
 <li><b>The riddle.</b> Helena's grandfather leaves a two-line rhyming riddle (Book 1, Ch. 7). Write your own two-line riddle about an everyday object and swap it with a partner.</li>
 <li><b>Dream template.</b> Write a dream as a template with blanks: [a place], [a person you trust], [a feeling]. Give it to a partner to fill in. How different are the two dreams?</li>
 <li><b>Two worlds.</b> Write a day in your life twice: once as you, once as a goblin dream engineer working the night shift beneath your town.</li>
 <li><b>Letter to the Bureau.</b> Write a formal letter to the International Bureau for Matters of Day and Night, reporting something strange you noticed at night.</li>
</ol>
<h2>Classroom activities</h2>
<div class="act"><h3>Design Your Own Dream Essence</h3><p>Students invent a new Dream Essence: name, source plant or fungus, where it grows, how it is harvested and processed, the feeling it creates and its Bureau classification. Use the worksheet <em>Dream Essence Design</em>.</p></div>
<div class="act"><h3>Bureau Field Report</h3><p>Students write an archive entry about a creature they invent, with a Latin name, description, habitat, behaviour and a classification note, in the formal, slightly dry Bureau voice. Use the worksheet <em>Bureau Field Report</em>.</p></div>
<div class="act"><h3>Map Your Hidden City</h3><p>What could be beneath your school or town? Students design a hidden underground city with named districts, a purpose for each area and at least one secret.</p></div>
<div class="act"><h3>The Science of Dreams: Fact vs. Fiction</h3><p>Students research real sleep science (sleep stages, REM sleep, why we dream) and sort ideas from the books into two columns: real science and invented. Starting points:</p>
<ul style="font-size:9.3pt">""" + "".join(f"<li><b>Real:</b> {esc(a)}. <b>Invented:</b> {esc(b)}.</li>" for a, b in FACT_FICTION[:6]) + """</ul></div>
<div class="act"><h3>Quiet Minute</h3><p>Helena and her friends calm down with breathing and guided meditation. Try two minutes of slow breathing together (in for four counts, out for six). Ask: how did your body feel before and after?</p></div>
<p class="aside">The Bureau has observed that students who encounter dream engineering in a classroom setting demonstrate a forty-seven percent increase in questions asked relative to projections. Lesson plans should be adjusted accordingly.</p>
</section>""")
    return doc("Field Debrief and Training Exercises", css, "".join(parts), "Young Explorers Programme &middot; Field Debrief")


WS_CSS = """
.who{display:grid;grid-template-columns:2fr 1fr 1fr;gap:4mm;margin-bottom:4mm}
.field{border-bottom:1px solid #8a849a;height:7mm;position:relative}
.field .lbl{position:absolute;bottom:-3.6mm;left:0;font-size:6.5pt;color:#8a849a}
.row{margin-bottom:3.2mm}
.row .lbl{display:block;margin-bottom:.8mm}
.row .hint{font-size:8.3pt;color:var(--soft);font-style:italic;margin-bottom:.8mm}
.lines{background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 7.2mm,#c9c3d6 7.2mm,#c9c3d6 7.5mm);}
.box{border:1px solid #b9b2c9;border-radius:2mm}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:5mm}
.check{display:flex;flex-wrap:wrap;gap:2mm 5mm;font-size:9pt}
.check span::before{content:'';display:inline-block;width:3.2mm;height:3.2mm;border:1px solid #6d6680;border-radius:.6mm;margin-right:1.5mm;vertical-align:-.5mm}
.stamp{border:1.5px solid var(--teal);color:var(--teal);border-radius:2mm;padding:2mm 3mm;font-family:'Josefin Sans',sans-serif;font-size:7pt;letter-spacing:.15em;text-transform:uppercase;line-height:1.6}
.example{font-size:8.6pt;background:#f4f1f8;border-radius:2mm;padding:2mm 3mm;margin-bottom:3.5mm}
"""


def who_row():
    return '<div class="who"><div class="field"><span class="lbl">Field agent (your name)</span></div><div class="field"><span class="lbl">Class</span></div><div class="field"><span class="lbl">Date</span></div></div>'


def dream_essence():
    body = f"""
<div class="band"><span>IBMDN Dreamcraft Manufactory &middot; Form DE-7</span><span>Young Explorers Programme</span></div>
<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6mm">
 <div><h1>Dream Essence Design</h1><div class="sub">Registration of a new dream ingredient</div></div>
 <div class="stamp">Bureau use only<br>Received: ________<br>Ref. no.: ________</div>
</div>
{who_row()}
<p class="example">Goblin dream engineers build dreams from essences, made from plants and fungi that grow in hidden underground realms. Each essence carries a feeling or a part of a dream. Your task: invent a new one and register it with the Bureau.</p>
<div class="grid2">
 <div class="row"><span class="lbl">1. Name of the essence</span><div class="field"></div></div>
 <div class="row"><span class="lbl">2. Form</span><div class="check" style="margin-top:2mm"><span>Powder</span><span>Serum</span><span>Dust</span><span>Gel</span><span>Pollen</span></div></div>
</div>
<div class="grid2">
 <div class="row"><span class="lbl">3. Source plant or fungus</span><p class="hint">Give it a common name and a Latin name (two words, for example <em>Aeroluma flos</em>).</p><div class="field"></div><div class="field"></div></div>
 <div class="row"><span class="lbl">4. Where it grows</span><p class="hint">Which kind of place? Damp cave, glowing forest, crystal desert, somewhere new?</p><div class="lines" style="height:15mm"></div></div>
</div>
<div class="grid2">
 <div class="row"><span class="lbl">5. Sketch of the plant</span><div class="box" style="height:60mm"></div></div>
 <div>
  <div class="row"><span class="lbl">6. What it looks like</span><p class="hint">Colour, texture, smell, does it glow?</p><div class="lines" style="height:15mm"></div></div>
  <div class="row"><span class="lbl">7. Harvesting and processing</span><p class="hint">When is it harvested? Is it dried, soaked, steamed or ground? How much may be taken so the plant keeps growing?</p><div class="lines" style="height:15mm"></div></div>
 </div>
</div>
<div class="row"><span class="lbl">8. Effect on the dreamer</span><p class="hint">Which feeling does it bring into a dream? Use precise feeling words: not just "happy" but proud, safe, curious, brave, calm...</p><div class="lines" style="height:30mm"></div></div>
<div class="row"><span class="lbl">9. Dosage and precautions</span><p class="hint">What happens if a dream engineer uses too much? Which essences should it never be mixed with?</p><div class="lines" style="height:22.5mm"></div></div>
<div class="row"><span class="lbl">10. Bureau classification</span><div class="check"><span>Approved for general use</span><span>Approved for ages 10 and up</span><span>Restricted: specialists only</span><span>Under review</span></div></div>
"""
    return doc("Dream Essence Design", WS_CSS, body, "Form DE-7 &middot; Dream Essence Design")


def field_report():
    body = f"""
<div class="band"><span>IBMDN Field Archive &middot; Form FR-3</span><span>Young Explorers Programme</span></div>
<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6mm">
 <div><h1>Bureau Field Report</h1><div class="sub">Documentation of a nocturnal species</div></div>
 <div class="stamp">Clearance<br><span style="letter-spacing:.05em">&#9744; Public &#9744; Restricted &#9744; Classified</span></div>
</div>
{who_row()}
<p class="example"><b>Write like the Bureau:</b> formal, factual, slightly dry. No "I think" and no exclamation marks. Example: <em>"The specimen is approximately the size of a teacup. It is not considered dangerous, although it has been observed to remove buttons from unattended coats."</em></p>
<div class="grid2">
 <div class="row"><span class="lbl">1. Common name</span><div class="field"></div></div>
 <div class="row"><span class="lbl">2. Latin name</span><p class="hint" style="margin:0">Genus + species, for example <em>Umbra minima</em></p><div class="field"></div></div>
</div>
<div class="row"><span class="lbl">3. Category</span><div class="check"><span>Fauna (animal)</span><span>Flora (plant)</span><span>Fungus</span><span>Other: ____________</span></div></div>
<div class="grid2">
 <div class="row"><span class="lbl">4. Field sketch</span><div class="box" style="height:60mm"></div><p class="hint" style="margin-top:1mm">Label at least three features.</p></div>
 <div>
  <div class="row"><span class="lbl">5. Physical description</span><p class="hint">Size, colour, body parts, special features</p><div class="lines" style="height:22.5mm"></div></div>
  <div class="row"><span class="lbl">6. Habitat</span><p class="hint">Where it lives, and where it is found in your town</p><div class="lines" style="height:15mm"></div></div>
 </div>
</div>
<div class="grid2">
 <div class="row"><span class="lbl">7. Behaviour</span><p class="hint">Day or night? Alone or in groups? Shy or curious?</p><div class="lines" style="height:22.5mm"></div></div>
 <div class="row"><span class="lbl">8. Diet</span><p class="hint">What does it eat or need to survive?</p><div class="lines" style="height:22.5mm"></div></div>
</div>
<div class="row"><span class="lbl">9. Field notes</span><p class="hint">Describe one observation in the Bureau voice. When and where? What exactly happened?</p><div class="lines" style="height:30mm"></div></div>
<div class="row"><span class="lbl">10. Classification note</span><p class="hint">Is it a risk to humans or goblins? What should a field agent do on meeting one?</p><div class="lines" style="height:15mm"></div></div>
"""
    return doc("Bureau Field Report", WS_CSS, body, "Form FR-3 &middot; Bureau Field Report")


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def build_pdfs():
    from PIL import Image
    PDF_DIR.mkdir(parents=True, exist_ok=True)
    SRC_DIR.mkdir(exist_ok=True)
    builders = [mission_briefing, field_debrief, dream_essence, field_report]
    counts = {}
    for p, fn in zip(PDFS, builders):
        src = SRC_DIR / p["file"].replace(".pdf", ".html")
        src.write_text(fn())
        out = PDF_DIR / p["file"]
        run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=4000",
             f"--print-to-pdf={out}", src.as_uri()])
        data = out.read_bytes()
        counts[p["file"]] = len(re.findall(rb"/Type\s*/Page[^s]", data))
        counts[p["file"] + ":size"] = f"{round(len(data) / 1024)} KB"
        # thumbnail: first page at A4 pixel size
        with tempfile.TemporaryDirectory() as td:
            png = Path(td) / "t.png"
            run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=794,1123",
                 "--virtual-time-budget=4000", f"--screenshot={png}", src.as_uri()])
            im = Image.open(png).convert("RGB")
            im.resize((420, round(420 * im.height / im.width)), Image.LANCZOS).save(THUMB_DIR / p["thumb"], "WEBP", quality=80)
        print(f"{p['file']}: {counts[p['file']]} pages, {counts[p['file'] + ':size']}")
    return counts


if __name__ == "__main__":
    if "--page" in sys.argv:
        counts = {}
        for p in PDFS:
            f = PDF_DIR / p["file"]
            if f.exists():
                d = f.read_bytes()
                counts[p["file"]] = len(re.findall(rb"/Type\s*/Page[^s]", d))
                counts[p["file"] + ":size"] = f"{round(len(d) / 1024)} KB"
    else:
        counts = build_pdfs()
    build_page(counts)
