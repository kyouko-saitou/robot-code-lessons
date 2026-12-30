# push_yashiki.sh から つかう。版ごとの pxt.json を 書く: python3 pxt_yashiki.py <版> kanji|kana|all <まえの 全部入り pxt.json>
import glob, json, os, sys
ver, kind, before = sys.argv[1:]
d = json.load(open(before)); old = d["files"]; d["version"] = ver
if kind == "all":                                    # いままでの 手順は 1つも けさない
    d["files"] = old + [f for f in sorted(glob.glob("yashiki_*/*.md")) if f not in old]
    assert all(os.path.exists(f) for f in d["files"])
else:
    d["files"] = ["main.ts", "yashiki.ts", "README.md"] + (["_locales/ja/robot-code-lessons-strings.json"] if kind == "kana" else [])
json.dump(d, open("pxt.json", "w"), ensure_ascii=False, indent=4)
