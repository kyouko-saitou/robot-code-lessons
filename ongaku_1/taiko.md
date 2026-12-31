# たいこを 足そう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　左の **たいこ**の ブロック（**Instrument.Drum** と 書いてある ブロック）を、いちばん **上**に 入れよう。いれたら、**停止**を おして **普通**（ふつう）に かえよう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

#### ~ tutorialhint

```blocks
hoc.drums(Drums.Medium)
hoc._add_instrument_activity(Instrument_Activity.Xylophone)
hoc._add_instrument_activity(Instrument_Activity.Guitar)
hoc.note(Note.La)
hoc.note(Note.Re)
hoc.note(Note.So)
hoc.note(Note.Do)
```

## てじゅん 2

**てじゅん 2**　みぎしたの みどりの **▶** を おそう。

```ghost
hoc.drums(Drums.Medium)
```

```template
hoc._add_instrument_activity(Instrument_Activity.Xylophone)
hoc._add_instrument_activity(Instrument_Activity.Guitar)
hoc.note(Note.La)
hoc.note(Note.Re)
hoc.note(Note.So)
hoc.note(Note.Do)
```

```package
hoc2024-ts=github:ReWrite-Media/hoc2024-ts/n/music
```
