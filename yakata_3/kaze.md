# かぜの あなを ふさごう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　さいごの あなが ふさがって いないね。もう 1マス **した**だよ。いちばん したの ブロックの かずを かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
yakata.susundeoku(YakataMuki.Migi, 1, YakataMuki.Ue, 0)
yakata.susundeoku(YakataMuki.Migi, 2, YakataMuki.Ue, 1)
yakata.susundeoku(YakataMuki.Migi, 2, YakataMuki.Shita, 1)
```

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```template
yakata.susundeoku(YakataMuki.Migi, 1, YakataMuki.Ue, 0)
yakata.susundeoku(YakataMuki.Migi, 2, YakataMuki.Ue, 1)
yakata.susundeoku(YakataMuki.Migi, 2, YakataMuki.Shita, 0)
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.81
```
