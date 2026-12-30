# -*- coding: utf-8 -*-
"""じかんの たび の 手順（標準ブロックだけ）を tabi_<番号>/（漢字）と tabi_<番号>h/（ひらがな）に 書き出す。python3 make_tabi.py 1 0.0.41 0.0.42
ひらがなの版（2つめ）は _locales/ja/ の 文字で 標準ブロックの 表示だけを かえる。中身は おなじ 標準ブロック"""
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); REPO = open(H + "/repo.txt").read().strip(); N, VER, KANA_VER = sys.argv[1:4]
UP = "agent.move(UP, 1)"
TILL, TILL_F = "agent.till(DOWN)", "agent.till(FORWARD)"
PUT, FRONT, GO, TURN = "agent.place(DOWN)", "agent.place(FORWARD)", "agent.move(FORWARD, 1)", "agent.turn(LEFT_TURN)"
def rep(n, *c): return f"for (let index = 0; index < {n}; index++) {{\n" + "".join(f"    {x}\n" for x in c) + "}"
def rep2(n, m): return f"for (let index = 0; index < {n}; index++) {{\n    for (let index2 = 0; index2 < {m}; index2++) {{\n        {PUT}\n        {GO}\n    }}\n    {TURN}\n}}"
def nest(n, m, inner, after=()): return f"for (let index = 0; index < {n}; index++) {{\n    for (let index2 = 0; index2 < {m}; index2++) {{\n" + "".join(f"        {x}\n" for x in inner) + "    }\n" + "".join(f"    {x}\n" for x in after) + "}"
RUN = "みぎしたの みどりの **▶** を おそう。"
# はじめの 大きさは MakeCode が きめていて かえられない。場面ごとに 画面を 読みなおす（12/30 入れかえだけだと 止まった）ので、毎回 1かい 小さくする
ZOOM = ("コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。", None)
# じゅんばんは ぜんぶ「すすむ→おく」。1手順に やることは 1つ
T = {
 "wing": ("あなを うめよう", [rep(1, GO)], [PUT], [
   ZOOM,
   ("いたを おこう。``||agent:置かせる||``（おかせる）を、``||agent:移動させる||`` の **した**に つなげよう。", [rep(1, GO, FRONT)]),
   ("あなは ロボットの した。``||agent:置かせる||`` の **前**（まえ）を おして、**下**（した）に かえよう。", [rep(1, GO, PUT)]),
   ("くりかえす かずを かえよう。あなは いくつ？", None),
   (RUN, None)]),
 "bone": ("ほねを もどそう", [rep(1, GO, PUT)], [PUT], [
   ZOOM,
   ("``||agent:移動させる||`` の **1** を かえよう。ロボットから **きいろい あな**まで、なんマス すすむ？", None),
   ("くりかえす かずを かえよう。きいろい あなは いくつ？", None),
   (RUN, None)]),
 "pyra": ("はしらを つもう", [rep(1, GO)], [PUT], [
   ZOOM,
   ("上に うごかそう。``||agent:移動させる||`` の **前**（まえ）を おして、**上**（うえ）に かえよう。", [rep(1, UP)]),
   ("石を おこう。``||agent:置かせる||``（おかせる）を、``||agent:移動させる||`` の **した**に つなげよう。", [rep(1, UP, FRONT)]),
   ("石は ロボットの した。``||agent:置かせる||`` の **前**（まえ）を おして、**下**（した）に かえよう。", [rep(1, UP, PUT)]),
   ("くりかえす かずを かえよう。**きいろい しるし**は いくつ？", None),
   (RUN, None)]),
 "plaza": ("しかくく ならべよう", [nest(1, 1, [GO, PUT])], [TURN], [
   ZOOM,
   ("**うちがわ**の くりかえしの かずを かえよう。**きいろい ゆか**は なんマス？", None),
   ("かどで まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、**うちがわ**の ``||loops:くりかえし||`` の **した**に つなげよう。", [nest(1, 4, [GO, PUT], [TURN])]),
   ("**そとがわ**の くりかえしの かずを かえよう。ゆかの **いろ**は ぜんぶで いくつ？", None),
   (RUN, None)]),
 "rocket": ("かいだんを つくろう", [nest(1, 1, [GO, PUT])], [GO, TURN], [
   ZOOM,
   ("1だんずつ 高く しよう。もう1つ ``||agent:移動させる||`` を、``||agent:移動させる||`` と ``||agent:置かせる||`` の **あいだ**に いれよう。", [nest(1, 1, [GO, GO, PUT])]),
   ("いま いれた ``||agent:移動させる||`` の **前**（まえ）を、**上**（うえ）に かえよう。", [nest(1, 1, [GO, UP, PUT])]),
   ("**うちがわ**の くりかえしの かずを かえよう。**きいろい ゆか**は なんマス？", None),
   ("かどで まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、**うちがわ**の ``||loops:くりかえし||`` の **した**に つなげよう。", [nest(1, 5, [GO, UP, PUT], [TURN])]),
   ("**そとがわ**の くりかえしの かずを かえよう。ゆかの **いろ**は ぜんぶで いくつ？", None),
   (RUN, None)]),
}
KANA = [("``||agent:置かせる||``（おかせる）", "``||agent:おかせる||``"), ("``||agent:置かせる||``", "``||agent:おかせる||``"), ("**前**（まえ）", "**まえ**"), ("**下**（した）", "**した**"), ("**上**（うえ）", "**うえ**"),
        ("``||agent:移動させる||``（いどう させる）", "``||agent:うごかす||``"), ("``||agent:移動させる||``", "``||agent:うごかす||``"),
        ("``||agent:耕させる||``（たがやさせる）", "``||agent:たがやさせる||``"), ("``||agent:耕させる||``", "``||agent:たがやさせる||``"), ("``||agent:向きを 左 に変える||``（むきを ひだりに かえる）", "``||agent:むきを ひだり に かえる||``")]
def kana(t):
    for a, b in KANA: t = t.replace(a, b)
    return t.replace("||``を", "||`` を")
for D, V, F in ((f"tabi_{N}", VER, lambda t: t), (f"tabi_{N}h", KANA_VER, kana)):
  os.makedirs(f"{H}/{D}", exist_ok=True)
  for k, (title, start, use, steps) in T.items():
      o = f"# {title}\n\n### @explicitHints true\n### @flyoutOnly true\n### @hideDone true\n\n"
      for i, (t, hint) in enumerate(steps):
          o += f"## てじゅん {i + 1}\n\n**てじゅん {i + 1}**　{F(t)}\n\n"
          if i + 1 < len(steps): o += f"できたら、みぎの **＞** を おして、**てじゅん {i + 2}** へ すすもう。\n\n"
          if hint: o += "#### ~ tutorialhint\n\n```blocks\n" + "\n".join(hint) + "\n```\n\n"
      o += "```ghost\n" + "\n".join(use) + "\n```\n\n```template\n" + ("\n".join(start) or "//") + "\n```\n\n"
      o += f"```package\nrobot-code-lessons=github:{REPO}#v{V}\n```\n"
      open(f"{H}/{D}/{k}.md", "w", encoding="utf-8").write(o)
