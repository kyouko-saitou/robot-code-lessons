# あなを うめよう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　いたを おこう。``||agent:置かせる||``（おかせる）を、``||agent:移動させる||`` の **した**に つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
    agent.place(FORWARD)
}
```

## てじゅん 3

**てじゅん 3**　あなは ロボットの した。``||agent:置かせる||`` の **前**（まえ）を おして、**下**（した）に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
    agent.place(DOWN)
}
```

## てじゅん 4

**てじゅん 4**　くりかえす かずを かえよう。あなは いくつ？

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

## てじゅん 5

**てじゅん 5**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.place(DOWN)
```

```template
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.44
```
