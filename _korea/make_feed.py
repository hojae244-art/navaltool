"""Weekly digest for Korea this week, built from korea/data/events.json (no server, no API key).

Writes
  korea/feed.xml          RSS 2.0, one item per week (a new item from Thursday KST, older items kept unchanged)
  korea/data/digest.json  tiny file for the NavalTool home page: how many events were first seen on each date

Run after _korea/fetch_data.py. The ranking mirrors score() in korea/index.html.
"""
import datetime as dt
import html
import json
import re
import xml.etree.ElementTree as ET
from email.utils import format_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EVENTS = ROOT / "korea/data/events.json"
FEED = ROOT / "korea/feed.xml"
DIGEST = ROOT / "korea/data/digest.json"
ICS = ROOT / "korea/weekly-reminder.ics"
SITE = "https://hojae244-art.github.io/korea/"  # pages moved there 2027-01-02; the feed stays here with the data
KST = dt.timezone(dt.timedelta(hours=9))
KEEP = 8

JUNK = re.compile(r"모집|신청|접수|온라인|교실|수업|강좌|강의|독서|도서관|세미나|워크숍|워크샵|ZOOM|Zoom|설명회|공모|교육|아카데미|특강|참가자|수강|북큐레이션|청소년|초등|중·고등")
BIG = re.compile(r"DDP|동대문디자인플라자|세종문화회관|롯데월드|국립중앙박물관|국립현대미술관|예술의전당|서울시립미술관|리움|코엑스|광화문|청계천|서울숲|남산|경복궁|덕수궁|창덕궁|창경궁|명동|성수|한강|블루스퀘어|올림픽공원|서울광장|해운대|광안리|벡스코|BEXCO|영화의전당|성산|우도|동문시장|국립극장|LG아트센터|샤롯데|인사동|북촌|이태원|홍대|잠실")
CW = {"Festival": 30, "Lights": 30, "Market": 22, "Winter": 24, "Exhibition": 10, "Film": 8}
EMO = {"Lights": "💡", "Festival": "🎉", "Market": "🛍️", "Exhibition": "🖼️", "Winter": "❄️", "Film": "🎬"}


def d(s):
    return dt.date.fromisoformat(s[:10])


def junk(o):
    return o.get("src") == "seoul" and (o.get("cat") in ("Class / hands-on", "Other") or bool(JUNK.search((o.get("title_ko") or "") + " " + (o.get("place_ko") or ""))))


def score(o):
    if o.get("pop") is not None:
        return 100 + o["pop"]
    n = (45 if o.get("src") == "curated" else 0) + CW.get(o.get("cat"), 12 if o.get("src") == "kopis" else 0)
    if o.get("src") == "kto": n += 10
    if o.get("rank"): n += max(0, 20 - o["rank"])
    if BIG.search((o.get("place_ko") or "") + (o.get("title_ko") or "") + (o.get("place") or "")): n += 15
    if o.get("img"): n += 6
    if o.get("free") is True: n += 4
    if o.get("title"): n += 3
    if junk(o): n -= 40
    if (d(o["end"]) - d(o["start"])).days > 120: n -= 6
    return n


def title(o):
    return re.sub(r"^\s*\[[^\]]{1,30}\]\s*", "", o.get("title") or o.get("title_ko") or "")


def where(o):
    lat, lng = o.get("lat") or 0, o.get("lng") or 0
    if lat < 34: return "Jeju"
    if lng > 128.7 and lat < 35.5: return "Busan"
    if 37.4 < lat < 37.7 and 126.8 < lng < 127.2: return "Seoul"
    return ""


def week_item(events, today):
    # this Friday to next Thursday: the weekend first, then the working week
    wd = today.weekday()
    fri = today - dt.timedelta(days=wd - 4) if wd >= 4 else today + dt.timedelta(days=4 - wd)
    end = fri + dt.timedelta(days=6)
    live = [o for o in events if o.get("start") and o.get("end") and d(o["start"]) <= end and d(o["end"]) >= today and not junk(o)]
    live.sort(key=lambda o: (-score(o), d(o["end"])))
    top, seen = [], set()
    for o in live:
        t = title(o).lower()
        if t in seen: continue
        seen.add(t); top.append(o)
        if len(top) == 10: break
    since = (today - dt.timedelta(days=7)).isoformat()
    new = [o for o in live if o.get("fs") and o["fs"] > since and o.get("src") != "curated"]
    ending = [o for o in live if today <= d(o["end"]) <= fri + dt.timedelta(days=2) and score(o) >= 30][:5]
    fmt = lambda x: x.strftime("%-d %b")
    head = f"Korea this week: {fmt(fri)} – {fmt(end)}"

    def li(o):
        w = where(o)
        when = "until " + fmt(d(o["end"])) if d(o["start"]) <= today else "from " + fmt(d(o["start"]))
        bits = [b for b in (w, o.get("place") or o.get("place_ko"), when, "free" if o.get("free") is True else "") if b]
        return f'<li>{EMO.get(o.get("cat"), "📍")} <b>{html.escape(title(o))}</b><br><small>{html.escape(" · ".join(bits))}</small></li>'

    body = (f"<p>The 10 most popular events in Seoul, Busan and Jeju for {fmt(fri)} – {fmt(end)}, ranked the same way as the map.</p>"
            f"<ol>{''.join(li(o) for o in top)}</ol>")
    if ending:
        body += f"<p><b>Last chance this weekend:</b></p><ul>{''.join(li(o) for o in ending)}</ul>"
    if new:
        body += f'<p>🆕 <b>{len(new)} events</b> were added in the last 7 days. <a href="{SITE}?src=rss_new">See them on the map</a>.</p>'
    body += (f'<p><a href="{SITE}?src=rss">Open the map</a> for times, prices and whether you can book without a Korean phone. '
             "Always confirm dates with the organiser before you go.</p>")
    return {"guid": f"korea-week-{fri.isoformat()}", "title": head, "link": f"{SITE}?src=rss&w={fri.isoformat()}", "body": body}


def old_items():
    if not FEED.exists():
        return []
    try:
        root = ET.parse(FEED).getroot()
    except ET.ParseError:
        return []
    out = []
    for it in root.iter("item"):
        out.append({k: (it.findtext(k) or "") for k in ("guid", "title", "link", "description", "pubDate")})
    return out


def write_feed(items):
    x = lambda s: html.escape(s, quote=False)
    parts = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>',
             "<title>Korea this week (NavalTool)</title>",
             f"<link>{SITE}</link>",
             f'<atom:link href="{SITE}feed.xml" rel="self" type="application/rss+xml"/>',
             "<description>Every Friday: the most popular festivals, lights, markets and shows in Seoul, Busan and Jeju for the week ahead.</description>",
             "<language>en</language><ttl>720</ttl>"]
    for it in items:
        parts.append(f'<item><title>{x(it["title"])}</title><link>{x(it["link"])}</link><guid isPermaLink="false">{x(it["guid"])}</guid>'
                     f'<pubDate>{x(it["pubDate"])}</pubDate><description>{x(it["description"])}</description></item>')
    parts.append("</channel></rss>")
    FEED.write_text("\n".join(parts) + "\n", "utf-8")


def write_ics(today):
    """A weekly Friday-morning reminder (floating 09:00, so it follows the reader's own time zone), starting next Friday."""
    wd = today.weekday()
    fri = today + dt.timedelta(days=(4 - wd) % 7 or 7)
    f = fri.strftime("%Y%m%d")
    lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//NavalTool//Korea this week//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
             "BEGIN:VEVENT", f"UID:korea-this-week-friday-{f}@navaltool.com", f"DTSTAMP:{today.strftime('%Y%m%d')}T000000Z",
             f"DTSTART:{f}T090000", f"DTEND:{f}T091500", "RRULE:FREQ=WEEKLY;BYDAY=FR;COUNT=8",
             "SUMMARY:Korea this week: what's on this weekend",
             f"URL:{SITE}?src=ics",
             f"DESCRIPTION:Festivals\\, lights\\, markets and shows for the weekend ahead: {SITE}?src=ics\\n\\nEight Fridays\\, then it stops. Delete the event any time to stop sooner.",
             "TRANSP:TRANSPARENT",
             "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Korea this week", "TRIGGER:PT0M", "END:VALARM",
             "END:VEVENT", "END:VCALENDAR"]
    fold = lambda ln: "\r\n ".join(ln[i:i + 70] for i in range(0, len(ln), 70))
    ICS.write_text("\r\n".join(fold(ln) for ln in lines) + "\r\n", "utf-8")


def main():
    data = json.loads(EVENTS.read_text("utf-8"))
    events = data.get("events", [])
    now = dt.datetime.now(KST)
    today = now.date()

    # home page "N new since your last visit": counts per first-seen date, last 30 days
    cut = (today - dt.timedelta(days=30)).isoformat()
    lim = today + dt.timedelta(days=60)
    fs = {}
    for o in events:
        f = o.get("fs")
        if not f or f < cut or o.get("src") == "curated" or junk(o) or not o.get("start") or d(o["start"]) > lim:
            continue
        fs[f] = fs.get(f, 0) + 1
    DIGEST.write_text(json.dumps({"updated": today.isoformat(), "fs": dict(sorted(fs.items()))}, separators=(",", ":")), "utf-8")

    write_ics(today)
    items = old_items()
    cur = week_item(events, today)
    have = any(i["guid"] == cur["guid"] for i in items)
    # publish once per week from Thursday KST (or straight away if the feed is empty); never rewrite a published item
    if not have and (today.weekday() >= 3 or not items):
        items.insert(0, {"guid": cur["guid"], "title": cur["title"], "link": cur["link"], "description": cur["body"],
                         "pubDate": format_datetime(now)})
    write_feed(items[:KEEP])
    print("digest", sum(fs.values()), "new; feed items", len(items[:KEEP]), "current", cur["guid"], "published" if not have else "kept")


if __name__ == "__main__":
    main()
