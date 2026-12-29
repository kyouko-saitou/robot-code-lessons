# はしを なおそう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　おなじ ことを なんども するよ。``||loops:くりかえし||`` を、``||loops:最初だけ||``（さいしょだけ）の なかに いれよう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
}
```

## てじゅん 2

**てじゅん 2**　いたを おこう。``||agent:置かせる||``（おかせる）を、``||loops:くりかえし||`` の なかに いれよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
    agent.place(FORWARD)
}
```

## てじゅん 3

**てじゅん 3**　あなは ロボットの した。``||agent:置かせる||`` の **前**（まえ）を おして、**下**（した）に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
    agent.place(DOWN)
}
```

## てじゅん 4

**てじゅん 4**　1マス すすもう。``||agent:移動させる||``（いどう させる）を、``||agent:置かせる||`` の したに つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
```

## てじゅん 5

**てじゅん 5**　なんかい くりかえす？ はしの あなを かぞえて、しろい まるの **4** を かえよう。

できたら、みぎの **＞** を おして、**てじゅん 6** へ すすもう。

## てじゅん 6

**てじゅん 6**　みぎしたの みどりの **▶** を おそう。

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
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.22
```
