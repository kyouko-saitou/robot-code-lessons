# -*- coding: utf-8 -*-
"""ロボットの ショー の 手順（標準ブロックだけ）を show_<番号>/（漢字）と show_<番号>h/（ひらがな）に 書き出す。python3 make_show.py 1 <漢字の版> <ひらがなの版>"""
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); REPO = open(H + "/repo.txt").read().strip(); N, VER, KANA_VER = sys.argv[1:4]
GO, F, L, R, D = "agent.move(FORWARD, 1)", "agent.place(FORWARD)", "agent.place(LEFT)", "agent.place(RIGHT)", "agent.place(DOWN)"
RUN = ("みぎしたの みどりの **▶** を おそう。", None)
ZOOM = ("コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。", None)
MOVE, PUT = "``||agent:移動させる||``", "``||agent:置かせる||``"
# (題, はじめから ある ブロック, 左に 出す ブロック, 手順)。1手順に やることは 1つ。あとの 場面ほど、おてほんを へらす
T = {
 "maku": ("スイッチを おそう", [GO], [], [
   ZOOM,
   (f"{MOVE}（いどう させる）の **1** を かえよう。スタートから **あかい まと**まで、なんマス すすむ？", None),
   RUN]),
 "maku2": ("★ あおい まとへ", [GO], [], [
   ("スタートから **あおい まと**まで、なんマス？ かずを かえて、みどりの **▶** を おそう。", None)]),
 "oto": ("おとを ならべよう", [GO], [GO, F], [
   ZOOM,
   (f"1つめの おと。{PUT}（おかせる）を、{MOVE} の **した**に つなげよう。", [GO, F]),
   (f"**あか**は ロボットの 左。{PUT} の **前**（まえ）を おして、**左**（ひだり）に かえよう。", [GO, L]),
   (f"2つめの おと。{MOVE} と {PUT} を、もう 1つずつ したに つなげよう。", [GO, L, GO, F]),
   (f"**あお**は どっち？ 2つめの {PUT} の **前**（まえ）を かえよう。", None),
   (f"3つめの おと。{MOVE} と {PUT} を、もう 1つずつ したに つなげよう。", None),
   (f"**きいろ**は どっち？ 3つめの {PUT} の **前**（まえ）を かえよう。", None),
   RUN]),
 "oto2": ("★ 4つの おと", [GO], [GO, F], [
   (f"ひかる ゆかを よく 見て、{MOVE} と {PUT} を じゅんばんに つなげよう。できたら みどりの **▶** を おそう。", None)]),
}
KANA = [("``||agent:置かせる||``（おかせる）", "``||agent:おかせる||``"), ("``||agent:置かせる||``", "``||agent:おかせる||``"),
        ("``||agent:移動させる||``（いどう させる）", "``||agent:うごかす||``"), ("``||agent:移動させる||``", "``||agent:うごかす||``"),
        ("**前**（まえ）", "**まえ**"), ("**左**（ひだり）", "**ひだり**")]
def kana(t):
    for a, b in KANA: t = t.replace(a, b)
    return t.replace("||``を", "||`` を")
for D_, V, FN in ((f"show_{N}", VER, lambda t: t), (f"show_{N}h", KANA_VER, kana)):
  os.makedirs(f"{H}/{D_}", exist_ok=True)
  for k, (title, start, use, steps) in T.items():
      o = f"# {title}\n\n### @explicitHints true\n### @flyoutOnly true\n### @hideDone true\n\n"
      for i, (t, hint) in enumerate(steps):
          o += f"## てじゅん {i + 1}\n\n**てじゅん {i + 1}**　{FN(t)}\n\n"
          if i + 1 < len(steps): o += f"できたら、みぎの **＞** を おして、**てじゅん {i + 2}** へ すすもう。\n\n"
          if hint: o += "#### ~ tutorialhint\n\n```blocks\n" + "\n".join(hint) + "\n```\n\n"
      if use: o += "```ghost\n" + "\n".join(use) + "\n```\n\n"
      o += "```template\n" + "\n".join(start) + "\n```\n\n"
      o += f"```package\nrobot-code-lessons=github:{REPO}#v{V}\n```\n"
      open(f"{H}/{D_}/{k}.md", "w", encoding="utf-8").write(o)
