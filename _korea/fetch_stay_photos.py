#!/usr/bin/env python3
"""One photo per neighborhood for korea/where-to-stay.html, from the Korea Tourism Organization's TourAPI (English service).

Only images marked KOGL Type 1 (공공누리 제1유형: reuse and change allowed with credit) are kept, so they can be resized.
Writes korea/img/stay/<slug>.jpg (max 720 px wide) and korea/data/stay-photos.json with the credit for each photo.
A photo that is already there is kept when a new one cannot be found, so a bad day of the API never empties the page.

Env: TOUR_API_KEY (data.go.kr, EngService2 activated). Run from the repo root: python _korea/fetch_stay_photos.py [--force]
Needs Pillow (pip install pillow)."""
import io, json, math, os, sys, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "_build"))
from kplaces_data import A_LIST  # noqa: E402

API = "https://apis.data.go.kr/B551011/EngService2/"
OUT_DIR = ROOT / "korea" / "img" / "stay"
OUT_JSON = ROOT / "korea" / "data" / "stay-photos.json"
CFG = json.loads((ROOT / "_korea" / "data" / "stay_photos.json").read_text("utf-8"))["areas"]
KEY = os.environ.get("TOUR_API_KEY", "")
MAX_KM = 2.5


def km(lat1, lng1, lat2, lng2):
    return math.hypot((lng2 - lng1) * 111.32 * math.cos(math.radians(lat1)), (lat2 - lat1) * 110.57)


def call(op, **params):
    q = urllib.parse.urlencode({"serviceKey": KEY, "MobileOS": "ETC", "MobileApp": "NavalToolKorea", "_type": "json", **params})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(API + op + "?" + q, timeout=30) as r:
                body = json.loads(r.read().decode("utf-8"))
            items = body.get("response", {}).get("body", {}).get("items") or {}
            items = items.get("item", []) if isinstance(items, dict) else []
            return items if isinstance(items, list) else [items]
        except Exception as e:  # network hiccup or a non-JSON error page
            print(f"  {op} failed ({e}), try {attempt + 1}/3")
            time.sleep(2 + attempt * 3)
    return []


def type1_image(it):
    """Return (url, title) of a KOGL Type 1 image for a TourAPI item, or None."""
    if it.get("firstimage") and str(it.get("cpyrhtDivCd", "")).lower() == "type1":
        return it["firstimage"], it.get("title", "")
    for im in call("detailImage2", contentId=it.get("contentid"), imageYN="Y", numOfRows=20, pageNo=1):
        if str(im.get("cpyrhtDivCd", "")).lower() == "type1" and im.get("originimgurl"):
            return im["originimgurl"], it.get("title", "")
    return None


def near(it, a):
    try:
        return km(a["lat"], a["lng"], float(it["mapy"]), float(it["mapx"])) <= MAX_KM
    except (KeyError, TypeError, ValueError):
        return False


def find(a):
    cfg = CFG.get(a["slug"], {})
    tried = set()
    if cfg.get("pin"):
        for it in call("detailCommon2", contentId=cfg["pin"]):
            got = type1_image(it)
            if got:
                return got + (str(cfg["pin"]),)
    for kw in cfg.get("kw", [a["en"]]):
        items = call("searchKeyword2", keyword=kw, numOfRows=30, pageNo=1, arrange="O")  # O: title order, images only
        items.sort(key=lambda it: (kw.lower() not in str(it.get("title", "")).lower(),
                                   str(it.get("contenttypeid")) not in ("76", "78", "79")))
        for it in items:
            cid = str(it.get("contentid"))
            if cid in tried or not near(it, a):
                continue
            tried.add(cid)
            got = type1_image(it)
            if got:
                return got + (cid,)
    # last try: anything with a photo close to the middle of the area
    items = call("locationBasedList2", mapX=a["lng"], mapY=a["lat"], radius=1200, numOfRows=30, pageNo=1, arrange="S")
    for it in items:
        cid = str(it.get("contentid"))
        if cid in tried or not it.get("firstimage"):
            continue
        tried.add(cid)
        got = type1_image(it)
        if got:
            return got + (cid,)
    return None


def save(url, path):
    from PIL import Image
    url = url.replace("http://", "https://")
    with urllib.request.urlopen(url, timeout=40) as r:
        im = Image.open(io.BytesIO(r.read())).convert("RGB")
    if im.width > 720:
        im = im.resize((720, round(im.height * 720 / im.width)), Image.LANCZOS)
    im.save(path, "JPEG", quality=78, optimize=True, progressive=True)
    return im.width, im.height


def main():
    if not KEY:
        print("TOUR_API_KEY not set, nothing to do")
        return
    force = "--force" in sys.argv
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    old = json.loads(OUT_JSON.read_text("utf-8")) if OUT_JSON.exists() else {}
    photos = dict(old.get("photos", {}))
    for a in A_LIST:
        s = a["slug"]
        pin = str(CFG.get(s, {}).get("pin", ""))
        if s in photos and (OUT_DIR / f"{s}.jpg").exists() and not force and (not pin or photos[s].get("cid") == pin):
            continue
        print(s)
        got = find(a)
        if not got:
            print("  no Type 1 photo found")
            continue
        url, title, cid = got
        try:
            w, h = save(url, OUT_DIR / f"{s}.jpg")
        except Exception as e:
            print(f"  download failed: {e}")
            continue
        photos[s] = {"f": f"img/stay/{s}.jpg", "title": title, "cid": cid, "w": w, "h": h}
        print(f"  {title} ({cid}) {w}x{h}")
    OUT_JSON.write_text(json.dumps({"source": "Korea Tourism Organization, TourAPI (KOGL Type 1)",
                                    "photos": dict(sorted(photos.items()))}, ensure_ascii=False, indent=1), "utf-8")
    print(f"{len(photos)} of {len(A_LIST)} neighborhoods have a photo")


if __name__ == "__main__":
    main()
