# 4つの 色を かこもう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　さっきの コードが、もう1つの ``||loops:くりかえし||`` の なかに はいって いるよ。いちばん **うえ**の かずを かえよう。色は ぜんぶで いくつ？

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.turn(LEFT_TURN)
```

```template
for (let index = 0; index < 1; index++) {
    for (let index2 = 0; index2 < 5; index2++) {
        agent.place(DOWN)
        agent.move(FORWARD, 1)
    }
    agent.turn(LEFT_TURN)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.32
```
