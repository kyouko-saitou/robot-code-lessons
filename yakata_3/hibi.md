# ひびを こわして みずを ながそう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　まずは **そのまま** うごかして みよう。みぎしたの みどりの **▶** を おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　さいごの **ひび**まで、とどいて いないね。いちばん **した**の ブロックの、**うえ**へ いく かずを かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

#### ~ tutorialhint

```blocks
yakata.kowasu(0, YakataMuki.Shita, 1)
yakata.kowasu(1, YakataMuki.Shita, 4)
yakata.kowasu(2, YakataMuki.Ue, 2)
yakata.kowasu(1, YakataMuki.Ue, 2)
```

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```template
yakata.kowasu(0, YakataMuki.Shita, 1)
yakata.kowasu(1, YakataMuki.Shita, 4)
yakata.kowasu(2, YakataMuki.Ue, 2)
yakata.kowasu(1, YakataMuki.Ue, 1)
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.79
```
