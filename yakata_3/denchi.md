# カーテンの スイッチを いれよう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　さいごの 1つが、あなから ずれて いるね。いちばん **した**の、**みぎ**へ いく かずを かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
yakata.susundeoku(YakataMuki.Migi, 0, YakataMuki.Ue, 0)
yakata.susundeoku(YakataMuki.Migi, 4, YakataMuki.Ue, 0)
yakata.susundeoku(YakataMuki.Hidari, 2, YakataMuki.Ue, 2)
yakata.susundeoku(YakataMuki.Hidari, 2, YakataMuki.Ue, 2)
yakata.susundeoku(YakataMuki.Migi, 4, YakataMuki.Ue, 0)
```

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```template
yakata.susundeoku(YakataMuki.Migi, 0, YakataMuki.Ue, 0)
yakata.susundeoku(YakataMuki.Migi, 4, YakataMuki.Ue, 0)
yakata.susundeoku(YakataMuki.Hidari, 2, YakataMuki.Ue, 2)
yakata.susundeoku(YakataMuki.Hidari, 2, YakataMuki.Ue, 2)
yakata.susundeoku(YakataMuki.Migi, 3, YakataMuki.Ue, 0)
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.81
```
