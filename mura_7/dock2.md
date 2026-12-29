# ひだりに まがろう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、``||loops:くりかえし||`` の **うえ**に いれよう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

#### ~ tutorialhint

```blocks
agent.turn(LEFT_TURN)
for (let index = 0; index < 1; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
```

## てじゅん 2

**てじゅん 2**　くりかえす かずを かえよう。あたらしい くいは なん本？

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.turn(LEFT_TURN)
```

```template
for (let index = 0; index < 1; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.25
```
