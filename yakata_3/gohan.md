# いえに ごはんを あげよう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　いえは、まだ おなかが すいて いるみたい。シェフたちが はこぶ **さかなの かず**を かぞえて、かずを かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
yakata.ageru(YakataTabemono.Ringo, 3)
yakata.ageru(YakataTabemono.Sakana, 4)
yakata.ageru(YakataTabemono.Soup, 2)
```

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```template
yakata.ageru(YakataTabemono.Ringo, 3)
yakata.ageru(YakataTabemono.Sakana, 2)
yakata.ageru(YakataTabemono.Soup, 2)
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.77
```
