# ゴミを ひろおう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。エージェントは すすめるかな？

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　ゴミが じゃまで すすめないね。``||kame:ゴミを ひろう||`` ブロックを、``||kame:くりかえす||`` の なかの いちばん **うえ**に いれよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
kame.kurikaesu(5, function () {
    kame.hirou()
    kame.susumu(1)
})
```

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```ghost
kame.hirou()
```

```template
kame.kurikaesu(5, function () {
    kame.susumu(1)
})
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.87
```
