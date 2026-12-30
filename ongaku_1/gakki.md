# がっきを えらぼう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　いまの がっきは **鐘**（かね）。``||hoc:楽器を 追加||``（がっきを ついか） の **鐘**を おして、見本で なっていた がっきに かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```template
hoc._add_instrument_activity(Instrument_Activity.Bells)
hoc.note(Note.La)
hoc.note(Note.Re)
hoc.note(Note.So)
hoc.note(Note.Do)
```

```package
hoc2024-ts=github:ReWrite-Media/hoc2024-ts/n/music
```
