#!/bin/bash
# ふたつの むら の 手順だけを のせる（ほかの ワールドの 手順は さわらない）。
# ./push_mura.sh <手順の番号> <漢字の版> <ひらがなの版>   例 ./push_mura.sh 6 0.0.25 0.0.26
# 2つの版の ちがいは pxt.json に _locales（ひらがなの 表示）が 入っているか だけ
cd "$(dirname "$0")"; set -e; [ -n "$3" ]
python3 make_mura.py "$1" "$2" "$3"; echo "mura_$1" > mura_ver.txt
one() {
python3 - "$1" "$2" <<'P'
import json, glob, sys
d = json.load(open("pxt.json")); d["version"] = sys.argv[1]
d["files"] = ["main.ts", "mura.ts", "README.md"] + (["_locales/ja/robot-code-lessons-strings.json"] if sys.argv[2] == "kana" else []) + sorted(glob.glob(open("ver.txt").read().strip() + "/t*.md") + glob.glob("mura_*/*.md"))
json.dump(d, open("pxt.json", "w"), ensure_ascii=False, indent=4)
P
git add -A; printf 'v%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$1" | git commit -q -F -
git tag "v$1"
}
one "$2" kanji; one "$3" kana
git push -q origin main "v$2" "v$3"; echo pushed
