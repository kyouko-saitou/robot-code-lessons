#!/bin/bash
# どうぶつ レスキュー の 手順だけを のせる（ほかの ワールドの 手順は そのまま のこす）。
# ./push_rescue.sh <手順の番号> <漢字の版> <ひらがなの版> <全部入りの版>   例 ./push_rescue.sh 1 0.0.62 0.0.63 0.0.64
# 漢字・ひらがなの版 = したじたく（rescue.ts）だけ。全部入りの版 = いままでの 手順の ファイル ＋ rescue_*。かならず さいごに のせる
cd "$(dirname "$0")"; set -e; [ -n "$4" ]
[ -z "$(git status --short -uno | grep -v _locales)" ] || { echo "ほかの 作業の とちゅうの 変更が あるので やめます"; git status --short; exit 1; }
cp pxt.json /tmp/pxt_all_$$.json
python3 make_rescue.py "$1" "$2" "$3"; echo "rescue_$1" > rescue_ver.txt
one() {
python3 pxt_rescue.py "$1" "$2" /tmp/pxt_all_$$.json
git add _locales pxt.json rescue.ts make_rescue.py pxt_rescue.py push_rescue.sh rescue_ver.txt rescue_*/
printf 'v%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$1" | git commit -q -F -
git tag "v$1"
}
one "$2" kanji; one "$3" kana; one "$4" all
rm -f /tmp/pxt_all_$$.json
git push -q origin main "v$2" "v$3" "v$4"; echo pushed
