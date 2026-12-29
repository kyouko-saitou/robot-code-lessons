# ふねつきばを つくろう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　**うえ**の くりかえしの かずを かえよう。まがる てまえまで、くいは なん本？

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、2つの くりかえしの **あいだ**に いれよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
agent.turn(LEFT_TURN)
for (let index = 0; index < 1; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
```

## てじゅん 3

**てじゅん 3**　**した**の くりかえしの かずを かえよう。まがる ところから さきの くいは なん本？

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

## てじゅん 4

**てじゅん 4**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.turn(LEFT_TURN)
```

```template
for (let index = 0; index < 1; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
for (let index = 0; index < 1; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.22
```
