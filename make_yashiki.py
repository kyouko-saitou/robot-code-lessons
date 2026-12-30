# -*- coding: utf-8 -*-
"""やしきからの だっしゅつ の 手順（標準ブロックだけ）を yashiki_<番号>/（漢字）と yashiki_<番号>h/（ひらがな）に 書き出す。python3 make_yashiki.py 1 <漢字の版> <ひらがなの版>
はじめから まちがった コードが 入っている（template）。まず うごかして 見て、1つ 見つけて なおす。"""
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); REPO = open(H + "/repo.txt").read().strip(); N, VER, KANA_VER = sys.argv[1:4]
def go(n): return f"agent.move(FORWARD, {n})"
PUT, L, R = "agent.place(FORWARD)", "agent.turn(LEFT_TURN)", "agent.turn(RIGHT_TURN)"
RUN = "みぎしたの みどりの **▶** を おそう。"
ZOOM = "コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。"
MOVE, SET, LEFT, RIGHT = "``||agent:移動させる||``", "``||agent:置かせる||``", "``||agent:向きを 左 に変える||``", "``||agent:向きを 右 に変える||``"
# (題, はじめから 入っている まちがった コード, 手順)。1手順に やることは 1つ
T = {
 "hon": ("数の まちがいを なおそう", [go(3), L, go(4)], [
   ZOOM,
   "みぎしたの みどりの **▶** を おして、見て みよう。ロボットは どこで ぶつかるかな？",
   f"まがり角までの コードは、いちばん **上**の {MOVE}（いどう させる）。スタートから まがり角まで、なんマス？ **数**を なおそう。",
   RUN]),
 "hon2": ("★ まがり角が 2つ", [go(3), L, go(3), R, go(2)], [
   "みどりの **▶** を おして 見て みよう。ちがう **数**は 1つだけ。見つけて なおそう。"]),
 "nabe": ("じゅんばんを なおそう", [go(4), PUT, R, go(3)], [
   ZOOM,
   "みぎしたの みどりの **▶** を おして、見て みよう。かぼちゃは どこに おちるかな？",
   f"なべに ついた **あと**で おきたいね。{RIGHT} を つかんで、いちばん **上**の {MOVE} の すぐ **した**に 入れよう。",
   f"{SET}（おかせる）が、いちばん **した**に なったかな？ 上から じゅんばんに よんで みよう。",
   RUN]),
 "nabe2": ("★ むきの まちがい", [go(3), R, go(2), L, go(2), PUT], [
   "みどりの **▶** を おして 見て みよう。数は 正しいよ。**むき**の まちがいを なおそう。"]),
}
KANA = [("（おかせる）", ""), ("（いどう させる）", ""), (SET, "``||agent:おかせる||``"), (MOVE, "``||agent:うごかす||``"),
        (LEFT, "``||agent:むきを ひだり に かえる||``"), (RIGHT, "``||agent:むきを みぎ に かえる||``")]
def kana(t):
    for a, b in KANA: t = t.replace(a, b)
    return t
for D_, V, FN in ((f"yashiki_{N}", VER, lambda t: t), (f"yashiki_{N}h", KANA_VER, kana)):
  os.makedirs(f"{H}/{D_}", exist_ok=True)
  for k, (title, start, steps) in T.items():
      o = f"# {title}\n\n### @explicitHints true\n### @flyoutOnly true\n### @hideDone true\n\n"
      for i, t in enumerate(steps):
          o += f"## てじゅん {i + 1}\n\n**てじゅん {i + 1}**　{FN(t)}\n\n"
          if i + 1 < len(steps): o += f"できたら、みぎの **＞** を おして、**てじゅん {i + 2}** へ すすもう。\n\n"
      o += "```template\n" + "\n".join(start) + "\n```\n\n"
      o += f"```package\nrobot-code-lessons=github:{REPO}#v{V}\n```\n"
      open(f"{H}/{D_}/{k}.md", "w", encoding="utf-8").write(o)
