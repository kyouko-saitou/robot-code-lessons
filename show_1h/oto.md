# おとを ならべよう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　1つめの おと。``||agent:おかせる||`` を、``||agent:うごかす||`` の **した**に つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
agent.move(FORWARD, 1)
agent.place(FORWARD)
```

## てじゅん 3

**てじゅん 3**　**あか**は ロボットの 左。``||agent:おかせる||`` の **まえ**を おして、**ひだり**に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
agent.move(FORWARD, 1)
agent.place(LEFT)
```

## てじゅん 4

**てじゅん 4**　2つめの おと。``||agent:うごかす||`` と ``||agent:おかせる||`` を、もう 1つずつ したに つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

#### ~ tutorialhint

```blocks
agent.move(FORWARD, 1)
agent.place(LEFT)
agent.move(FORWARD, 1)
agent.place(FORWARD)
```

## てじゅん 5

**てじゅん 5**　**あお**は どっち？ 2つめの ``||agent:おかせる||`` の **まえ**を かえよう。

できたら、みぎの **＞** を おして、**てじゅん 6** へ すすもう。

## てじゅん 6

**てじゅん 6**　3つめの おと。``||agent:うごかす||`` と ``||agent:おかせる||`` を、もう 1つずつ したに つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 7** へ すすもう。

## てじゅん 7

**てじゅん 7**　**きいろ**は どっち？ 3つめの ``||agent:おかせる||`` の **まえ**を かえよう。

できたら、みぎの **＞** を おして、**てじゅん 8** へ すすもう。

## てじゅん 8

**てじゅん 8**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.move(FORWARD, 1)
agent.place(FORWARD)
```

```template
agent.move(FORWARD, 1)
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.54
```
