# さいごの おそうじ

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。ゴミは ぜんぶ ひろえるかな？

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　1れつめは ピカピカ！ つぎは まがった さきの ゴミも ひろおう。くりかえしの **した**に、``||kame:ひだりを むく||`` ブロックを つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
kame.kurikaesu(5, function () {
    kame.hirou()
    kame.susumu(1)
})
kame.muku(KameMuki.Hidari)
```

## てじゅん 3

**てじゅん 3**　その **した**に、``||kame:くりかえす||`` ブロックを もう 1つ つなげて、うえと **おなじ** なかみに しよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

#### ~ tutorialhint

```blocks
kame.kurikaesu(5, function () {
    kame.hirou()
    kame.susumu(1)
})
kame.muku(KameMuki.Hidari)
kame.kurikaesu(5, function () {
    kame.hirou()
    kame.susumu(1)
})
```

## てじゅん 4

**てじゅん 4**　みぎしたの みどりの **▶** を おそう。

```ghost
kame.muku(KameMuki.Hidari)
kame.kurikaesu(5, function () {
})
kame.hirou()
kame.susumu(1)
```

```template
kame.kurikaesu(5, function () {
    kame.hirou()
    kame.susumu(1)
})
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.87
```
