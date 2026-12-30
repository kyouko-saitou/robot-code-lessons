# きみの きょくを つくろう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　``||hoc:楽器を 追加||``（がっきを ついか） の **ギター**を おして、すきな がっきに かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　**くりかえし**の 中の 音を、すきな 音に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

## てじゅん 4

**てじゅん 4**　**くりかえし**の 数を かえると、きょくが 長く なるよ。

できたら、みぎの **＞** を おして、**てじゅん 5** へ すすもう。

## てじゅん 5

**てじゅん 5**　みぎしたの みどりの **▶** を おそう。 きいてから、また かえても いいよ。

```ghost
hoc.add_instrument(Instrument.Piano)
hoc.note(Note.Do)
hoc.drums(Drums.Fast)
```

```template
hoc.drums(Drums.Medium)
hoc.add_instrument(Instrument.Guitar)
for (let i = 0; i < 2; i++) {
    hoc.note(Note.Do)
    hoc.note(Note.Mi)
    hoc.note(Note.So)
}
```

```package
hoc2024-ts=github:ReWrite-Media/hoc2024-ts/n/music
```
