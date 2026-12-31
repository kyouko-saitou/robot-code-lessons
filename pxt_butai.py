# push_butai.sh から つかう: python3 pxt_butai.py <版> blocks|all <まえの 全部入り pxt.json>
import glob, json, os, sys
ver, kind, before = sys.argv[1:]
d = json.load(open(before)); old = d["files"]; d["version"] = ver
if kind == "all": d["files"] = old + [f for f in sorted(glob.glob("butai_*/*.md")) if f not in old]    # いままでの 手順は 1つも けさない
else: d["files"] = ["main.ts", "butai.ts", "README.md"]
assert all(os.path.exists(f) for f in d["files"])
json.dump(d, open("pxt.json", "w"), ensure_ascii=False, indent=4)
print(ver, len(old), "→", len(d["files"]))
