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


CALLS = [0]
FAILS = [0]


def call(op, **params):
    CALLS[0] += 1
    q = urllib.parse.urlencode({"serviceKey": KEY, "MobileOS": "ETC", "MobileApp": "NavalToolKorea", "_type": "json", **params})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(API + op + "?" + q, timeout=30) as r:
                body = json.loads(r.read().decode("utf-8"))
            items = body.get("response", {}).get("body", {}).get("items") or {}
            items = items.get("item", []) if isinstance(items, dict) else []
            return items if isinstance(items, list) else [items]
        except Exception as e:  # network hiccup or a non-JSON error page
            print(f"  {op} failed ({e}), try {attempt + 1}/5")
            time.sleep(3 + attempt * 4)
    FAILS[0] += 1
    return []


def type1_image(it, deep=True):
    """Return (url, title) of a KOGL Type 1 image for a TourAPI item, or None.
    deep=False only looks at the list item's own picture (no extra API call)."""
    if it.get("firstimage") and str(it.get("cpyrhtDivCd", "")).lower() == "type1":
        return it["firstimage"], it.get("title", "")
    if not deep:
        return None
    for im in call("detailImage2", contentId=it.get("contentid"), imageYN="Y", numOfRows=20, pageNo=1):
        if str(im.get("cpyrhtDivCd", "")).lower() == "type1" and im.get("originimgurl"):
            return im["originimgurl"], it.get("title", "")
    return None


def near(it, a):
    try:
        return km(a["lat"], a["lng"], float(it["mapy"]), float(it["mapx"])) <= MAX_KM
    except (KeyError, TypeError, ValueError):
        return False


DEEP_PER_AREA = 4  # detailImage2 calls per area at most: the key has a daily call limit


def find(a):
    cfg = CFG.get(a["slug"], {})
    avoid = {str(x) for x in cfg.get("avoid", [])}
    if cfg.get("pin"):
        for it in call("detailCommon2", contentId=cfg["pin"]):
            got = type1_image(it)
            if got:
                return got + (str(cfg["pin"]),)
    # Collect nearby items for each keyword, most iconic keyword first. An item whose title has the
    # keyword in it is the landmark itself; anything else is just something that happens to be close.
    best, rest, seen = [], [], set(avoid)
    for kw in cfg.get("kw", [a["en"]]):
        for it in call("searchKeyword2", keyword=kw, numOfRows=30, pageNo=1, arrange="O"):  # O: title order, with images
            cid = str(it.get("contentid"))
            if cid in seen or not near(it, a):
                continue
            seen.add(cid)
            (best if kw.lower() in str(it.get("title", "")).lower() else rest).append(it)
        if best and type1_image(best[0], deep=False):
            break
    for group in (best, rest):
        group.sort(key=lambda it: str(it.get("contenttypeid")) not in ("76", "78", "79", "82"))
    deep = DEEP_PER_AREA
    for it in best:  # the landmark itself: its list picture, else its other pictures
        got = type1_image(it, deep=deep > 0)
        deep -= 1
        if got:
            return got + (str(it.get("contentid")),)
    for it in rest:  # anything else found by the keywords, list picture only
        got = type1_image(it, deep=False)
        if got:
            return got + (str(it.get("contentid")),)
    # Last try: sights and culture close to the middle of the area (not shops, hotels or restaurants)
    near_by = [it for it in call("locationBasedList2", mapX=a["lng"], mapY=a["lat"], radius=1500, numOfRows=40, pageNo=1, arrange="S")
               if it.get("firstimage") and str(it.get("contentid")) not in seen and str(it.get("contenttypeid")) in ("76", "78", "75", "85")]
    for it in near_by:
        got = type1_image(it, deep=False)
        if got:
            return got + (str(it.get("contentid")),)
    for it in near_by[:DEEP_PER_AREA]:
        got = type1_image(it)
        if got:
            return got + (str(it.get("contentid")),)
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
        avoid = {str(x) for x in CFG.get(s, {}).get("avoid", [])}
        if (s in photos and (OUT_DIR / f"{s}.jpg").exists() and not force and (not pin or photos[s].get("cid") == pin)
                and photos[s].get("cid") not in avoid):
            continue
        print(s, flush=True)
        got = find(a)
        if CALLS[0] >= 3 and FAILS[0] == CALLS[0]:
            sys.exit("Every TourAPI call failed: check that the key is approved for EngService2 (English TourAPI).")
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
    print(f"{len(photos)} of {len(A_LIST)} neighborhoods have a photo ({CALLS[0]} API calls, {FAILS[0]} failed)")


if __name__ == "__main__":
    main()
