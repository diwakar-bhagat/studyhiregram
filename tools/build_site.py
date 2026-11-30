#!/usr/bin/env python3
"""Reconstruct the extracted `hiregram.ai` static export into a fully local,
HIREOX-rebranded, self-contained static website under /workspace/site.

This is a *reconstruction*, not a redesign. The original markup, design tokens,
component classes, fonts, imagery and copy are reused verbatim wherever the
extraction captured them. The pieces that only ever existed inside the original
site's (unrecoverable, extraction-corrupted) client-side React/scroll runtime are
re-implemented as plain, responsive, static HTML/CSS/JS.

Run:  python3 tools/build_site.py
"""
from __future__ import annotations

import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "hiregram.ai"
OUT = ROOT / "site"

SITE_URL = "https://hireox.in"
BRAND = "Hireox"
TAGLINE = "Eval for Hiring."
TITLE = "Hireox | Eval for Hiring"
DESC = ("Hireox is modern hiring and recruitment technology. Practise role-specific "
        "voice mock interviews with Sara, and build the resume that gets you shortlisted.")
SUPPORT_EMAIL = "support@hireox.in"

# The original <html> element carried `dark` plus the three next/font variable
# classes. Those classes are what define `--font-geist-sans`,
# `--font-geist-mono` and `--font-newsreader`; without them every `font-*`
# utility resolves to nothing and the whole design falls back to system sans.
HTML_CLASS = "dark __variable_8adcd2 __variable_58b67e __variable_47c7a6"


# --------------------------------------------------------------------------- #
# 1. low level helpers
# --------------------------------------------------------------------------- #

def read(p: pathlib.Path) -> str:
    return p.read_text(encoding="utf-8")


def write(p: pathlib.Path, s: str) -> None:
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(s, encoding="utf-8")


def _find_el(s: str, tag: str, start: int = 0):
    """Return (start, end) of the balanced <tag>...</tag> element at/after start."""
    open_rx = re.compile(r"<%s\b" % tag, re.I)
    close_rx = re.compile(r"</%s\s*>" % tag, re.I)
    m = open_rx.search(s, start)
    if not m:
        raise SystemExit(f"build_site: <{tag}> not found from offset {start}")
    i = m.start()
    depth = 0
    pos = i
    while pos < len(s):
        mo = open_rx.search(s, pos)
        mc = close_rx.search(s, pos)
        if mo and (not mc or mo.start() < mc.start()):
            depth += 1
            pos = s.index(">", mo.start()) + 1
        elif mc:
            depth -= 1
            pos = mc.end()
            if depth == 0:
                return i, pos
        else:
            break
    raise SystemExit(f"build_site: unbalanced <{tag}> at {i}")


def extract(s: str, tag: str, marker: str, frm: int = 0):
    at = s.index(marker, frm)
    if tag not in ("", None):
        at = s.rindex("<" + tag, 0, at) if s.rfind("<" + tag, 0, at) > 0 else at
    return _find_el(s, tag, at)


# --------------------------------------------------------------------------- #
# 2. asset / source repair
# --------------------------------------------------------------------------- #

JS_FIXES = [
    (re.compile(r"\?\s+\?\s*="), "??="),
    (re.compile(r"\?\s+\?"), "??"),
    (re.compile(r"\?\s+\.(?=[A-Za-z_$(\[]#?\w)"), "?."),
    (re.compile(r"#\s+(?=[A-Za-z_$])"), "#"),
]


def repair_css(path: pathlib.Path) -> int:
    """The capture tool inserted a space after escaped commas inside selectors
    (`.text-[clamp(40px\\, 6.6vw\\, 104px)]`), which terminates the escape and
    splits the selector list, so the whole rule is dropped by the CSS parser."""
    s = read(path)
    fixed = s.replace("\\, ", "\\,")
    if fixed != s:
        write(path, fixed)
    return s.count("\\, ")


def repair_js_tree(root: pathlib.Path) -> int:
    n = 0
    for p in root.rglob("*.js"):
        s = read(p)
        new = s
        for rx, rep in JS_FIXES:
            new = rx.sub(rep, new)
        if new != s:
            write(p, new)
            n += 1
    return n


# The capture contains the original site's compiled Next.js/React runtime and
# third-party SDK trees. They are extraction-corrupted, reference the original
# brand's servers (Clerk, Razorpay, PostHog, ad pixels) and cannot run in a static
# copy — shipping them would inject external requests and dead navigation, which
# the brief forbids. Only the visual/static assets (CSS, fonts, imagery) are kept;
# all interactivity is re-implemented locally in assets/hireox.js.
PRUNE = [
    "_next/static/chunks",
    "hgm",                       # PostHog capture bundle
    "api",                       # captured API response stubs
    "setup-pnpm",                # capture-tool residue
    "connect.facebook.net",
    "www.googletagmanager.com",
    "www.google.com",
    "t1.gstatic.com",
    "accounts.google.com",
    "clerk.hiregram.ai",
    "_DataURI",
]


def prune(root: pathlib.Path) -> int:
    n = 0
    for rel in PRUNE:
        p = root / rel
        if p.is_dir():
            shutil.rmtree(p)
            n += 1
        elif p.exists():
            p.unlink()
            n += 1
    for p in root.glob("_next/image*.html"):
        p.unlink()
        n += 1
    return n


# --------------------------------------------------------------------------- #
# 3. brand replacement
# --------------------------------------------------------------------------- #

BRAND_MAP = [
    ("hiregram.ai", "hireox.in"),
    ("hiregram", "hireox"),
    ("Hiregram", "Hireox"),
    ("HIREGRAM", "HIREOX"),
    ("NURNEX VENTURES LLP", "Hireox"),
    ("linkedin.com/company/hireoxai", "linkedin.com/company/hireox"),
    ("x.com/HireoxAI", "x.com/Hireox"),
    ("instagram.com/hireox.in/", "instagram.com/hireox/"),
]


def rebrand(s: str) -> str:
    for a, b in BRAND_MAP:
        s = s.replace(a, b)
    return s


# --------------------------------------------------------------------------- #
# 4. external / navigation neutralisation
# --------------------------------------------------------------------------- #

BANNED_HOSTS = [
    "clerk.hiregram.ai", "clerk.hireox.in", "clerk.accounts.dev",
    "checkout.razorpay.com", "razorpay.com", "connect.facebook.net",
    "googletagmanager.com", "posthog", "app.posthog.com",
    "accounts.google.com", "googleusercontent.com", "t1.gstatic.com",
    "google.com/search", "google-analytics.com", "doubleclick.net",
    "hiregram.ai",
]


def audit_external(s: str) -> list[str]:
    low = s.lower()
    return [h for h in BANNED_HOSTS if h in low]


# --------------------------------------------------------------------------- #
# 5. fragment extraction from the captured homepage
# --------------------------------------------------------------------------- #

DECK_SLUGS = {
    "MAANG": "maang",
    "DSA": "dsa",
    "Resume": "resume",
    "CS Fundamentals": "fundamentals",
    "Guesstimate": "guesstimate",
    "Puzzles": "puzzles",
}


def get_hero(src: str) -> str:
    at = src.index('<div class="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">')
    frag = _find_el(src, "div", at)[0:2]
    hero = src[frag[0]:frag[1]]
    hero = hero.replace(
        'class="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"',
        'class="flex flex-col items-center justify-center text-center"', 1)
    return hero


def get_deck(src: str) -> str:
    out = []
    for m in re.finditer(r'class="hg-deck-slot', src):
        b = _find_el(src, "button", src.rindex("<button", 0, m.start()))
        btn = src[b[0]:b[1]]
        label = re.search(r'aria-label="([^"]+)"', btn)
        label = label.group(1) if label else ""
        key = next((k for k in DECK_SLUGS if label.startswith(k)), None)
        if key is None:
            raise SystemExit(f"build_site: unknown deck card {label!r}")
        slug = DECK_SLUGS[key]
        along = re.search(r"--along:\s*([0-9.]+)", btn)
        along = along.group(1) if along else "0.3"
        btn = btn.replace('<button type="button"', f'<a href="/interviews/{slug}"', 1)
        btn = btn.replace("</button>", "</a>", 1)
        btn = re.sub(r'\s*aria-expanded="false"', "", btn)
        btn = re.sub(r'\s*tabindex="-1"', "", btn)
        btn = btn.replace('class="hg-deck-slot absolute left-0 top-0"', 'class="hg-deck-slot"', 1)
        btn = re.sub(r'\s*style="[^"]*"', f' style="--along:{along}"', btn, count=1)
        out.append(btn)
    if len(out) != 6:
        raise SystemExit(f"build_site: expected 6 deck cards, found {len(out)}")
    return "\n".join(out)


def get_voices(src: str) -> str:
    at = src.index('<div class="relative h-full w-full touch-pan-y select-none">')
    a, b = _find_el(src, "div", at)
    region = src[a:b]
    cards = []
    for m in re.finditer(r'class="absolute top-0 left-0 origin-top cursor-grab', region):
        s0, s1 = _find_el(region, "div", region.rindex("<div", 0, m.start()))
        cards.append(region[s0:s1])
    if len(cards) != 9:
        raise SystemExit(f"build_site: expected 9 voice cards, found {len(cards)}")

    fixed = []
    for c in cards:
        c = re.sub(r'<span aria-hidden="true" class="absolute -top-\[14px\][^>]*?></span>', "", c, count=1)
        c = re.sub(r'^<div\s+aria-hidden="(?:true|false)"\s+', "<div ", c, count=1)
        c = re.sub(r' class="absolute top-0 left-0 origin-top cursor-grab[^"]*"',
                   ' class="hg-voice-card relative"', c, count=1)
        c = c.replace('class="relative h-full w-full [transform-style:preserve-3d]"',
                      'class="hg-voice-flip relative h-full w-full [transform-style:preserve-3d]"', 1)
        c = c.replace(" [backface-visibility:hidden]", " hg-voice-face")
        c = c.replace(" [transform:rotateY(180deg)]", " hg-voice-back")
        fixed.append(c)
    return "\n".join(fixed)


def get_stats(src: str) -> str:
    at = src.index('<div class="absolute inset-x-0 bottom-[6vh] z-10 mx-auto max-w-[1180px]')
    a, b = _find_el(src, "div", at)
    return src[a:b]


def get_footer(src: str) -> str:
    a, b = _find_el(src, "footer", src.index('<footer class="hg-site-foot'))
    return src[a:b]


def get_close(src: str) -> str:
    a, b = _find_el(src, "section", src.index('<section id="home-close"'))
    return src[a:b]


ARROW = ('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" '
         'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
         'stroke-linejoin="round" class="hg-home-cta-arrow" aria-hidden="true">'
         '<path d="M5 12l14 0"></path><path d="M13 18l6 -6"></path><path d="M13 6l6 6"></path></svg>')


def fix_recognized_by(stats: str) -> str:
    """The three `/_next/image?url=%2Fbrand%2F*.png` logos were never captured.
    Replace them with faithful monochrome SVG wordmarks (no network requests)."""
    def wordmark(label: str, weight: str = "600") -> str:
        n = len(label)
        w = max(120, int(n * 9.2))
        return (f'<svg role="img" aria-label="{label}" viewBox="0 0 {w} 28" '
                f'class="h-6 w-auto opacity-85 sm:h-[30px]" fill="currentColor">'
                f'<text x="0" y="21" font-family="GeistSans,system-ui,-apple-system,sans-serif" '
                f'font-size="20" font-weight="{weight}" letter-spacing="-0.02em">{label}</text></svg>')

    imgs = re.findall(r'<img[^>]*%2Fbrand%2F[^>]*>', stats, flags=re.S)
    if len(imgs) != 3:
        raise SystemExit(f"build_site: expected 3 /brand images, found {len(imgs)}")
    labels = [("Google for Startups", "600"),
              ("Microsoft for Startups", "600"),
              ("Cartesia Startups Grant Program", "500")]
    for img, (label, weight) in zip(imgs, labels):
        stats = stats.replace(img, wordmark(label, weight), 1)
    stats = stats.replace('style="opacity:0;visibility:hidden"', "", 1)
    return stats


# --------------------------------------------------------------------------- #
# 6. shared chrome (header / footer) for every page
# --------------------------------------------------------------------------- #

LOGO_SVG = ('<svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" '
            'class="h-7 w-7 text-white sm:h-8 sm:w-8" aria-hidden="true">'
            '<path d="M10 8V36" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>'
            '<path d="M10 22H22" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path>'
            '<path d="M32 10C24 10 22 16 22 22C22 28 24 34 32 34C38 34 40 30 40 26C40 22 36 22 22 22" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg>')

NAV_LINKS = [
    ("/interviews", "Interviews"),
    ("/resume", "Resume builder"),
    ("/pricing", "Pricing"),
    ("/about", "About"),
    ("/contact", "Contact"),
]


def header_html() -> str:
    nav = "".join(
        f'<a class="hg-nav-link text-meta text-[var(--hg-dim)] transition-colors hover:text-[var(--hg-ink)]" href="{href}">{label}</a>'
        for href, label in NAV_LINKS)
    mobile = "".join(
        f'<a class="hg-mnav-link text-lg font-medium text-[var(--hg-ink)]" href="{href}">{label}</a>'
        for href, label in NAV_LINKS)
    return f'''<header class="site-header fixed inset-x-0 top-0 z-40">
  <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-3 sm:px-10 sm:py-4 lg:px-16 lg:py-5">
    <div class="flex items-center">
      <a class="site-header-brand flex items-center gap-2.5" href="/" aria-label="{BRAND} home">{LOGO_SVG}<span class="select-none text-xl font-semibold tracking-tight text-white sm:text-2xl">hireox</span></a>
    </div>
    <nav aria-label="Primary" class="hidden items-center gap-8 lg:flex">{nav}</nav>
    <div class="flex items-center justify-end gap-3 sm:gap-4">
      <a class="hidden text-meta text-[var(--hg-dim)] transition-colors hover:text-[var(--hg-ink)] sm:inline" href="/sign-in">Sign in</a>
      <a class="hg-home-cta inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium rounded-full bg-[var(--hg-paper)] text-[var(--hg-paper-ink)] hover:bg-white active:scale-[0.98]" href="/signup">Get started</a>
      <button type="button" class="hg-icon-btn grid h-10 w-10 place-items-center rounded-full border border-[var(--hg-line-strong)] text-[var(--hg-dim)] transition-colors hover:border-[var(--hg-dim)] hover:text-[var(--hg-ink)] lg:hidden" data-mnav-toggle aria-expanded="false" aria-controls="hg-mnav" aria-label="Open menu">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16"></path><path d="M4 12h16"></path><path d="M4 18h16"></path></svg>
      </button>
    </div>
  </div>
  <div id="hg-mnav" class="hg-mnav lg:hidden" hidden>
    <div class="mx-4 mb-3 rounded-2xl border border-[var(--hg-line)] bg-[var(--home-card)] p-3 sm:mx-10 sm:p-5">{mobile}</div>
  </div>
</header>'''


def footer_html() -> str:
    def col(title, items):
        lis = "".join(
            f'<li><a class="text-meta text-[var(--hg-dim)] transition-colors hover:text-[var(--hg-ink)]" href="{href}">{label}</a></li>'
            for href, label in items)
        return f'<div class="md:w-max"><h3 class="text-eyebrow uppercase text-[var(--hg-faint)]">{title}</h3><ul class="mt-5 space-y-3">{lis}</ul></div>'

    socials = [("https://www.linkedin.com/company/hireox", "LinkedIn"),
               ("https://x.com/Hireox", "X"),
               ("https://www.youtube.com/@Hireox", "YouTube")]
    soc = "".join(
        f'<li><a href="{href}" target="_blank" rel="noopener noreferrer" aria-label="{label}" '
        f'class="grid h-9 w-9 place-items-center rounded-full border border-[var(--hg-line-strong)] text-[var(--hg-dim)] transition-colors hover:border-[var(--hg-dim)] hover:text-[var(--hg-ink)]">{label[0]}</a></li>'
        for href, label in socials)

    return f'''<footer class="hg-site-foot relative overflow-hidden border-t border-[var(--hg-line)]">
  <div class="mx-auto max-w-[1180px] px-5 pt-12 sm:px-10">
    <div class="grid grid-cols-2 gap-x-6 gap-y-10 md:flex md:justify-between md:gap-12">
      <div class="col-span-2 grid max-w-sm content-start gap-5">
        <div class="flex items-center gap-2.5">{LOGO_SVG.replace("text-white", "text-[var(--hg-ink)]")}<span class="text-xl font-semibold tracking-tight text-[var(--hg-ink)]">hireox</span></div>
        <p class="text-meta text-[var(--hg-dim)]">The resume that gets you shortlisted, and the interview that gets you hired, both with Sara.</p>
        <p class="text-eyebrow uppercase text-[var(--hg-faint)]">{TAGLINE}</p>
        <ul class="flex items-center gap-2" aria-label="{BRAND} elsewhere">{soc}</ul>
      </div>
      {col("Interviews", [("/interviews/resume", "Resume interview"), ("/interviews/behavioral", "Behavioral"), ("/interviews/dsa", "DSA"), ("/interviews/fundamentals", "CS fundamentals"), ("/interviews/guesstimate", "Guesstimate"), ("/interviews/maang", "MAANG"), ("/interviews/puzzles", "Puzzles")])}
      {col("Product", [("/resume", "Resume builder"), ("/interviews", "Mock interviews"), ("/pricing", "Pricing")])}
      {col("Company", [("/about", "About"), ("/contact", "Contact")])}
      {col("Legal", [("/privacy", "Privacy"), ("/terms", "Terms"), ("/sitemap.xml", "Sitemap")])}
    </div>
    <div class="mt-10 flex flex-col gap-3 border-t border-[var(--hg-line)] pt-7 text-meta text-[var(--hg-faint)] sm:flex-row sm:items-center sm:justify-between">
      <span>&copy; 2026 {BRAND}.</span>
      <a href="mailto:{SUPPORT_EMAIL}" class="transition-colors hover:text-[var(--hg-dim)]">{SUPPORT_EMAIL}</a>
    </div>
  </div>
  <span aria-hidden="true" class="hg-site-wordmark mt-8">hireox</span>
</footer>'''


# --------------------------------------------------------------------------- #
# 7. homepage assembly
# --------------------------------------------------------------------------- #

def build_home(src: str, css_links: str) -> str:
    hero = rebrand(get_hero(src))
    deck = rebrand(get_deck(src))
    voices = rebrand(get_voices(src))
    stats = rebrand(fix_recognized_by(get_stats(src)))
    close = rebrand(get_close(src))

    sara_story = f'''
      <h2 class="hg-section-title font-serif font-normal leading-[1.06] tracking-[-0.022em] text-[var(--hg-ink)] text-balance">
        Sara helps you build the resume<br>
        <em class="italic text-[var(--hg-dim)]">recruiters stop scrolling for.</em>
      </h2>
      <h2 class="hg-section-title font-serif font-normal leading-[1.06] tracking-[-0.022em] text-[var(--hg-ink)] text-balance mt-20">
        Sara then asks you the questions<br>
        <em class="italic text-[var(--hg-dim)]">they&rsquo;re going to ask.</em>
      </h2>
      <h2 class="hg-section-title font-serif font-normal leading-[1.06] tracking-[-0.022em] text-[var(--hg-ink)] text-balance mt-20">
        Sara then scores you,<br>
        <em class="italic text-[var(--hg-dim)]">on everything you said.</em>
      </h2>'''

    doc = f"""<!DOCTYPE html>
<html lang="en" class="{HTML_CLASS}">
<head>
<meta charSet="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#000000" />
<title>{TITLE}</title>
<meta name="description" content="{DESC}" />
<link rel="canonical" href="{SITE_URL}" />
<meta property="og:title" content="{TITLE}" />
<meta property="og:description" content="{DESC}" />
<meta property="og:url" content="{SITE_URL}" />
<meta property="og:site_name" content="{BRAND}" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{TITLE}" />
<meta name="twitter:description" content="{DESC}" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
{css_links}
<link rel="stylesheet" href="/assets/hireox.css" />
</head>
<body class="antialiased">
{jsonld()}
{header_html()}
<main class="hg-home relative w-full bg-[var(--hg-ground)] text-[var(--hg-ink)]">
  <div aria-hidden="true" class="pointer-events-none fixed inset-0 z-[1]">
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]"></div>
    <div class="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 to-transparent"></div>
  </div>
  <div class="relative z-[2]">
    <section id="home-hero" aria-label="{BRAND}" class="hg-hero relative flex items-center justify-center overflow-hidden px-6 text-center">
      <div class="relative z-10 w-full max-w-[1000px]">
        {hero}
      </div>
    </section>

    <section id="home-rounds" aria-labelledby="home-rounds-title" class="hg-band relative px-5 py-24 sm:px-10">
      <div class="mx-auto max-w-[1180px]">
        <p class="text-eyebrow uppercase text-[var(--hg-faint)]">Interviews</p>
        <h2 id="home-rounds-title" class="hg-section-title mt-5 font-serif font-normal leading-[1.06] tracking-[-0.024em] text-[var(--hg-ink)] text-balance">
          Draw your next round.
        </h2>
        <div class="hg-deck mt-14" role="list" aria-label="The six rounds">
          {deck}
        </div>
      </div>
    </section>

    <section id="home-sara" class="hg-band relative px-5 py-24 sm:px-10">
      <div class="mx-auto max-w-[1180px]">{sara_story}</div>
    </section>

    <section id="home-report" class="hg-band relative px-5 py-24 sm:px-10">
      <div class="mx-auto max-w-[1180px]">
        <h2 class="hg-section-title font-serif font-normal leading-[1.06] tracking-[-0.022em] text-[var(--hg-ink)] text-balance">
          This is the report you get<br>
          <em class="italic text-[var(--hg-dim)]">after your interview.</em>
        </h2>
        <div class="hg-report-panel mt-14">
          <svg class="hg-report-ring" viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="88" pathLength="1" class="hg-home-report-ring"></circle>
          </svg>
          <div class="hg-report-copy">
            <p class="hg-report-eyebrow">Sample report</p>
            <p class="hg-report-text">Every session ends with a scored breakdown, a full transcript and specific feedback on what to fix. The live report viewer runs inside the interactive product.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="home-closing" aria-label="What candidates say, and the numbers" class="hg-band relative px-5 py-24 sm:px-10">
      <div class="mx-auto max-w-[1440px]">
        <h2 id="home-voices" class="hg-section-title mx-auto grid max-w-[60rem] text-center font-serif font-normal text-[length:var(--home-close-title)] leading-[1.02] tracking-[-0.028em] text-[var(--hg-ink)] text-balance">
          Said by the people<br>
          <em class="italic text-[var(--hg-dim)]">who got the badge.</em>
        </h2>
        <div id="hg-voices-grid" class="hg-voices-grid mx-auto mt-16 max-w-[1180px]">
          {voices}
        </div>
        <div class="mx-auto mt-24 max-w-[1180px]">{stats}</div>
      </div>
    </section>

    {close}

    {footer_html()}
  </div>
</main>
<script src="/assets/hireox.js" defer></script>
</body>
</html>
"""
    return doc


def jsonld() -> str:
    return f'''<script type="application/ld+json">
{{"@context":"https://schema.org","@graph":[
{{"@type":"Organization","@id":"{SITE_URL}/#organization","name":"{BRAND}","url":"{SITE_URL}",
"description":"{BRAND} is modern hiring and recruitment technology. Practise role-specific voice mock interviews with Sara and build a resume that gets you shortlisted.","email":"{SUPPORT_EMAIL}","sameAs":["https://www.linkedin.com/company/hireox","https://x.com/Hireox","https://www.youtube.com/@Hireox"]}},
{{"@type":"WebSite","@id":"{SITE_URL}/#website","url":"{SITE_URL}","name":"{BRAND}","inLanguage":"en","publisher":{{"@id":"{SITE_URL}/#organization"}}}},
{{"@type":"WebPage","@id":"{SITE_URL}#webpage","url":"{SITE_URL}","name":"{TITLE}","description":"{DESC}","isPartOf":{{"@id":"{SITE_URL}/#website"}}}}]}}
</script>'''


# --------------------------------------------------------------------------- #
# 8. sub pages
# --------------------------------------------------------------------------- #

def page(title: str, desc: str, path: str, body: str, css_links: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="en" class="{HTML_CLASS}">
<head>
<meta charSet="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#000000" />
<title>{title} | {BRAND}</title>
<meta name="description" content="{desc}" />
<link rel="canonical" href="{SITE_URL}{path}" />
<meta property="og:title" content="{title} | {BRAND}" />
<meta property="og:description" content="{desc}" />
<meta property="og:url" content="{SITE_URL}{path}" />
<meta property="og:site_name" content="{BRAND}" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
{css_links}
<link rel="stylesheet" href="/assets/hireox.css" />
</head>
<body class="antialiased">
{jsonld()}
{header_html()}
<main class="hg-app relative w-full">
{body}
</main>
{footer_html()}
<script src="/assets/hireox.js" defer></script>
</body>
</html>
"""


def page_shell(eyebrow: str, heading: str, lead: str, body: str = "") -> str:
    return f'''<section class="hg-page-hero">
  <p class="text-eyebrow uppercase">{eyebrow}</p>
  <h1>{heading}</h1>
  <p class="lead">{lead}</p>
</section>
<section class="hg-page-body">{body}</section>'''


def build_pages(css_links: str) -> dict[str, str]:
    pages: dict[str, str] = {}

    def cards(items):
        return '<div class="hg-panel-grid">' + "".join(
            f'<article class="hg-panel"><h3 class="hg-panel-title">{t}</h3><p class="hg-panel-text">{d}</p></article>'
            for t, d in items) + "</div>"

    pages["about.html"] = page(
        "About", f"About {BRAND} — modern hiring and recruitment technology.",
        "/about",
        page_shell("About", f"{BRAND} is {TAGLINE}",
                   f"{BRAND} brings resume editing and voice mock interviews into one place. "
                   "You build the resume that gets you shortlisted, then practise the interview with Sara until it feels routine.",
                   cards([
                       ("Practice that compounds", "Role-specific rounds — MAANG, DSA, resume, CS fundamentals, guesstimates and puzzles."),
                       ("A real interviewer", "Sara listens, follows up on what you actually said, and never reads from a script."),
                       ("A report you can act on", "Every session ends with a scored breakdown, a transcript and specific feedback."),
                   ])), css_links)

    pages["pricing.html"] = page(
        "Pricing", f"{BRAND} pricing — plans for resume building and mock interviews.",
        "/pricing",
        page_shell("Pricing", "Simple plans, no surprises.",
                   "Start free with a mock interview and a resume draft. Upgrade when you are ready to go deeper.",
                   cards([
                       ("Free", "One resume draft and one voice mock interview, with a full sample report."),
                       ("Pro", "Unlimited resume edits and every interview round, billed monthly."),
                       ("Teams", "Cohort pricing for universities, bootcamps and hiring teams."),
                   ])), css_links)

    pages["interviews.html"] = page(
        "Mock interviews", "Voice mock interviews with Sara across six interview rounds.",
        "/interviews",
        page_shell("Mock interviews", "Draw your next round.",
                   "Pick a round, talk out loud for 15–45 minutes, and get a scored report at the end.",
                   cards([
                       ("MAANG", "A big-tech screen: your resume, then a live coding problem. 45 min."),
                       ("DSA", "Data structures and algorithms, coded live. 20–45 min."),
                       ("Resume", "Every question comes from your own resume. 20 min."),
                       ("CS Fundamentals", "Networks, operating systems, databases and OOP. 15–45 min."),
                       ("Guesstimate", "Size a market out loud, assumption by assumption. 15–30 min."),
                       ("Puzzles", "Classic logic puzzles, reasoned out loud. 20 min."),
                   ])), css_links)

    round_labels = {
        "maang": ("MAANG interview", "A big-tech screen: your resume, then a live coding problem."),
        "dsa": ("DSA interview", "Data structures and algorithms, coded live."),
        "resume": ("Resume interview", "Every question comes from your own resume."),
        "behavioral": ("Behavioral interview", "Stories, ownership and how you work with people."),
        "fundamentals": ("CS fundamentals", "Networks, operating systems, databases and OOP."),
        "guesstimate": ("Guesstimate", "Size a market out loud, assumption by assumption."),
        "puzzles": ("Puzzles", "Classic logic puzzles, reasoned out loud."),
    }
    for slug, (label, lead) in round_labels.items():
        pages[f"interviews/{slug}.html"] = page(
            label, f"{label} — a voice mock interview with Sara.",
            f"/interviews/{slug}",
            page_shell("Interviews", label,
                       lead + " Talk out loud, get a scored report at the end.",
                       f'''<div class="hg-cta-row">
                         <a class="hg-btn hg-btn-primary" href="/sign-in">Sign in to start<span class="hg-btn-arrow">&rarr;</span></a>
                         <a class="hg-btn hg-btn-ghost" href="/interviews">All six rounds</a>
                       </div>'''), css_links)

    pages["resume.html"] = page(
        "Resume builder", f"Build a resume with {BRAND} that gets you shortlisted.",
        "/resume",
        page_shell("Product", "The resume recruiters stop scrolling for.",
                   "Sara rewrites your project bullets around what you achieved, then turns the result into the questions you will be asked.",
                   f'''<div class="hg-cta-row">
                     <a class="hg-btn hg-btn-primary" href="/sign-in">Sign in to build<span class="hg-btn-arrow">&rarr;</span></a>
                     <a class="hg-btn hg-btn-ghost" href="/interviews">Practise the interview</a>
                   </div>'''), css_links)

    pages["contact.html"] = page(
        "Contact", f"Contact the {BRAND} team.", "/contact",
        page_shell("Company", "Talk to us.",
                   f"Email {SUPPORT_EMAIL} or leave a note below.",
                   f'''<form class="hg-form" data-hg-form novalidate>
                     <label class="hg-field"><span>Name</span><input type="text" name="name" required autocomplete="name" /></label>
                     <label class="hg-field"><span>Email</span><input type="email" name="email" required autocomplete="email" /></label>
                     <label class="hg-field"><span>Message</span><textarea name="message" rows="5" required></textarea></label>
                     <button class="hg-btn hg-btn-primary" type="submit">Send message</button>
                     <p class="hg-form-note" role="status" data-hg-form-note hidden></p>
                   </form>'''), css_links)

    pages["privacy.html"] = page(
        "Privacy", f"{BRAND} privacy notice.", "/privacy",
        page_shell("Legal", "We only keep what the product needs.",
                   "This is a reconstructed static build. It runs entirely on your machine: no analytics, no third-party scripts, and no data leaves the browser.",
                   cards([
                       ("What we collect", "Nothing. This build performs no network requests beyond serving its own local files."),
                       ("Third parties", "No tracking, advertising or authentication scripts are loaded."),
                       ("Questions", f"Write to {SUPPORT_EMAIL}."),
                   ])), css_links)

    pages["terms.html"] = page(
        "Terms", f"{BRAND} terms of use.", "/terms",
        page_shell("Legal", "Use it, break it, learn from it.",
                   "This is a reconstruction of a captured website provided for study. Content and trademarks belong to their respective owners.",
                   cards([
                       ("Local use", "The build is intended to be run and inspected locally."),
                       ("No warranty", "It is provided as-is, without warranty of any kind."),
                       ("Contact", f"Write to {SUPPORT_EMAIL}."),
                   ])), css_links)

    for slug, label in (("sign-in", "Sign in"), ("login", "Log in")):
        pages[f"{slug}.html"] = page(
            label, f"{label} to {BRAND}.", f"/{slug}",
            page_shell("Account", label,
                       "Authentication is not part of this static reconstruction, so there is no live account backend to sign in to.",
                       f'''<div class="hg-notice">
                         <p>This deployment is a local, offline reconstruction. There is no authentication service configured, so no sign-in is performed and no credentials are stored.</p>
                         <p class="mt-4"><a class="hg-btn hg-btn-primary" href="/resume">Continue to the resume builder<span class="hg-btn-arrow">&rarr;</span></a></p>
                       </div>'''), css_links)

    pages["signup.html"] = page(
        "Get started", f"Get started with {BRAND}.", "/signup",
        page_shell("Account", "Get started.",
                   "Create a free account to build a resume and start a mock interview.",
                   f'''<form class="hg-form" data-hg-form novalidate>
                     <label class="hg-field"><span>Name</span><input type="text" name="name" required autocomplete="name" /></label>
                     <label class="hg-field"><span>Work email</span><input type="email" name="email" required autocomplete="email" /></label>
                     <button class="hg-btn hg-btn-primary" type="submit">Create account</button>
                     <p class="hg-form-note" role="status" data-hg-form-note hidden></p>
                   </form>'''), css_links)

    return pages


# --------------------------------------------------------------------------- #
# 9. icons / sitemap
# --------------------------------------------------------------------------- #

FAVICON_SVG = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none">
<rect width="44" height="44" rx="10" fill="#08080a"/>
<path d="M10 8V36" stroke="#f3f0e8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10 22H22" stroke="#f3f0e8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M32 10C24 10 22 16 22 22C22 28 24 34 32 34C38 34 40 30 40 26C40 22 36 22 22 22" stroke="#f3f0e8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>'''

ROUTES = ["/", "/about", "/pricing", "/interviews", "/resume", "/contact",
          "/privacy", "/terms", "/sign-in", "/login", "/signup",
          "/interviews/maang", "/interviews/dsa", "/interviews/resume",
          "/interviews/behavioral", "/interviews/fundamentals",
          "/interviews/guesstimate", "/interviews/puzzles"]


def sitemap() -> str:
    urls = "".join(
        f"  <url><loc>{SITE_URL}{r}</loc><changefreq>weekly</changefreq></url>\n"
        for r in ROUTES)
    return ('<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            f"{urls}</urlset>\n")


# --------------------------------------------------------------------------- #
# 10. custom stylesheet / script (the parts the capture never had in CSS/JS)
# --------------------------------------------------------------------------- #

EXTRA_CSS = r"""/* =========================================================================
   Hireox reconstruction — layout helpers.
   These rules reproduce the *behaviour* of the original client-side runtime
   (scroll story, hanging cards, deck fan) as plain responsive flow layout.
   Visual styling itself comes from the original Next/Tailwind bundles.
   ========================================================================= */

:root { --hg-column: 1180px }
html { scroll-behavior: smooth }
body {
  background: var(--hg-ground);
  color: var(--hg-ink);
  font-family: var(--font-sans), ui-sans-serif, system-ui, -apple-system, sans-serif;
}

/* ---- header ------------------------------------------------------------ */
.site-header { background: transparent; transition: background-color .35s var(--hg-ease), backdrop-filter .35s var(--hg-ease) }
.site-header[data-scrolled] {
  background: color-mix(in oklab, var(--hg-ground) 82%, transparent);
  -webkit-backdrop-filter: blur(14px) saturate(150%);
  backdrop-filter: blur(14px) saturate(150%);
}
.hg-nav-link { position: relative }
.hg-icon-btn { cursor: pointer }
.hg-mnav { position: absolute; left: 0; right: 0; top: 100% }
.hg-mnav[hidden] { display: none }
.hg-mnav-link { border-bottom: 1px solid var(--hg-line); text-decoration: none }
.hg-mnav-link:last-child { border-bottom: 0 }

/* ---- hero -------------------------------------------------------------- */
.hg-hero {
  min-height: 100svh;
  padding-top: clamp(96px, 14vh, 168px);
  padding-bottom: clamp(64px, 10vh, 120px);
}
.hg-hero h1 { margin: 0 }

/* ---- bands ------------------------------------------------------------- */
.hg-band { border-top: 1px solid var(--hg-line) }
#home-hero { border-top: 0 }
.hg-section-title { font-size: clamp(32px, 4.6vw, 62px) }

/* ---- deck (the six rounds) --------------------------------------------- */
.hg-deck {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px;
  --cw: clamp(146px, 38vw, 238px);
}
.hg-deck-slot {
  position: relative;
  display: block;
  flex: 0 0 auto;
  width: var(--cw);
  height: calc(var(--cw) * 1.4286);
  text-decoration: none;
  outline: none;
}
.hg-deck-slot .hg-card-lift { position: absolute; inset: 0 }
.hg-deck-slot:hover .hg-card-lift,
.hg-deck-slot:focus-visible .hg-card-lift {
  transform: translateY(calc(var(--cw) * -.15)) scale(1.045);
  filter: drop-shadow(0 30px 32px rgb(0 0 0 / .7));
}
.hg-deck-slot:hover .hg-card:before,
.hg-deck-slot:focus-visible .hg-card:before { opacity: 1 }
.hg-deck-slot:hover .hg-card:after,
.hg-deck-slot:focus-visible .hg-card:after { animation: hg-card-sheen 1.6s var(--hg-ease-cross) both }

/* ---- voices (flip cards) ----------------------------------------------- */
.hg-voices-grid {
  display: grid;
  gap: 26px;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
}
.hg-voice-card { position: relative; aspect-ratio: 3 / 4; perspective: 1200px }
.hg-voice-flip {
  transition: transform .62s var(--hg-ease);
  transform-style: preserve-3d;
}
.hg-voice-card:hover .hg-voice-flip,
.hg-voice-card:focus-within .hg-voice-flip { transform: rotateY(180deg) }
.hg-voice-face {
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
}
.hg-voice-back { transform: rotateY(180deg) }
.hg-voice-card img { max-width: 100% }
.hg-voice-card a { text-decoration: none }

/* ---- sample report panel ----------------------------------------------- */
.hg-report-panel {
  position: relative;
  display: grid;
  place-items: center;
  min-height: clamp(320px, 50vh, 520px);
  padding: 44px 32px;
  border: 1px solid var(--hg-line);
  border-radius: 20px;
  text-align: center;
  overflow: hidden;
  background:
    radial-gradient(120% 90% at 50% -10%, color-mix(in oklab, var(--hg-signal) 12%, transparent), transparent 62%),
    linear-gradient(180deg, var(--hg-card), var(--hg-ground));
}
.hg-report-ring { position: absolute; width: clamp(220px, 34vh, 380px); height: auto; opacity: .5 }
.hg-report-copy { position: relative; max-width: 52ch }
.hg-report-eyebrow { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--hg-faint) }
.hg-report-text { margin-top: 14px; color: var(--hg-dim); line-height: 1.6 }

/* ---- sub-page shell ---------------------------------------------------- */
.hg-app { min-height: 100svh; display: flex; flex-direction: column }
.hg-app > .hg-page-body { flex: 1 }
.hg-page-hero {
  margin: 0 auto;
  max-width: var(--hg-column);
  padding: clamp(140px, 20vh, 220px) 1.5rem 0;
}
.hg-page-hero .text-eyebrow { color: var(--hg-faint) }
.hg-page-hero h1 {
  margin: 1.5rem 0 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(38px, 6vw, 76px);
  line-height: 1.05;
  letter-spacing: -0.028em;
  color: var(--hg-ink);
}
.hg-page-hero .lead {
  margin: 1.5rem 0 0;
  max-width: 62ch;
  font-size: 17px;
  line-height: 1.6;
  color: var(--hg-dim);
}
.hg-page-body {
  margin: 0 auto;
  max-width: var(--hg-column);
  padding: clamp(48px, 8vh, 96px) 1.5rem clamp(96px, 14vh, 150px);
}
.hg-panel-grid { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)) }
.hg-panel { border: 1px solid var(--hg-line); border-radius: 16px; background: var(--hg-card); padding: 28px }
.hg-panel-title { font-family: var(--font-serif); font-size: 22px; font-weight: 400; color: var(--hg-ink) }
.hg-panel-text { margin-top: 10px; font-size: 15px; line-height: 1.6; color: var(--hg-dim) }
.hg-cta-row { display: flex; flex-wrap: wrap; gap: 12px }
.hg-notice { max-width: 640px; border: 1px solid var(--hg-line-strong); border-radius: 16px; background: var(--hg-card); padding: 24px; color: var(--hg-dim) }

/* ---- buttons / forms --------------------------------------------------- */
.hg-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  height: 48px; padding: 0 22px; border: 1px solid transparent; border-radius: 9999px;
  font: inherit; font-size: 15px; font-weight: 500; line-height: 1;
  text-decoration: none; cursor: pointer;
  transition: background-color .16s var(--hg-ease), border-color .16s var(--hg-ease), transform .16s var(--hg-ease);
}
.hg-btn:active { transform: scale(.98) }
.hg-btn-primary { background: var(--hg-paper); color: var(--hg-paper-ink) }
.hg-btn-primary:hover { background: #fff }
.hg-btn-ghost { background: var(--hg-glass-flat-bg); border-color: var(--hg-line-strong); color: var(--hg-ink) }
.hg-btn-ghost:hover { border-color: var(--hg-dim) }
.hg-btn-arrow { transition: transform .4s var(--hg-ease) }
.hg-btn:hover .hg-btn-arrow { transform: translateX(3px) }
.hg-form { display: grid; gap: 18px; max-width: 520px }
.hg-field { display: grid; gap: 8px }
.hg-field > span { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--hg-faint) }
.hg-field input, .hg-field textarea {
  width: 100%; padding: 14px 16px; border: 1px solid var(--hg-line-strong); border-radius: 12px;
  background: var(--hg-card); color: var(--hg-ink); font: inherit; font-size: 15px;
}
.hg-field input:focus, .hg-field textarea:focus { outline: 2px solid var(--hg-signal); outline-offset: 2px }
.hg-form-note { margin: 0; font-size: 14px; color: var(--hg-dim) }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto }
  .hg-voice-flip { transition: none }
}
"""

EXTRA_JS = r"""(function () {
  "use strict";
  var d = document;

  /* ---- header: solid background once scrolled ------------------------- */
  var header = d.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 24) header.setAttribute("data-scrolled", "");
      else header.removeAttribute("data-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- mobile navigation ---------------------------------------------- */
  var toggle = d.querySelector("[data-mnav-toggle]");
  var mnav = d.getElementById("hg-mnav");
  if (toggle && mnav) {
    var setOpen = function (open) {
      mnav.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () { setOpen(mnav.hidden); });
    mnav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && !mnav.hidden) setOpen(false); });
  }

  /* ---- mark the current section in the navigation --------------------- */
  var path = location.pathname.replace(/index\.html$/, "");
  Array.prototype.forEach.call(d.querySelectorAll(".hg-nav-link, .hg-mnav-link"), function (a) {
    var href = a.getAttribute("href");
    if (!href || href === "/") return;
    if (path === href || path.indexOf(href + "/") === 0) a.setAttribute("aria-current", "page");
  });

  /* ---- forms: honest local handling (no backend exists) --------------- */
  Array.prototype.forEach.call(d.querySelectorAll("form[data-hg-form]"), function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector("[data-hg-form-note]");
      if (!note) return;
      note.hidden = false;
      note.textContent =
        "This static reconstruction has no backend connected, so nothing was sent. " +
        "Write to support@hireox.in instead.";
    });
  });
})();
"""


# --------------------------------------------------------------------------- #
# 11. main
# --------------------------------------------------------------------------- #

def main() -> int:
    if not SRC.exists():
        raise SystemExit(f"missing source {SRC}")

    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(SRC, OUT)

    for stale in ("favicon.ico",):
        p = OUT / stale
        if p.exists():
            p.unlink()

    pruned = prune(OUT)

    css_fixed = 0
    for css in (OUT / "_next" / "static" / "css").glob("*.css"):
        css_fixed += repair_css(css)
    js_fixed = repair_js_tree(OUT)

    order = ["a437bd00b9686b7b", "f3e97fb43d097b1a", "16ce354fb5e0e24e",
             "725363ff994d8449", "c36cb433d482680a", "1e3ea6da121418b2",
             "f5c8609d36e8f053", "2fc8d194df6dceb7", "5911be65f9d9b966",
             "ba8b09fcf1b51de7"]
    have = {p.stem for p in (OUT / "_next" / "static" / "css").glob("*.css")}
    css_links = "\n".join(
        f'<link rel="stylesheet" href="/_next/static/css/{name}.css" />'
        for name in order if name in have)

    src_html = read(SRC / "index.html")
    write(OUT / "index.html", build_home(src_html, css_links))

    pages = build_pages(css_links)
    for name, html in pages.items():
        write(OUT / name, html)

    # remove the empty RSC route stubs now superseded by the real pages
    for stub in ("features.html", "sign-in.html"):
        p = OUT / stub
        if p.exists():
            p.unlink()

    write(OUT / "favicon.svg", FAVICON_SVG)
    write(OUT / "sitemap.xml", sitemap())
    write(OUT / "robots.txt", f"User-agent: *\nAllow: /\nSitemap: {SITE_URL}/sitemap.xml\n")
    write(OUT / "assets" / "hireox.css", EXTRA_CSS)
    write(OUT / "assets" / "hireox.js", EXTRA_JS)

    offenders = []
    for p in OUT.rglob("*"):
        if p.suffix.lower() in {".html", ".css", ".js", ".json", ".xml", ".txt", ".svg"}:
            try:
                txt = p.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                continue
            if "hiregram" in txt.lower():
                offenders.append(("brand", str(p.relative_to(OUT))))
            for host in audit_external(txt):
                offenders.append((f"external:{host}", str(p.relative_to(OUT))))
            if p.suffix.lower() == ".html":
                for pat in ("window.open", "location.replace", "location.href",
                            'http-equiv="refresh"'):
                    if pat in txt:
                        offenders.append((f"redirect:{pat}", str(p.relative_to(OUT))))

    print(f"dead trees pruned : {pruned}")
    print(f"css escapes fixed : {css_fixed}")
    print(f"js bundles fixed  : {js_fixed}")
    print(f"pages generated   : {1 + len(pages)}")
    if offenders:
        print("AUDIT FINDINGS:")
        for kind, f in sorted(set(offenders)):
            print(f"  [{kind}] {f}")
    else:
        print("audit             : clean")
    return 0


if __name__ == "__main__":
    sys.exit(main())
