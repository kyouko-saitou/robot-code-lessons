# -*- coding: utf-8 -*-
"""どうぶつ レスキュー の 手順（標準ブロックだけ）を rescue_<番号>/（漢字）と rescue_<番号>h/（ひらがな）に 書き出す。python3 make_rescue.py 1 0.0.62 0.0.63
「もし…なら くりかえし」と「まえに ブロックが ある」は、はめた 形で はじめから わたす（MakeCode では 2つが かならず いっしょに いる）"""
import os, sys
H = os.path.dirname(os.path.abspath(__file__)); REPO = open(H + "/repo.txt").read().strip(); N, VER, KANA_VER = sys.argv[1:4]
DIG, GO, TURN = "agent.destroy(FORWARD)", "agent.move(FORWARD, 1)", "agent.turn(LEFT_TURN)"
def loop(*c): return "while (agent.detect(AgentDetection.Block, FORWARD)) {\n" + ("".join(f"    {x}\n" for x in c) or "    \n") + "}"
LOOK = "look"                                                            # 見るだけの 手順（なにも おかない）
RUN = "みぎしたの みどりの **▶** を おそう。"
ZOOM = ("コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。", None)
B_DIG, B_GO, B_TURN = "``||agent:破壊させる||``（はかいさせる）", "``||agent:移動させる||``（いどうさせる）", "``||agent:向きを 左 に変える||``（むきを ひだりに かえる）"
B_LOOP = "``||loops:もし…なら くりかえし||``"
T = {
 "ana": ("ゆきの あなを ほろう", [loop()], [DIG, GO], [
   ZOOM,
   (f"{B_LOOP} は、まえに ブロックが **あったら**、なかの うごきを くりかえすよ。**なくなったら** とまるよ。", LOOK),
   (f"ゆきを こわそう。{B_DIG} を、くりかえしの **なか**に いれよう。", [loop(DIG)]),
   (f"つぎは まえに うごこう。{B_GO} を、{B_DIG} の **した**に つなげよう。", [loop(DIG, GO)]),
   (RUN, None)]),
 "mago": ("まがりかどの ある あな", [loop(), loop()], [DIG, GO, TURN], [
   ZOOM,
   ("こおりを ほって、かどで **ひだり**に まがろう。コードは **じぶんで** つくって みてね。", None),
   (RUN, None)]),
 "naosu": ("まちがいを なおそう", [loop(DIG)], [GO], [
   ZOOM,
   ("まずは **そのまま** うごかして みよう。" + RUN, None),
   ("1マスで とまったね。ロボットが まえに すすめるように、ブロックを 1つ いれて なおそう。", None),
   (RUN, None)]),
 "hoshi": ("★ すきまの ある あな", [loop(), loop()], [DIG, GO], [
   ZOOM,
   ("**すきま**を こえて、きつねの ところまで いこう。コードは **じぶんで** つくって みてね。", None),
   (RUN, None)]),
}
KANA = [(B_DIG, "``||agent:こわさせる||``"), (B_GO, "``||agent:うごかす||``"), (B_TURN, "``||agent:むきを ひだり に かえる||``")]
def kana(t):
    for a, b in KANA: t = t.replace(a, b)
    return t
for D, V, F in ((f"rescue_{N}", VER, lambda t: t), (f"rescue_{N}h", KANA_VER, kana)):
  os.makedirs(f"{H}/{D}", exist_ok=True)
  for k, (title, start, use, steps) in T.items():
      o = f"# {title}\n\n### @explicitHints true\n### @flyoutOnly true\n### @hideDone true\n\n"
      for i, (t, hint) in enumerate(steps):
          o += f"## てじゅん {i + 1}\n\n**てじゅん {i + 1}**　{F(t)}\n\n"
          if i + 1 < len(steps): o += ("ここは 見るだけで だいじょうぶ。**確認（かくにん）したら**、" if hint is LOOK else "できたら、") + f"みぎの **＞** を おして、**てじゅん {i + 2}** へ すすもう。\n\n"
          if hint and hint is not LOOK: o += "#### ~ tutorialhint\n\n```blocks\n" + "\n".join(hint) + "\n```\n\n"
      o += "```ghost\n" + "\n".join(use) + "\n```\n\n```template\n" + "\n".join(start) + "\n```\n\n"
      o += f"```package\nrobot-code-lessons=github:{REPO}#v{V}\n```\n"
      open(f"{H}/{D}/{k}.md", "w", encoding="utf-8").write(o)
