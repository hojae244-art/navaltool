#!/usr/bin/env python3
"""Daily "What Korea is talking about" draft.

Reads Google Trends daily trending searches for South Korea (public RSS) and writes
site/data/trends.json with up to 5 items: Korean term, approximate searches, related
news headlines/links, and an English "why" line that a person reviews before it goes live.

Usage:  python fetch_trends.py            # live
        python fetch_trends.py --sample   # offline, uses fixtures/trends_sample.xml
"""
import datetime as dt
import json
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "korea" / "data" / "trends.json"
RSS = "https://trends.google.com/trending/rss?geo=KR"
KST = dt.timezone(dt.timedelta(hours=9))
MAX_ITEMS = 5


def local(tag):
    return tag.rsplit("}", 1)[-1]


def child(el, name):
    for c in el:
        if local(c.tag) == name:
            return c
    return None


def text(el, name):
    c = child(el, name)
    return (c.text or "").strip() if c is not None and c.text else ""


def parse(xml_bytes):
    root = ET.fromstring(xml_bytes)
    items = []
    for it in root.iter():
        if local(it.tag) != "item":
            continue
        news = []
        for n in it:
            if local(n.tag) == "news_item":
                url = text(n, "news_item_url")
                if url.startswith("http"):
                    news.append({"title": text(n, "news_item_title"), "url": url,
                                 "source": text(n, "news_item_source")})
        items.append({"term": text(it, "title"), "traffic": text(it, "approx_traffic"),
                      "news": news[:3], "why": ""})
    return items


GEMINI = "https://generativelanguage.googleapis.com/v1beta"


def http_json(url, body=None):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode("utf-8"))


def pick_model(key):
    """Use GEMINI_MODEL if set, else the newest general Flash model this key can call."""
    if os.environ.get("GEMINI_MODEL"):
        return os.environ["GEMINI_MODEL"]
    models = http_json(f"{GEMINI}/models?pageSize=200&key={key}").get("models", [])
    def ok(m):
        n = m.get("name", "")
        return ("generateContent" in m.get("supportedGenerationMethods", []) and "flash" in n
                and not re.search(r"lite|image|tts|live|audio|thinking|exp", n))
    def ver(m):
        v = re.search(r"gemini-(\d+(?:\.\d+)?)", m["name"])
        return ("preview" not in m["name"], float(v.group(1)) if v else 0)
    cands = sorted(filter(ok, models), key=ver, reverse=True)
    if not cands:
        raise RuntimeError("no Gemini Flash model available for this key")
    return cands[0]["name"].split("/", 1)[1]


def draft_why(items):
    """Ask Gemini for a short English title and a one-line explanation per trend.
    Skipped without GEMINI_API_KEY; a person reviews the result before it is published."""
    key = os.environ.get("GEMINI_API_KEY")
    if not key or not items:
        return items
    brief = [{"term": i["term"], "headlines": [n["title"] for n in i["news"]]} for i in items]
    prompt = ("You write for foreign visitors and expats in Korea. For each trending Korean search term below, "
              "using only the given news headlines, return a JSON array of objects with keys \"term\" (unchanged), "
              "\"title_en\" (short English name of the topic) and \"why\" (one plain English sentence, under 30 words, "
              "on why Koreans are searching it today and, if relevant, why a visitor might care) and \"korea\" "
              "(true only if the topic is about Korea itself: Korean people, companies, culture, news, weather or "
              "holidays; false for foreign sports matches, foreign celebrities or foreign news). If the headlines "
              "are not enough to tell, set \"why\" to an empty string. Do not guess facts.\n\n"
              + json.dumps(brief, ensure_ascii=False))
    try:
        model = pick_model(key)
        res = http_json(f"{GEMINI}/models/{model}:generateContent?key={key}",
                        {"contents": [{"parts": [{"text": prompt}]}],
                         "generationConfig": {"responseMimeType": "application/json", "temperature": 0.3}})
        txt = res["candidates"][0]["content"]["parts"][0]["text"]
        got = {g.get("term"): g for g in json.loads(txt) if isinstance(g, dict)}
        print("drafted with", model)
    except Exception as err:  # drafting is optional; keep the raw trends
        print("Gemini draft failed:", err)
        return items
    for i in items:
        g = got.get(i["term"]) or {}
        i["title_en"] = str(g.get("title_en", ""))[:80]
        i["why"] = str(g.get("why", ""))[:240]
        i["korea"] = g.get("korea") is not False
    # topics about Korea first; main() then drops foreign ones (e.g. European football matches)
    items.sort(key=lambda i: not i["korea"])
    return items


def main():
    if "--sample" in sys.argv:
        data = (ROOT / "fixtures" / "trends_sample.xml").read_bytes()
    else:
        req = urllib.request.Request(RSS, headers={"User-Agent": "Mozilla/5.0 (korea-this-week)"})
        with urllib.request.urlopen(req, timeout=30) as r:
            data = r.read()
    items = [i for i in parse(data) if i["term"]][:MAX_ITEMS * 3]
    items = [i for i in draft_why(items) if i.get("korea", True)][:MAX_ITEMS]
    for i in items:
        i.pop("korea", None)
    OUT.write_text(json.dumps({"date": dt.datetime.now(KST).strftime("%Y-%m-%d"),
                               "items": items}, ensure_ascii=False, indent=1), "utf-8")
    print(f"wrote {len(items)} trends -> {OUT.relative_to(ROOT.parent)}")


if __name__ == "__main__":
    main()
