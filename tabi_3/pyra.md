# はしらを つもう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　上に うごかそう。``||agent:移動させる||`` の **前**（まえ）を おして、**上**（うえ）に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.move(UP, 1)
}
```

## てじゅん 3

**てじゅん 3**　石を おこう。``||agent:置かせる||``（おかせる）を、``||agent:移動させる||`` の **した**に つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.move(UP, 1)
    agent.place(FORWARD)
}
```

## てじゅん 4

**てじゅん 4**　石は ロボットの した。``||agent:置かせる||`` の **前**（まえ）を おして、**下**（した）に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.move(UP, 1)
    agent.place(DOWN)
}
```

## てじゅん 5

**てじゅん 5**　くりかえす かずを かえよう。**きいろい しるし**は いくつ？

できたら、みぎの **＞** を おして、**てじゅん 6** へ すすもう。

## てじゅん 6

**てじゅん 6**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.place(DOWN)
```

```template
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.47
```
