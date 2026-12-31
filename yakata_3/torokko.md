# トロッコを しゅっぱつ させよう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　クリーパーが ちがう みちに いっちゃった！ ならんで いる **クリーパーの かず**を かぞえて、かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
yakata.torokko(YakataOkyaku.Sukeruton, 1)
yakata.torokko(YakataOkyaku.Zombi, 1)
yakata.torokko(YakataOkyaku.Sukeruton, 1)
yakata.torokko(YakataOkyaku.Kuripa, 2)
yakata.torokko(YakataOkyaku.Zombi, 2)
```

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```template
yakata.torokko(YakataOkyaku.Sukeruton, 1)
yakata.torokko(YakataOkyaku.Zombi, 1)
yakata.torokko(YakataOkyaku.Sukeruton, 1)
yakata.torokko(YakataOkyaku.Kuripa, 1)
yakata.torokko(YakataOkyaku.Zombi, 2)
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.81
```
