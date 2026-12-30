# きいろに いたを おこう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　くりかえす かずを かえよう。**きいろ**は なんマス？ ロボットの まえから かぞえてね。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　さいごに まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、``||loops:くりかえし||`` の **した**に つなげよう。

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

**てじゅん 4**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.turn(LEFT_TURN)
```

```template
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
    agent.place(DOWN)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.56
```
