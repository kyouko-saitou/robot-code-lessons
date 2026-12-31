# ゆきの あなを ほろう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　``||loops:もし…なら くりかえし||`` は、まえに ブロックが **あったら**、なかの うごきを くりかえすよ。**なくなったら** とまるよ。

ここは 見るだけで だいじょうぶ。**確認（かくにん）したら**、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　ゆきを こわそう。``||agent:破壊させる||``（はかいさせる） を、くりかえしの **なか**に いれよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
while (agent.detect(AgentDetection.Block, FORWARD)) {
    agent.destroy(FORWARD)
}
```

## てじゅん 4

**てじゅん 4**　つぎは まえに うごこう。``||agent:移動させる||``（いどうさせる） を、``||agent:破壊させる||``（はかいさせる） の **した**に つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

#### ~ tutorialhint

```blocks
while (agent.detect(AgentDetection.Block, FORWARD)) {
    agent.destroy(FORWARD)
    agent.move(FORWARD, 1)
}
```

## てじゅん 5

**てじゅん 5**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.destroy(FORWARD)
agent.move(FORWARD, 1)
```

```template
while (agent.detect(AgentDetection.Block, FORWARD)) {
    
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.68
```
