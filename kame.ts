// 「どうぶつ レスキュー（ためし）」の ブロック（文も 中身も 自作）。この 版だけに 入れる。make_kame.py が 書き出す
enum KameMuki {
    //% block="みぎ"
    Migi = 0,
    //% block="ひだり"
    Hidari = 1
}
//% block="エージェント" weight=200 color=#0e7c7b icon="\uf544"
namespace kame {
    /**
     * まえへ すすむ
     */
    //% blockId=kame_susumu block="まえへ %n マス すすむ"
    //% n.min=1 n.max=10 n.defl=1 weight=100
    export function susumu(n: number): void {
        agent.move(FORWARD, n)
    }
    /**
     * その ばで むきを かえる
     */
    //% blockId=kame_muku block="%d を むく" weight=90
    export function muku(d: KameMuki): void {
        agent.turn(d == KameMuki.Migi ? RIGHT_TURN : LEFT_TURN)
    }
    /**
     * まえの まるたを こわす
     */
    //% blockId=kame_kowasu block="まるたを こわす" weight=80
    export function kowasu(): void {
        agent.destroy(FORWARD)
    }
    /**
     * まえの ゴミを ひろう
     */
    //% blockId=kame_hirou block="ゴミを ひろう" weight=70
    export function hirou(): void {
        agent.destroy(FORWARD)
        agent.collectAll()
    }
    /**
     * なかの ブロックを くりかえす
     */
    //% blockId=kame_kurikaesu block="%n かい くりかえす"
    //% n.min=1 n.max=10 n.defl=5 weight=60
    //% handlerStatement=true
    export function kurikaesu(n: number, handler: () => void): void {
        for (let i = 0; i < n; i++) handler()
    }

    // ---- ブロックに 出ない したじたく ----
    // ▶ を おすと、子どもの コードの まえに ワールドへ しらせる（ワールドが スタートに もどす）。うごきが とまったら、いる ばしょを しらせる
    function where(): string {
        const p = agent.getPosition()
        return p.getValue(Axis.X) + "," + p.getValue(Axis.Y) + "," + p.getValue(Axis.Z) + "," + agent.getOrientation()
    }
    function ready() {
        player.execute("scriptevent kame:run 0")
        loops.pause(1500)
        loops.runInBackground(() => {
            let last = ""
            let still = 0
            let all = 0
            while (still < 6 && all < 150) {
                loops.pause(400)
                const now = where()
                still = now == last ? still + 1 : 0
                last = now
                all += 1
            }
            player.execute("scriptevent kame:end " + last)
        })
    }
    ready()
}
