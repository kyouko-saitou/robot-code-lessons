# ほねを もどそう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　``||agent:移動させる||`` の **1** を かえよう。ロボットから **きいろい あな**まで、なんマス すすむ？

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　くりかえす かずを かえよう。きいろい あなは いくつ？

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

## てじゅん 4

**てじゅん 4**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.place(DOWN)
```

```template
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
    agent.place(DOWN)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.50
```
