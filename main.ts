/**
 * ロボットを うごかす ブロック
 */
//% color="#1b6ac9" icon="\uf544" block="ロボット"
//% weight=100
namespace robo {
    // ワールドへの合図。ワールドの外（ふつうの画面）では 何もおきない
    function signal(id: string) {
        player.execute("scriptevent techne:" + id + " 0")
    }

    /**
     * ▶ を おすと、なかの ブロックが うえから じゅんばんに うごくよ
     */
    //% blockId=robo_go block="▶ を おしたら"
    //% blockHidden=true
    //% weight=100
    export function go(handler: () => void) {
        signal("run")
        loops.pause(800)
        handler()
        loops.pause(400)
        signal("end")
    }

    /**
     * ロボットを じぶんの ところに よぶ
     */
    //% blockId=robo_call block="ロボットを よぶ"
    //% weight=90
    export function call() {
        agent.teleportToPlayer()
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
