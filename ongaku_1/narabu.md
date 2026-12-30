# 音を ならべよう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　さいしょの 音は **ド**。``||hoc:音符||``（おんぷ） を もう 1つ、**した**に つなげよう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

#### ~ tutorialhint

```blocks
hoc._add_instrument_activity(Instrument_Activity.Guitar)
hoc.note(Note.Do)
hoc.note(Note.Do)
```

## てじゅん 2

**てじゅん 2**　2つめの 音は なんだった？ した の **ド** を おして、かえよう。

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　3つめの 音も、``||hoc:音符||``（おんぷ） を つなげて かえよう。

できたら、みぎの **＞** を おして、**てじゅん 4** へ すすもう。

## てじゅん 4

**てじゅん 4**　みぎしたの みどりの **▶** を おそう。

```ghost
hoc.note(Note.Do)
```

```template
hoc._add_instrument_activity(Instrument_Activity.Guitar)
hoc.note(Note.Do)
```

```package
hoc2024-ts=github:ReWrite-Media/hoc2024-ts/n/music
```
