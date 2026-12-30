# ふねつきばを つくろう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　コードを 見やすく しよう。すぐ したに ある **－** を、1かい おそう。

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　はしと おなじ コードだよ。くりかえす かずを かえよう。くいは なん本？

できたら、みぎの **＞** を おして、**てじゅん 3** へ すすもう。

## てじゅん 3

**てじゅん 3**　みぎしたの みどりの **▶** を おそう。

```ghost
agent.place(DOWN)
```

```template
for (let index = 0; index < 1; index++) {
    agent.place(DOWN)
    agent.move(FORWARD, 1)
}
```

```package
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.57
```
