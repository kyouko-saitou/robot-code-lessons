# はしを なおそう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　おなじ ことを なんども するよ。``||loops:くりかえし||`` を、``||loops:最初だけ||`` の なかに いれよう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
}
```

## てじゅん 2

**てじゅん 2**　いたを おく ブロック ``||agent:下 へ 置かせる||`` を、``||loops:くりかえし||`` の なかに いれよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
    agent.place(DOWN)
}
```

## てじゅん 3

**てじゅん 3**　すすむ ブロック ``||agent:前 に 1 ブロック移動させる||`` を、その したに つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
for (let index = 0; index < 4; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
```

## てじゅん 4

**てじゅん 4**　くりかえす かずを かえよう。はしの あなは なんマス？ しろい まるの すうじを おして かえよう。

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

## てじゅん 5

**てじゅん 5**　みぎしたの みどりの **▶** を おそう。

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
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.21
```
