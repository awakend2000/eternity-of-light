"""Builds the gift guide pages in public/guides/ from tools/guides_content.py.
Run from the repo root:  python3 tools/build_guides.py"""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from guides_content import GUIDES

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
BASE = "https://eternityoflight.pages.dev"
TAG = re.search(r'EOL_TAG\s*=\s*"([^"]+)"', open(os.path.join(PUB, "products.js")).read()).group(1)
PRODUCTS = {}
for m in re.finditer(r'asin:\s*"([^"]+)",\s*cat:\s*"([^"]+)".*?name:\s*"((?:[^"\\]|\\.)*)"', open(os.path.join(PUB, "products.js")).read()):
    PRODUCTS[m.group(1)] = {"cat": m.group(2), "name": m.group(3).replace('\\"', '"')}

ICONS = {
 "cross": '<path d="M12 2.5v19M6.5 8h11" />',
 "gift": '<rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M2.5 9h19v-3h-19zM12 6v14.5M12 6c-1.5-3.5-6-3.5-5 0M12 6c1.5-3.5 6-3.5 5 0"/>',
 "book": '<path d="M4 4.5h6.5a2 2 0 0 1 2 2V20a1.8 1.8 0 0 0-1.8-1.8H4zM20 4.5h-6.5a2 2 0 0 0-2 2V20a1.8 1.8 0 0 1 1.8-1.8H20z"/>',
 "pen": '<path d="M4 20l1-4.5L16 4.5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M14 6.5l3 3"/>',
 "star": '<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6l-5.3 2.9 1.1-5.9-4.4-4.1 6-.8z"/>',
}
def icon(n): return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + "</svg>"
esc = html.escape

def head(title, desc, url, extra=""):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(title)} | Eternity Of Light</title>
  <meta name="description" content="{esc(desc)}">
  <link rel="canonical" href="{url}">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="{url}">
  <meta property="og:site_name" content="Eternity Of Light">
  <meta property="og:image" content="{BASE}/og-image.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#E8503A">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2495893403005710"
     crossorigin="anonymous"></script>{extra}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Lato:wght@400;700;900&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <div class="disclosure-bar">As an Amazon Associate, Eternity Of Light earns from qualifying purchases. Thank you for supporting this ministry! 💛</div>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="logo" href="/" aria-label="Eternity Of Light home">
        <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="url(#lg)"/><path d="M20 8v24M13 15h14" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB347"/><stop offset="1" stop-color="#E8503A"/></linearGradient></defs></svg>
        <span>Eternity <em>Of</em> Light</span>
      </a>
      <nav class="main-nav" id="main-nav" aria-label="Site">
        <a href="/#categories">Shop</a><a href="/#featured">Most-loved</a><a href="/guides/">Gift Guides</a><a href="/#about">About</a>
      </nav>
      <button class="menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>
    </div>
  </header>
"""

FOOT = """
  <footer class="site-footer">
    <div class="wrap footer-inner">
      <div>
        <p class="footer-logo">Eternity <em>Of</em> Light</p>
        <p class="small">“Let your light shine before others.” Matthew 5:16</p>
      </div>
      <div class="small">
        <p><strong>Affiliate disclosure:</strong> Eternity Of Light is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. As an Amazon Associate we earn from qualifying purchases.</p>
        <p>Product names belong to their owners. Prices and availability are set by Amazon and can change at any time; please check Amazon for current details. Scripture quotations are from the Holy Bible, New International Version®, NIV®.</p>
        <p>© <span id="year"></span> Eternity Of Light</p>
      </div>
    </div>
  </footer>
  <script>
    (function(){var b=document.getElementById("menu-btn"),n=document.getElementById("main-nav");
    b.addEventListener("click",function(){b.setAttribute("aria-expanded",n.classList.toggle("open"))});
    document.getElementById("year").textContent=new Date().getFullYear();})();
  </script>
</body>
</html>
"""

def block(b):
    k = b[0]
    if k == "p": return f"<p>{b[1]}</p>"
    if k == "h2": return f"<h2>{esc(b[1])}</h2>"
    if k == "ul": return "<ul>" + "".join(f"<li>{i}</li>" for i in b[1]) + "</ul>"
    if k == "verse": return f'<blockquote class="g-verse">“{esc(b[1])}”<cite>{esc(b[2])}</cite></blockquote>'
    if k == "pick":
        p = PRODUCTS[b[1]]
        link = f"https://www.amazon.com/dp/{b[1]}?tag={TAG}"
        return (f'<div class="g-pick cat-{p["cat"]}"><div class="g-pick-body"><p class="g-pick-label">Our pick</p>'
                f'<h3>{esc(p["name"])}</h3><p>{b[2]}</p></div>'
                f'<a class="btn btn-warm" href="{link}" target="_blank" rel="sponsored nofollow noopener">View on Amazon <span aria-hidden="true">→</span></a></div>')
    raise ValueError(k)

os.makedirs(os.path.join(PUB, "guides"), exist_ok=True)
for g in GUIDES:
    url = f"{BASE}/guides/{g['slug']}"
    ld = {"@context": "https://schema.org", "@type": "Article", "headline": g["title"], "description": g["desc"],
          "image": f"{BASE}/og-image.png", "datePublished": "2026-12-17", "dateModified": "2026-12-17",
          "author": {"@type": "Organization", "name": "Eternity Of Light"},
          "publisher": {"@type": "Organization", "name": "Eternity Of Light", "logo": {"@type": "ImageObject", "url": f"{BASE}/og-image.png"}},
          "mainEntityOfPage": url}
    extra = '\n  <script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>"
    others = [o for o in GUIDES if o is not g]
    more = "".join(f'<a class="g-card" href="/guides/{o["slug"]}">{icon(o["icon"])}<strong>{esc(o["title"])}</strong><span>{esc(o["desc"])}</span></a>' for o in others[:3])
    body = "\n".join(block(b) for b in g["blocks"])
    page = head(g["title"], g["desc"], url, extra) + f"""
  <main>
    <section class="g-hero">
      <div class="hero-rays" aria-hidden="true"></div>
      <div class="wrap g-hero-inner">
        <p class="eyebrow"><a href="/guides/">Gift Guides</a></p>
        <h1>{esc(g["title"])}</h1>
        <p class="script">{esc(g["script"])}</p>
      </div>
    </section>
    <article class="wrap g-article">
      <p class="g-note">This guide contains affiliate links. If you buy through them, we may earn a small commission at no extra cost to you.</p>
{body}
      <div class="g-cta"><p>Looking for more ideas?</p><a class="btn btn-warm" href="/#categories">Browse all Christian gifts</a></div>
    </article>
    <section class="wrap section g-more">
      <h2 class="section-title">More gift guides</h2>
      <div class="g-grid">{more}</div>
    </section>
  </main>
""" + FOOT
    open(os.path.join(PUB, "guides", g["slug"] + ".html"), "w").write(page)

# guides index
cards = "".join(f'<a class="g-card" href="/guides/{g["slug"]}">{icon(g["icon"])}<strong>{esc(g["title"])}</strong><span>{esc(g["desc"])}</span><small>Read the guide →</small></a>' for g in GUIDES)
idx = head("Christian Gift Guides", "Helpful guides for choosing meaningful Christian gifts for mom, dad, kids and friends, plus Bible verses for cards and a beginner's guide to Bible journaling.", f"{BASE}/guides/") + f"""
  <main>
    <section class="g-hero">
      <div class="hero-rays" aria-hidden="true"></div>
      <div class="wrap g-hero-inner">
        <p class="eyebrow">Eternity Of Light</p>
        <h1>Christian Gift Guides</h1>
        <p class="script">gifts that point to Jesus</p>
      </div>
    </section>
    <section class="wrap section">
      <p class="section-sub">Ideas, Bible verses and simple how-tos to help you bless the people you love.</p>
      <div class="g-grid">{cards}</div>
    </section>
  </main>
""" + FOOT
open(os.path.join(PUB, "guides", "index.html"), "w").write(idx)

# sitemap
urls = [f"{BASE}/", f"{BASE}/guides/"] + [f"{BASE}/guides/{g['slug']}" for g in GUIDES]
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
sm += "".join(f"  <url><loc>{u}</loc><lastmod>2026-12-17</lastmod></url>\n" for u in urls) + "</urlset>\n"
open(os.path.join(PUB, "sitemap.xml"), "w").write(sm)

# homepage guide cards
home = open(os.path.join(PUB, "index.html")).read()
section = ('<!-- GUIDES:START -->\n    <section class="wrap section" id="guides">\n      <h2 class="section-title">Gift guides</h2>\n'
           '      <p class="section-sub">Not sure what to choose? Start here.</p>\n      <div class="g-grid">' + cards + '</div>\n    </section>\n    <!-- GUIDES:END -->')
if "<!-- GUIDES:START -->" in home:
    home = re.sub(r"<!-- GUIDES:START -->.*?<!-- GUIDES:END -->", lambda m: section, home, flags=re.S)
else:
    anchor = '    <section class="verse-banner">'
    assert home.count(anchor) == 1
    home = home.replace(anchor, "    " + section + "\n\n" + anchor)
open(os.path.join(PUB, "index.html"), "w").write(home)
print("built", len(GUIDES), "guides")
