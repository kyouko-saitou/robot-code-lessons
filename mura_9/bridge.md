# はしを なおそう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　おなじ ことを なんども するよ。``||loops:くりかえし||`` を、``||loops:最初だけ||``（さいしょだけ）の なかに いれよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
}
```

## てじゅん 3

**てじゅん 3**　いたを おこう。``||agent:置かせる||``（おかせる）を、``||loops:くりかえし||`` の なかに いれよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
    agent.place(FORWARD)
}
```

## てじゅん 4

**てじゅん 4**　あなは ロボットの した。``||agent:置かせる||`` の **前**（まえ）を おして、**下**（した）に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
    agent.place(DOWN)
}
```

## てじゅん 5

**てじゅん 5**　1マス すすもう。``||agent:移動させる||``（いどう させる）を、``||agent:置かせる||`` の したに つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 6** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
```

## てじゅん 6

**てじゅん 6**　なんかい くりかえす？ はしの あなを かぞえて、しろい まるの **4** を かえよう。（**回**は「かい」）

できたら、みぎの **＞** を おして、**てじゅん 7** へ すすもう。

## てじゅん 7

**てじゅん 7**　みぎしたの みどりの **▶** を おそう。

```ghost
for (let index = 0; index < 4; index++) {
}
agent.place(DOWN)
agent.move(FORWARD, 1)
```

```template
//
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.29
```
