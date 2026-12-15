# Temporary: compare the English and Korean TourAPI festival lists (removed before merge)
import sys, collections, datetime as dt
sys.path.insert(0, "_korea")
import fetch_data as F
today = dt.date.today()
en = [x for x in map(F.norm_tour, F.tour_items(False, today)) if x]
key = F.os.environ["TOUR_API_KEY"]
ko, page = [], 1
while page <= 10:
    q = F.urllib.parse.urlencode({"serviceKey": key, "MobileOS": "ETC", "MobileApp": "NavalTool", "_type": "json",
                                  "numOfRows": 500, "pageNo": page, "arrange": "A",
                                  "eventStartDate": (today - dt.timedelta(days=120)).strftime("%Y%m%d")})
    b = F.get_json("https://apis.data.go.kr/B551011/KorService2/searchFestival2?" + q)["response"]["body"]
    items = (b.get("items") or {}).get("item", []) if isinstance(b.get("items"), dict) else []
    items = items if isinstance(items, list) else [items]
    ko += [x for x in map(F.norm_tour, items) if x]
    if not items or page * 500 >= int(b.get("totalCount") or 0): break
    page += 1
t = today.isoformat()
for name, L in (("EN", en), ("KO", ko)):
    L = [e for e in L if e["end"] >= t]
    print(name, "upcoming or on now:", len(L), "start after +60d:", sum(e["start"] > (today + dt.timedelta(60)).isoformat() for e in L))
    print(" by start month:", sorted(collections.Counter(e["start"][:7] for e in L).items()))
enk = {(e["start"], round(e["lat"], 2), round(e["lng"], 2)) for e in en}
kof = [e for e in ko if e["end"] >= t]
print("KO also in EN (same start, ~1km):", sum((e["start"], round(e["lat"], 2), round(e["lng"], 2)) in enk for e in kof))
for e in sorted(kof, key=lambda e: e["start"]):
    if e["start"] >= "2027-02-15": print(" ", e["start"], e["end"], e["title"])
