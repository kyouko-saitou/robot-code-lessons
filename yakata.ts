// 公式やしき_やさしい版 の ブロック（文も 中身も 自作）。ワールドの しかけに、色つきの コンクリートで あいずを おくる。この 版だけに 入れる
enum YakataMuki {
    //% block="うえ"
    Ue = SixDirection.Up,
    //% block="した"
    Shita = SixDirection.Down,
    //% block="ひだり"
    Hidari = SixDirection.Left,
    //% block="みぎ"
    Migi = SixDirection.Right
}
enum YakataIro {
    //% block="みずいろ"
    Mizuiro = 0,
    //% block="ピンク"
    Pink = 1,
    //% block="きいろ"
    Kiiro = 2,
    //% block="オレンジ"
    Orange = 3
}
enum YakataRyouri {
    //% block="むぎを かる"
    Karu = 0,
    //% block="こなに する"
    Kona = 1,
    //% block="きじを こねる"
    Koneru = 2,
    //% block="パンを やく"
    Yaku = 3
}
enum YakataTabemono {
    //% block="りんご"
    Ringo = 0,
    //% block="さかな"
    Sakana = 1,
    //% block="スープ"
    Soup = 2
}
//% block="やしき" weight=200 color=#6a3fb5 icon="\uf015"
namespace yakata {
    function send(b: number) {
        blocks.place(b, world(0, 64, 0))
        loops.pause(100)
    }
    /**
     * エージェントを うごかす
     */
    //% blockId=yakata_ugokasu block="エージェントを %d へ %n マス うごかす"
    //% n.min=1 n.max=5 n.defl=1
    export function ugokasu(d: YakataMuki, n: number): void {
        agent.move(d as number, n)
    }
    /**
     * おく ばしょを 1つ ひだりへ
     */
    //% blockId=yakata_hidari block="ひだりへ 1つ すすむ"
    export function hidari(): void {
        send(Block.LightBlueConcrete)
    }
    /**
     * かぼちゃを おく
     */
    //% blockId=yakata_kabocha block="かぼちゃを おく"
    export function kabocha(): void {
        send(Block.LimeConcrete)
    }
    /**
     * きしが レバーを おろす
     */
    //% blockId=yakata_lever block="%iro の レバーを おろす"
    export function lever(iro: YakataIro): void {
        send([Block.LightBlueConcrete, Block.MagentaConcrete, Block.YellowConcrete, Block.OrangeConcrete][iro as number])
    }
    // うえ した ひだり みぎ の じゅんで 0〜3
    function muki4(d: YakataMuki): number {
        if (d == YakataMuki.Ue) return 0
        if (d == YakataMuki.Shita) return 1
        if (d == YakataMuki.Hidari) return 2
        return 3
    }
    const YON = [Block.OrangeConcrete, Block.MagentaConcrete, Block.LightBlueConcrete, Block.YellowConcrete]
    const YON2 = [Block.LimeConcrete, Block.PinkConcrete, Block.GrayConcrete, Block.LightGrayConcrete]
    /**
     * シェフの しごと
     */
    //% blockId=yakata_ryouri block="シェフが %step"
    export function ryouri(step: YakataRyouri): void {
        send(YON[step as number])
    }
    /**
     * いえに たべものを あげる
     */
    //% blockId=yakata_ageru block="いえに %food を %n こ あげる"
    //% n.min=1 n.max=6 n.defl=1
    export function ageru(food: YakataTabemono, n: number): void {
        for (let i = 0; i < n; i++) send(YON[food as number])
    }
    /**
     * となりどうしの おさらを いれかえる
     */
    //% blockId=yakata_sara block="%iro の おさらを いれかえる"
    export function sara(iro: YakataIro): void {
        send([Block.LightBlueConcrete, Block.OrangeConcrete, Block.MagentaConcrete, Block.YellowConcrete][iro as number])
    }
    let hajime = true
    /**
     * ブロックを よこに ならべる
     */
    //% blockId=yakata_naraberu block="ブロックを %n こ ならべる"
    //% n.min=1 n.max=5 n.defl=2
    export function naraberu(n: number): void {
        for (let i = 0; i < n; i++) {
            if (!hajime) send(Block.YellowConcrete)
            hajime = false
            send(Block.LimeConcrete)
        }
    }
    /**
     * おく ばしょを 1だん うえへ
     */
    //% blockId=yakata_ichidan block="1だん うえへ"
    export function ichidan(): void {
        send(Block.OrangeConcrete)
    }
    /**
     * タイルを おす
     */
    //% blockId=yakata_tairu block="タイルを %d へ おす"
    export function tairu(d: YakataMuki): void {
        send(YON[muki4(d)])
    }
    /**
     * おうさまを うごかす
     */
    //% blockId=yakata_ou block="おうさまを %d へ %n マス"
    //% n.min=1 n.max=4 n.defl=1
    export function ou(d: YakataMuki, n: number): void {
        for (let i = 0; i < n; i++) send(YON[muki4(d)])
    }
    /**
     * じょおうを うごかす
     */
    //% blockId=yakata_joou block="じょおうを %d へ %n マス"
    //% n.min=1 n.max=4 n.defl=1
    export function joou(d: YakataMuki, n: number): void {
        for (let i = 0; i < n; i++) send(YON2[muki4(d)])
    }
}
