# まちがいを なおそう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　1マスで とまったね。ロボットが まえに すすめるように、ブロックを 1つ いれて なおそう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

## てじゅん 4

**てじゅん 4**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.move(FORWARD, 1)
```

```template
while (agent.detect(AgentDetection.Block, FORWARD)) {
    agent.destroy(FORWARD)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.68
```
