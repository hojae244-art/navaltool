"""Publish the next weekly post: give the first entry in posts.json with no date today's date (Korea time).
Run by .github/workflows/publish-next-post.yml, then build.py makes its pages. Prints what it did."""
import datetime, json, pathlib, sys

f = pathlib.Path(__file__).resolve().parent / "posts.json"
data = json.loads(f.read_text())
today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
nxt = next((p for p in data["posts"] if not p.get("published")), None)
if nxt is None:
    print("No unpublished posts left. Ask Claude to write more.")
    sys.exit(0)
nxt["published"] = today
f.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n")
left = sum(1 for p in data["posts"] if not p.get("published"))
print(f"Published: {nxt['en'][0]} ({today}). {left} posts left in the queue.")
