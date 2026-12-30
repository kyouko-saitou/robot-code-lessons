#!/bin/bash
# 公式ショー_やさしい版 の「おんがく」の 手順（自作の 文だけ）を のせる。ほかの 手順は そのまま のこす。
# ./push_ongaku.sh <全部入りの版>   例 ./push_ongaku.sh 0.0.65   （手順は 公式ショー_やさしい版/make_ongaku.py）
cd "$(dirname "$0")"; set -e; [ -n "$1" ]
[ -z "$(git status --short -uno)" ] || { echo "ほかの 作業の とちゅうの 変更が あるので やめます"; git status --short; exit 1; }
python3 ../../公式ショー_やさしい版/make_ongaku.py
python3 - "$1" <<'P'
import glob, json, os, sys
d = json.load(open("pxt.json")); old = d["files"]; d["version"] = sys.argv[1]
d["files"] = old + [f for f in sorted(glob.glob("ongaku_*/*.md")) if f not in old]
assert all(os.path.exists(f) for f in d["files"])
json.dump(d, open("pxt.json", "w"), ensure_ascii=False, indent=4)
print(len(old), "→", len(d["files"]))
P
git add pxt.json push_ongaku.sh ongaku_*/
printf 'v%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$1" | git commit -q -F -
git tag "v$1"
git push -q origin main "v$1"; echo pushed
