# まがりかどの ある あな

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　こおりを ほって、かどで **ひだり**に まがろう。コードは **じぶんで** つくって みてね。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.destroy(FORWARD)
agent.move(FORWARD, 1)
agent.turn(LEFT_TURN)
```

```template
while (agent.detect(AgentDetection.Block, FORWARD)) {
    
}
while (agent.detect(AgentDetection.Block, FORWARD)) {
    
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.69
```
