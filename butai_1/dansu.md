# ロボットに ダンスを おしえよう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　ダンスを おして、すきな ダンスに かえよう。ひだりから ふやしても いいよ。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。 みてから、また かえても いいよ。

```ghost
butai.dansu(ButaiDansu.Kuripa)
```

```template
butai.kurikaesu(2, function () {
    butai.dansu(ButaiDansu.Iruka)
    butai.dansu(ButaiDansu.Kinoko)
})
butai.dansu(ButaiDansu.Goremu)
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.83
```
