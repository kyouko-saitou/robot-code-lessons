#!/bin/bash
# やしきからの だっしゅつ の 手順だけを のせる（ほかの ワールドの 手順は そのまま のこす）。
# ./push_yashiki.sh <手順の番号> <漢字の版> <ひらがなの版> <全部入りの版>   例 ./push_yashiki.sh 1 0.0.59 0.0.60 0.0.61
# 漢字・ひらがなの版 = したじたく（yashiki.ts）だけ。全部入りの版 = いままでの 手順の ファイル ＋ yashiki_*。かならず さいごに のせる
cd "$(dirname "$0")"; set -e; [ -n "$4" ]
[ -z "$(git status --short -uno)" ] || { echo "ほかの 作業の とちゅうの 変更が あるので やめます"; git status --short; exit 1; }
cp pxt.json /tmp/pxt_all_$$.json
python3 make_yashiki.py "$1" "$2" "$3"; echo "yashiki_$1" > yashiki_ver.txt
one() {
python3 pxt_yashiki.py "$1" "$2" /tmp/pxt_all_$$.json
git add pxt.json yashiki.ts make_yashiki.py pxt_yashiki.py push_yashiki.sh yashiki_ver.txt yashiki_*/
printf 'v%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$1" | git commit -q -F -
git tag "v$1"
}
one "$2" kanji; one "$3" kana; one "$4" all
rm -f /tmp/pxt_all_$$.json
git push -q origin main "v$2" "v$3" "v$4"; echo pushed
