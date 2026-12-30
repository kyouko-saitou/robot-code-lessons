# -*- coding: utf-8 -*-
"""ふたつの むら の 手順（標準ブロックだけ）を mura_<番号>/（漢字）と mura_<番号>h/（ひらがな）に 書き出す。python3 make_mura.py 6 0.0.25 0.0.26
ひらがなの版（2つめ）は _locales/ja/ の 文字で 標準ブロックの 表示だけを かえる。中身は おなじ 標準ブロック"""
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); REPO = open(H + "/repo.txt").read().strip(); N, VER, KANA_VER = sys.argv[1:4]
TILL, TILL_F = "agent.till(DOWN)", "agent.till(FORWARD)"
PUT, FRONT, GO, TURN = "agent.place(DOWN)", "agent.place(FORWARD)", "agent.move(FORWARD, 1)", "agent.turn(LEFT_TURN)"
def rep(n, *c): return f"for (let index = 0; index < {n}; index++) {{\n" + "".join(f"    {x}\n" for x in c) + "}"
def rep2(n, m): return f"for (let index = 0; index < {n}; index++) {{\n    for (let index2 = 0; index2 < {m}; index2++) {{\n        {GO}\n        {PUT}\n    }}\n    {TURN}\n}}"
RUN = "みぎしたの みどりの **▶** を おそう。"
# はじめの 大きさは MakeCode が きめていて かえられない。場面ごとに 画面を 読みなおす（12/30 入れかえだけだと 止まった）ので、毎回 1かい 小さくする
ZOOM = ("コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。", None)
# 名前: (題, はじめの コード, つかえる ブロック, [(文, ヒント)])。1手順に やることは 1つ
T = {
 "bridge": ("はしを なおそう", [], [rep(4), PUT, GO], [
   ZOOM,
   ("おなじ ことを なんども するよ。``||loops:くりかえし||`` を、``||loops:最初だけ||``（さいしょだけ）の なかに いれよう。", [rep(4)]),
   ("いたを おこう。``||agent:置かせる||``（おかせる）を、``||loops:くりかえし||`` の なかに いれよう。", [rep(4, FRONT)]),
   ("あなは ロボットの した。``||agent:置かせる||`` の **前**（まえ）を おして、**下**（した）に かえよう。", [rep(4, PUT)]),
   ("1マス すすもう。``||agent:移動させる||``（いどう させる）を、``||agent:置かせる||`` の したに つなげよう。", [rep(4, PUT, GO)]),
   ("なんかい くりかえす？ はしの あなを かぞえて、しろい まるの **4** を かえよう。（**回**は「かい」）", None),
   (RUN, None)]),
 # はじめに 見える ブロックは くりかえし 1つだけ（たくさん あると むずかしそうに 見える 12/30）
 "dock": ("ふねつきばを つくろう", [rep(1, PUT, GO)], [PUT], [
   ZOOM,
   ("はしと おなじ コードだよ。くりかえす かずを かえよう。くいは なん本？", None),
   (RUN, None)]),
 "dock2": ("ひだりに まがろう", [rep(1, PUT, GO)], [TURN], [
   ZOOM,
   ("まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、``||loops:くりかえし||`` の **うえ**に いれよう。", [TURN, rep(1, PUT, GO)]),
   ("くりかえす かずを かえよう。あたらしい くいは なん本？", None),
   (RUN, None)]),
 "field": ("土を たがやそう", [rep(1, GO)], [TILL], [
   ZOOM,
   ("たがやそう。``||agent:耕させる||``（たがやさせる）を、``||agent:移動させる||`` の **うえ**に いれよう。", [rep(1, TILL_F, GO)]),
   ("土は ロボットの した。``||agent:耕させる||`` の **前**（まえ）を おして、**下**（した）に かえよう。", [rep(1, TILL, GO)]),
   ("くりかえす かずを かえよう。土は なんマス？", None),
   (RUN, None)]),
 "fence": ("きいろに いたを おこう", [rep(1, GO, PUT)], [TURN], [
   ZOOM,
   ("くりかえす かずを かえよう。**きいろ**は なんマス？ ロボットの まえから かぞえてね。", None),
   ("さいごに まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、``||loops:くりかえし||`` の **した**に つなげよう。", [rep(1, GO, PUT), TURN]),
   (RUN, None)]),
 # さっき つくった コードを、そとがわの くりかえしで つつんだ 形から はじめる。かえるのは そとがわの かずだけ
 "fence2": ("4つの 色を かこもう", [rep2(1, 5)], [TURN], [
   ZOOM,
   ("さっきの コードが、もう1つの ``||loops:くりかえし||`` の なかに はいって いるよ。いちばん **うえ**の かずを かえよう。色は ぜんぶで いくつ？", None),
   (RUN, None)]),
 # まとめ。まがった あとの くりかえしは、じぶんで 1から つくる
 "rail": ("レールを つなごう", [rep(1, GO, PUT)], [TURN, rep(4), PUT, GO], [
   ZOOM,
   ("まずは **きいろ**。くりかえす かずを かえよう。きいろは なんマス？", None),
   ("まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、``||loops:くりかえし||`` の **した**に つなげよう。", [rep(1, GO, PUT), TURN]),
   ("つぎは **あお**。あたらしい ``||loops:くりかえし||`` を、いちばん **した**に つなげよう。", [rep(1, GO, PUT), TURN, rep(4)]),
   ("あたらしい くりかえしに ``||agent:移動させる||``（いどう させる）を いれよう。", [rep(1, GO, PUT), TURN, rep(4, GO)]),
   ("その したに ``||agent:置かせる||``（おかせる）を つなげて、**前**（まえ）を **下**（した）に かえよう。", [rep(1, GO, PUT), TURN, rep(4, GO, PUT)]),
   ("あたらしい くりかえしの かずを かえよう。**あお**は なんマス？", None),
   (RUN, None)]),
}
KANA = [("``||agent:置かせる||``（おかせる）", "``||agent:おかせる||``"), ("``||agent:置かせる||``", "``||agent:おかせる||``"), ("**前**（まえ）", "**まえ**"), ("**下**（した）", "**した**"),
        ("``||agent:移動させる||``（いどう させる）", "``||agent:うごかす||``"), ("``||agent:移動させる||``", "``||agent:うごかす||``"),
        ("``||agent:耕させる||``（たがやさせる）", "``||agent:たがやさせる||``"), ("``||agent:耕させる||``", "``||agent:たがやさせる||``"), ("``||agent:向きを 左 に変える||``（むきを ひだりに かえる）", "``||agent:むきを ひだり に かえる||``")]
def kana(t):
    for a, b in KANA: t = t.replace(a, b)
    return t.replace("||``を", "||`` を")
for D, V, F in ((f"mura_{N}", VER, lambda t: t), (f"mura_{N}h", KANA_VER, kana)):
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
