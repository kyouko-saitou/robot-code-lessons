# -*- coding: utf-8 -*-
"""ふたつの むら の 手順（標準ブロックだけ）を mura_<番号>/ に 書き出す。python3 make_mura.py 2 0.0.21"""
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); REPO = open(H + "/repo.txt").read().strip(); N, VER = sys.argv[1:3]
PUT, FRONT, GO, TURN = "agent.place(DOWN)", "agent.place(FORWARD)", "agent.move(FORWARD, 1)", "agent.turn(LEFT_TURN)"
def rep(n, *c): return f"for (let index = 0; index < {n}; index++) {{\n" + "".join(f"    {x}\n" for x in c) + "}"
RUN = "みぎしたの みどりの **▶** を おそう。"
# 名前: (題, はじめの コード, つかえる ブロック, [(文, ヒント)])。1手順に やることは 1つ
T = {
 "bridge": ("はしを なおそう", [], [rep(4), PUT, GO], [
   # はじめの 大きさは MakeCode が きめていて かえられない。1かい 小さくすると、つぎの 場面でも そのまま
   ("コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。", None),
   ("おなじ ことを なんども するよ。``||loops:くりかえし||`` を、``||loops:最初だけ||``（さいしょだけ）の なかに いれよう。", [rep(4)]),
   ("いたを おこう。``||agent:置かせる||``（おかせる）を、``||loops:くりかえし||`` の なかに いれよう。", [rep(4, FRONT)]),
   ("あなは ロボットの した。``||agent:置かせる||`` の **前**（まえ）を おして、**下**（した）に かえよう。", [rep(4, PUT)]),
   ("1マス すすもう。``||agent:移動させる||``（いどう させる）を、``||agent:置かせる||`` の したに つなげよう。", [rep(4, PUT, GO)]),
   ("なんかい くりかえす？ はしの あなを かぞえて、しろい まるの **4** を かえよう。", None),
   (RUN, None)]),
 # はじめに 見える ブロックは くりかえし 1つだけ（たくさん あると むずかしそうに 見える 12/30）
 "dock": ("ふねつきばを つくろう", [rep(1, PUT, GO)], [PUT], [
   ("はしと おなじ コードだよ。くりかえす かずを かえよう。くいは なん本？", None),
   (RUN, None)]),
 "dock2": ("ひだりに まがろう", [rep(1, PUT, GO)], [TURN], [
   ("まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、``||loops:くりかえし||`` の **うえ**に いれよう。", [TURN, rep(1, PUT, GO)]),
   ("くりかえす かずを かえよう。あたらしい くいは なん本？", None),
   (RUN, None)]),
}
os.makedirs(f"{H}/mura_{N}", exist_ok=True)
for k, (title, start, use, steps) in T.items():
    o = f"# {title}\n\n### @explicitHints true\n### @flyoutOnly true\n### @hideDone true\n\n"
    for i, (t, hint) in enumerate(steps):
        o += f"## てじゅん {i + 1}\n\n**てじゅん {i + 1}**　{t}\n\n"
        if i + 1 < len(steps): o += f"できたら、みぎの **＞** を おして、**てじゅん {i + 2}** へ すすもう。\n\n"
        if hint: o += "#### ~ tutorialhint\n\n```blocks\n" + "\n".join(hint) + "\n```\n\n"
    o += "```ghost\n" + "\n".join(use) + "\n```\n\n```template\n" + ("\n".join(start) or "//") + "\n```\n\n"
    o += f"```package\nrobot-code-lessons=github:{REPO}#v{VER}\n```\n"
    open(f"{H}/mura_{N}/{k}.md", "w", encoding="utf-8").write(o)
