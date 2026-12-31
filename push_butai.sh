#!/bin/bash
# 公式ショー_やさしい版 の 手順と ブロック（どちらも 自作）を のせる。ほかの 手順は そのまま のこす。
# ./push_butai.sh <ブロックの版> <全部入りの版>   例 ./push_butai.sh 0.0.83 0.0.84
cd "$(dirname "$0")"; set -e; [ -n "$2" ]
[ -z "$(git status --short -uno | grep -vE ' (butai.ts|push_butai.sh|pxt_butai.py|butai_[0-9]+/[a-z0-9]+\.md)$')" ] || { echo "ほかの 作業の とちゅうの 変更が あるので やめます"; git status --short; exit 1; }
git fetch -q origin; git diff --quiet HEAD origin/main || { echo "origin と ちがうので やめます"; exit 1; }
cp pxt.json /tmp/pxt_butai_$$.json
python3 ../../公式ショー_やさしい版/make_butai.py "$1"
one() {
python3 pxt_butai.py "$1" "$2" /tmp/pxt_butai_$$.json
git add pxt.json butai.ts push_butai.sh pxt_butai.py butai_*/
printf 'v%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$1" | git commit -q -F -
git tag "v$1"
}
one "$1" blocks; one "$2" all
rm -f /tmp/pxt_butai_$$.json
git push -q origin main "v$1" "v$2"; echo pushed
