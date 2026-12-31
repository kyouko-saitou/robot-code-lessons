# きみの きょくを つくろう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　がっきや おとを、すきな ものに かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　**くりかえす** かずを ふやすと、きょくが ながく なるよ。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

## てじゅん 4

**てじゅん 4**　みぎしたの みどりの **▶** を おそう。 きいてから、また かえても いいよ。

```ghost
butai.gakki(ButaiGakki.Piano)
butai.oto(ButaiOto.Do)
butai.taiko(ButaiTaiko.Hayai)
```

```template
butai.taiko(ButaiTaiko.Futsuu)
butai.gakki(ButaiGakki.Gita)
butai.kurikaesu(2, function () {
    butai.oto(ButaiOto.Do)
    butai.oto(ButaiOto.Mi)
    butai.oto(ButaiOto.So)
})
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.85
```
