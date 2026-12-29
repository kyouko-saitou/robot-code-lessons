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

    let called = 0          // 「ロボットを よぶ」を つかったか

    // ロボットの いる場所（ワールドの しくみからは エージェントが 見えないので、こちらから 知らせる）
    function place(): string {
        const p = agent.getPosition()
        return p.getValue(Axis.X) + "," + p.getValue(Axis.Y) + "," + p.getValue(Axis.Z) + "," + called
    }

    // 出発の場所へ。章は z = 0, 80, 160 に ならんでいて、出発は x = 6・東むき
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
        for (let i = 0; i < n; i++) agent.move(SixDirection.Forward, 1)
    }

    /**
     * ロボットが みぎを むく
     */
    //% blockId=robo_right block="みぎを むく"
    //% weight=70
    export function right() {
        agent.turn(TurnDirection.Right)
    }

    /**
     * ロボットが ひだりを むく
     */
    //% blockId=robo_left block="ひだりを むく"
    //% weight=60
    export function left() {
        agent.turn(TurnDirection.Left)
    }
}
