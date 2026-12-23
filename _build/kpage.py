"""Shared pieces for generated Korea this week pages (korea/*.html): head, CSS, top links and footer are copied
from korea/trip-planner.html so new pages look the same. Used by make-know.py and make-kplaces.py."""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
K = ROOT / "korea"
_tp = (K / "trip-planner.html").read_text()
CSS = _tp[_tp.index("<style>") + 7:_tp.index("</style>")]
HEAD_REST = _tp[_tp.index("</style>"):_tp.index("<main>") + 6]
# noindex pages carry no ad code (2026-12-21, AdSense low-value review)
NOAD_REST = re.sub(r'<script async src="https://pagead2\.googlesyndication\.com[^>]*></script>\n?', "", HEAD_REST)
NAV = re.search(r'<p class="mut"><a href="\./">← Korea this week map</a>.*?</p>', _tp).group(0)
BK = re.search(r'<div class="card bk">.*?</div>', _tp).group(0)
FOOT = re.sub(r'<script src="(kclimate|trip-planner)\.js"></script>\s*', "", _tp[_tp.index("</main>") + 7:])


def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def head(title, desc, url, crumb, extra_css="", ldtype="WebPage", noindex=False):
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": ldtype, "name": title.split(" | ")[0][:110], "description": desc, "url": url, "inLanguage": "en",
         "isPartOf": {"@type": "WebSite", "name": "NavalTool", "url": "https://navaltool.com/"}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "NavalTool", "item": "https://navaltool.com/"},
            {"@type": "ListItem", "position": 2, "name": "Korea this week", "item": "https://navaltool.com/korea/"}] + crumb}]}
    return (f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<title>{esc(title)}</title>\n<meta name="description" content="{esc(desc)}">\n<link rel="canonical" href="{url}">\n'
            + ('<meta name="robots" content="noindex, follow">\n' if noindex else '') +
            f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n'
            f'<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{url}"><meta property="og:type" content="website">\n'
            '<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">\n'
            f'<style>{CSS}{extra_css}{NOAD_REST if noindex else HEAD_REST}\n')
