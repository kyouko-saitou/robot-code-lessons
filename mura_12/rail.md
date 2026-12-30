# レールを つなごう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　まずは **きいろ**。くりかえす かずを かえよう。きいろは なんマス？

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、``||loops:くりかえし||`` の **した**に つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
    agent.place(DOWN)
}
agent.turn(LEFT_TURN)
```

## てじゅん 4

**てじゅん 4**　つぎは **あお**。あたらしい ``||loops:くりかえし||`` を、いちばん **した**に つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
    agent.place(DOWN)
}
agent.turn(LEFT_TURN)
for (let index = 0; index < 4; index++) {
}
```

## てじゅん 5

**てじゅん 5**　あたらしい くりかえしに ``||agent:移動させる||``（いどう させる）を いれよう。

できたら、みぎの **＞** を おして、**てじゅん 6** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
    agent.place(DOWN)
}
agent.turn(LEFT_TURN)
for (let index = 0; index < 4; index++) {
    agent.move(FORWARD, 1)
}
```

## てじゅん 6

**てじゅん 6**　その したに ``||agent:置かせる||``（おかせる）を つなげて、**前**（まえ）を **下**（した）に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 7** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
    agent.place(DOWN)
}
agent.turn(LEFT_TURN)
for (let index = 0; index < 4; index++) {
    agent.move(FORWARD, 1)
    agent.place(DOWN)
}
```

## てじゅん 7

**てじゅん 7**　あたらしい くりかえしの かずを かえよう。**あお**は なんマス？

できたら、みぎの **＞** を おして、**てじゅん 8** へ すすもう。

## てじゅん 8

**てじゅん 8**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.turn(LEFT_TURN)
for (let index = 0; index < 4; index++) {
}
agent.place(DOWN)
agent.move(FORWARD, 1)
```

```template
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
    agent.place(DOWN)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.38
```
