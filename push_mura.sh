#!/bin/bash
# ふたつの むら の 手順だけを のせる（ほかの ワールドの 手順は さわらない）。 ./push_mura.sh <手順の番号> <版>   例 ./push_mura.sh 2 0.0.21
cd "$(dirname "$0")"; set -e; [ -n "$2" ]
python3 make_mura.py "$1" "$2"; echo "mura_$1" > mura_ver.txt
python3 - "$2" <<'P'
import json, glob, sys
d = json.load(open("pxt.json")); d["version"] = sys.argv[1]; d["files"] = ["main.ts", "mura.ts", "README.md"] + sorted(glob.glob("v*/t*.md") + glob.glob("mura_*/*.md"))
d["files"] = [f for f in d["files"] if f.startswith(("mura_", "main", "mura.", "README")) or f.startswith(open("ver.txt").read().strip() + "/")]
json.dump(d, open("pxt.json", "w"), ensure_ascii=False, indent=4)
P
git add -A; printf 'v%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$2" | git commit -q -F -
git tag "v$2"; git push -q origin main "v$2"; echo pushed
