# かいだんを つくろう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　1だんずつ 高く しよう。もう1つ ``||agent:移動させる||`` を、``||agent:移動させる||`` と ``||agent:置かせる||`` の **あいだ**に いれよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    for (let index2 = 0; index2 < 1; index2++) {
        agent.move(FORWARD, 1)
        agent.move(FORWARD, 1)
        agent.place(DOWN)
    }
}
```

## てじゅん 3

**てじゅん 3**　いま いれた ``||agent:移動させる||`` の **前**（まえ）を、**上**（うえ）に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    for (let index2 = 0; index2 < 1; index2++) {
        agent.move(FORWARD, 1)
        agent.move(UP, 1)
        agent.place(DOWN)
    }
}
```

## てじゅん 4

**てじゅん 4**　**うちがわ**の くりかえしの かずを かえよう。**きいろい ゆか**は なんマス？

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

## てじゅん 5

**てじゅん 5**　かどで まがろう。``||agent:向きを 左 に変える||``（むきを ひだりに かえる）を、**うちがわ**の ``||loops:くりかえし||`` の **した**に つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 6** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 1; index++) {
    for (let index2 = 0; index2 < 5; index2++) {
        agent.move(FORWARD, 1)
        agent.move(UP, 1)
        agent.place(DOWN)
    }
    agent.turn(LEFT_TURN)
}
```

## てじゅん 6

**てじゅん 6**　**そとがわ**の くりかえしの かずを かえよう。ゆかの **いろ**は ぜんぶで いくつ？

できたら、みぎの **＞** を おして、**てじゅん 7** へ すすもう。

## てじゅん 7

**てじゅん 7**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.move(FORWARD, 1)
agent.turn(LEFT_TURN)
```

```template
for (let index = 0; index < 1; index++) {
    for (let index2 = 0; index2 < 1; index2++) {
        agent.move(FORWARD, 1)
        agent.place(DOWN)
    }
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.50
```
