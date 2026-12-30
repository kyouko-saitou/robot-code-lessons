#!/bin/bash
# じかんの たび の 手順だけを のせる（ほかの ワールドの 手順は さわらない）。
# ./push_tabi.sh <手順の番号> <漢字の版> <ひらがなの版> <全部入りの版>   例 ./push_tabi.sh 1 0.0.41 0.0.42 0.0.43
# 漢字・ひらがなの版 = ブロックの したじたくだけ（かるくする）。ちがいは _locales（ひらがなの 表示）が 入っているか だけ
# 全部入りの版 = 手順の ファイルも 入り。いちばん 新しい版から 手順が 読まれるので、かならず さいごに のせる
cd "$(dirname "$0")"; set -e; [ -n "$4" ]
python3 make_tabi.py "$1" "$2" "$3"; echo "tabi_$1" > tabi_ver.txt
one() {
python3 - "$1" "$2" "$3" <<'P'
import json, glob, sys
ver, kind, n = sys.argv[1:]
d = json.load(open("pxt.json")); d["version"] = ver
d["files"] = ["main.ts", "mura.ts", "README.md"]
if kind == "kana": d["files"].append("_locales/ja/robot-code-lessons-strings.json")
if kind == "all": d["files"] += sorted(set(glob.glob(open("ver.txt").read().strip() + "/t*.md") + [f for v in [open("mura_ver.txt").read().strip()] for f in glob.glob(v + "/*.md") + glob.glob(v + "h/*.md")] + glob.glob("mura_9/*.md") + glob.glob("mura_9h/*.md") + glob.glob("mura_11/*.md") + glob.glob("mura_11h/*.md") + glob.glob("mura_12/*.md") + glob.glob("mura_12h/*.md") + glob.glob("tabi_1/*.md") + glob.glob("tabi_1h/*.md") + glob.glob("tabi_2/*.md") + glob.glob("tabi_2h/*.md") + glob.glob("tabi_3/*.md") + glob.glob("tabi_3h/*.md") + glob.glob("show_*/*.md") + glob.glob("yashiki_*/*.md") + glob.glob("rescue_*/*.md") + [f for v in [open("tabi_ver.txt").read().strip()] for f in glob.glob(v + "/*.md") + glob.glob(v + "h/*.md")]))   # mura_9 = 「ふたつの むら 2」が 読む。けすと ひらけなくなる
json.dump(d, open("pxt.json", "w"), ensure_ascii=False, indent=4)
P
git add -A; printf 'v%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$1" | git commit -q -F -
git tag "v$1"
}
one "$2" kanji "$1"; one "$3" kana "$1"; one "$4" all "$1"
git push -q origin main "v$2" "v$3" "v$4"; echo pushed
