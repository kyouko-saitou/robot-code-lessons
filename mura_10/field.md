# 土を たがやそう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　たがやそう。``||agent:耕させる||``（たがやさせる）を、``||agent:移動させる||`` の **うえ**に いれよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.till(FORWARD)
    agent.move(FORWARD, 1)
}
```

## てじゅん 3

**てじゅん 3**　土は ロボットの した。``||agent:耕させる||`` の **前**（まえ）を おして、**下**（した）に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    agent.till(DOWN)
    agent.move(FORWARD, 1)
}
```

## てじゅん 4

**てじゅん 4**　くりかえす かずを かえよう。土は なんマス？

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

## てじゅん 5

**てじゅん 5**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.till(DOWN)
```

```template
for (let index = 0; index < 1; index++) {
    agent.move(FORWARD, 1)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.32
```
