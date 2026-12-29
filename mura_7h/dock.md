# ふねつきばを つくろう

### @explicitHints true
### @flyoutOnly true
### @hideDone true

## てじゅん 1

**てじゅん 1**　はしと おなじ コードだよ。くりかえす かずを かえよう。くいは なん本？

できたら、みぎの **＞** を おして、**てじゅん 2** へ すすもう。

## てじゅん 2

**てじゅん 2**　みぎしたの みどりの **▶** を おそう。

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
robot-code-lessons=github:kyouko-saitou/robot-code-lessons#v0.0.26
```
