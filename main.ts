/**
 * ロボットを うごかす ブロック
 */
//% color="#1b6ac9" icon="\uf544" block="ロボット"
//% weight=100
namespace robo {
    // ワールドへの合図。ワールドの外（ふつうの画面）では 何もおきない
    function signal(id: string, message: string) {
        player.execute("scriptevent techne:" + id + " " + message)
    }

    let dead = false        // ようがんに おちたか
    let asked = 0           // コードに 書かれた マスの 合計（ようがんに おちても 数える）
    let prog = ""           // コードの 形（w4.r.w3 など）。もういちど ひらく時に おなじ ブロックを 入れておくため
    let quiet = false       // くりかえしの 2かいめからは 形に 書かない
    function note(s: string) {
        if (!quiet) prog += s + "."
    }
    let called = 0          // 「ロボットを よぶ」を つかったか

    // ロボットの いる場所（ワールドの しくみからは エージェントが 見えないので、こちらから 知らせる）
    function place(): string {
        const p = agent.getPosition()
        return p.getValue(Axis.X) + "," + p.getValue(Axis.Y) + "," + p.getValue(Axis.Z) + "," + called + "," + asked + "," + prog
    }

    // 出発の場所へ。章は z = 0, 80, 160, 240, 320 に ならんでいて、出発は x = 6・東むき
    function home() {
        const z = Math.max(0, Math.round(player.position().getValue(Axis.Z) / 80)) * 80
        agent.teleportToPlayer()
        agent.teleport(world(6, 0, z), CompassDirection.East)
    }

    /**
     * ▶ を おすと、なかの ブロックが うえから じゅんばんに うごくよ
     */
    //% blockId=robo_go block="▶ を おしたら"
    //% weight=100
    export function go(handler: () => void) {
        called = 0
        asked = 0
        prog = ""
        quiet = false
        dead = false
        signal("run", "0")
        home()
        loops.pause(1200)
        handler()
        loops.pause(1000)
        signal("end", place())
    }

    /**
     * ロボットを じぶんの ところに よぶ
     */
    //% blockId=robo_call block="ロボットを よぶ"
    //% weight=90
    export function call() {
        if (dead) return
        agent.teleportToPlayer()
        agent.move(SixDirection.Forward, 2)     // かさなると 見えないので、すこし まえの よこへ
        agent.move(SixDirection.Right, 1)
        called = 1
    }

    /**
     * ロボットが まえに すすむ
     * @param n なんマス すすむか
     */
    //% blockId=robo_walk block="まえに %n マス すすむ"
    //% n.min=1 n.max=10 n.defl=1
    //% weight=80
    export function walk(n: number) {
        asked += n
        note("w" + n)
        for (let i = 0; i < n; i++) {
            if (dead) return
            agent.move(SixDirection.Forward, 1)
            const under = agent.inspect(AgentInspection.Block, SixDirection.Down)
            if (under >= 8 && under <= 11) {       // みず・ようがん（ながれる・とまっている）
                dead = true
                agent.move(SixDirection.Down, 1)
            }
            signal("step", place())
        }
    }

    /**
     * ロボットが みぎを むく
     */
    //% blockId=robo_right block="みぎを むく"
    //% weight=70
    export function right() {
        note("r")
        if (!dead) agent.turn(TurnDirection.Right)
    }

    /**
     * ロボットが ひだりを むく
     */
    //% blockId=robo_left block="ひだりを むく"
    //% weight=60
    export function left() {
        note("l")
        if (!dead) agent.turn(TurnDirection.Left)
    }

    /**
     * ロボットが まえの いわを ほる
     */
    //% blockId=robo_dig block="まえを ほる"
    //% weight=50
    export function dig() {
        note("d")
        if (dead) return
        agent.destroy(SixDirection.Forward)
        signal("dig", place())
        loops.pause(300)        // ほれた ようすを 見せてから つぎへ
    }

    /**
     * なかの ブロックを なんども くりかえす
     * @param n なんかい くりかえすか
     */
    //% blockId=robo_times block="%n かい くりかえす"
    //% n.min=1 n.max=10 n.defl=2
    //% handlerStatement=true
    //% weight=40
    export function times(n: number, handler: () => void) {
        note("x" + n)
        const q = quiet
        for (let i = 0; i < n; i++) {
            if (i > 0) quiet = true
            handler()
        }
        quiet = q
        note("e")
    }

    /**
     * 1マス すすむたびに、したに いたを おく
     * @param n なんマス すすむか
     */
    //% blockId=robo_lay block="いたを おいて %n マス すすむ"
    //% n.min=1 n.max=10 n.defl=1
    //% weight=45
    export function lay(n: number) {
        asked += n
        note("b" + n)
        for (let i = 0; i < n; i++) {
            if (dead) return
            agent.move(SixDirection.Forward, 1)
            signal("put", place())              // いたは ワールドの しくみが おく（もちものが なくても おける）
            loops.pause(250)
        }
    }
}
