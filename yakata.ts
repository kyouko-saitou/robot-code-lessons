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
}
