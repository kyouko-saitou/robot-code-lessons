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
enum YakataZairyou {
    //% block="ネザーウォート"
    Wart = 0,
    //% block="ファントムの まく"
    Maku = 1,
    //% block="クモの め"
    Me = 2
}
enum YakataHana {
    //% block="あかい"
    Akai = 0,
    //% block="きいろい"
    Kiiroi = 1,
    //% block="あおい"
    Aoi = 2
}
enum YakataDoubutsu {
    //% block="にわとり"
    Niwatori = 0,
    //% block="ひつじ"
    Hitsuji = 1,
    //% block="うし"
    Ushi = 2
}
enum YakataOkyaku {
    //% block="ゾンビ"
    Zombi = 0,
    //% block="スケルトン"
    Sukeruton = 1,
    //% block="クリーパー"
    Kuripa = 2
}
enum YakataHikari {
    //% block="みずいろ"
    Mizuiro = 0,
    //% block="ピンク"
    Pink = 1,
    //% block="みどり"
    Midori = 2,
    //% block="きいろ"
    Kiiro = 3
}
enum YakataObi {
    //% block="みどり"
    Midori = 0,
    //% block="きいろ"
    Kiiro = 1,
    //% block="あか"
    Aka = 2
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
    /**
     * ねんどを うごかす
     */
    //% blockId=yakata_nendo block="ねんどを %d へ %n マス"
    //% n.min=1 n.max=5 n.defl=1
    export function nendo(d: YakataMuki, n: number): void {
        agent.move(d as number, n)
    }
    /**
     * ゴーレムが まえへ すすむ
     */
    //% blockId=yakata_golem block="ゴーレムが %n ぽ すすむ"
    //% n.min=1 n.max=6 n.defl=1
    export function golem(n: number): void {
        for (let i = 0; i < n; i++) send(Block.OrangeConcrete)
    }
    /**
     * ゆかが もどるまで まつ
     */
    //% blockId=yakata_matsu block="ゆかが もどるまで まつ"
    export function matsu(): void {
        send(Block.MagentaConcrete)
    }
    /**
     * おなべに いれる
     */
    //% blockId=yakata_ireru block="おなべに %z を いれる"
    export function ireru(z: YakataZairyou): void {
        send(YON[z as number])
    }
    /**
     * すすんで、ひびを こわす
     */
    //% blockId=yakata_kowasu block="みぎへ %a マス %d へ %b マス すすんで こわす"
    //% inlineInputMode=inline
    //% a.min=0 a.max=4 a.defl=1
    //% b.min=1 b.max=5 b.defl=1
    export function kowasu(a: number, d: YakataMuki, b: number): void {
        for (let i = 0; i < a; i++) send(Block.YellowConcrete)
        for (let i = 0; i < b; i++) send(YON[muki4(d)])
        send(Block.LimeConcrete)
    }
    /**
     * まえへ すすみながら みちを つくる
     */
    //% blockId=yakata_michi block="まえへ みちを %n マス つくる"
    //% n.min=1 n.max=6 n.defl=2
    export function michi(n: number): void {
        for (let i = 0; i < n; i++) {
            send(Block.OrangeConcrete)
            send(Block.LimeConcrete)
        }
    }
    /**
     * よこへ うごく
     */
    //% blockId=yakata_yoko block="よこの %d へ %n マス"
    //% n.min=1 n.max=2 n.defl=1
    export function yoko(d: YakataMuki, n: number): void {
        for (let i = 0; i < n; i++) send(YON[muki4(d)])
    }
    let hanaMigi = true
    /**
     * はなを よこ 1れつに うえる
     */
    //% blockId=yakata_hana block="%iro はなを 1れつ うえる"
    export function hana(iro: YakataHana): void {
        for (let i = 0; i < 6; i++) {
            if (i > 0) send(hanaMigi ? Block.YellowConcrete : Block.LightBlueConcrete)
            send([Block.LimeConcrete, Block.PinkConcrete, Block.GrayConcrete][iro as number])
        }
        hanaMigi = !hanaMigi
    }
    /**
     * つぎの れつへ
     */
    //% blockId=yakata_retsu block="てまえの れつへ"
    export function retsu(): void {
        send(Block.MagentaConcrete)
    }
    /**
     * いろの ブロックを おとす
     */
    //% blockId=yakata_otosu block="%iro の ブロックを %n こ おとす"
    //% n.min=1 n.max=5 n.defl=1
    export function otosu(iro: YakataIro, n: number): void {
        for (let i = 0; i < n; i++) send([Block.LightBlueConcrete, Block.MagentaConcrete, Block.YellowConcrete, Block.LimeConcrete][iro as number])
    }
    /**
     * はかりに どうぶつを のせる
     */
    //% blockId=yakata_noseru block="はかりに %d を %n ひき のせる"
    //% n.min=1 n.max=5 n.defl=1
    export function noseru(d: YakataDoubutsu, n: number): void {
        for (let i = 0; i < n; i++) {
            mobs.spawn([10, 13, 11][d as number], world(-18, 77, 162))
            loops.pause(100)
        }
    }
    /**
     * トロッコを しゅっぱつ させる
     */
    //% blockId=yakata_torokko block="%o を %n にん しゅっぱつ"
    //% n.min=1 n.max=4 n.defl=1
    export function torokko(o: YakataOkyaku, n: number): void {
        for (let i = 0; i < n; i++) send(YON[o as number])
    }
    /**
     * しつじが まえへ あるく
     */
    //% blockId=yakata_aruku block="しつじが まえへ %n ぽ あるく"
    //% n.min=1 n.max=5 n.defl=1
    export function aruku(n: number): void {
        for (let i = 0; i < n; i++) send(Block.OrangeConcrete)
    }
    /**
     * しつじが ダイヤの ブロックへ テレポートする
     */
    //% blockId=yakata_terepo block="しつじが ダイヤの ブロックへ テレポート"
    export function terepo(): void {
        send(Block.MagentaConcrete)
    }
    /**
     * しつじが レバーを おろす
     */
    //% blockId=yakata_orosu block="しつじが レバーを おろす"
    export function orosu(): void {
        send(Block.LightBlueConcrete)
    }
    /**
     * しつじを めいろで うごかす
     */
    //% blockId=yakata_shitsuji block="しつじが %d へ %n マス"
    //% n.min=1 n.max=6 n.defl=1
    export function shitsuji(d: YakataMuki, n: number): void {
        for (let i = 0; i < n; i++) send(YON[muki4(d)])
    }
    /**
     * ひかりを つける
     */
    //% blockId=yakata_hikari block="%iro の ひかりを つける"
    export function hikari(iro: YakataHikari): void {
        send([Block.LightBlueConcrete, Block.PinkConcrete, Block.LimeConcrete, Block.YellowConcrete][iro as number])
    }
    /**
     * したから つみあげて、いちばん したへ もどる
     */
    //% blockId=yakata_tsumu block="ブロックを %n だん つむ"
    //% n.min=1 n.max=3 n.defl=1
    export function tsumu(n: number): void {
        for (let i = 0; i < n; i++) {
            if (i > 0) send(Block.OrangeConcrete)
            send(Block.LimeConcrete)
        }
        for (let i = 1; i < n; i++) send(Block.MagentaConcrete)
    }
    /**
     * すすんでから ブロックを おく
     */
    //% blockId=yakata_susundeoku block="%d へ %a マス %e へ %b マス すすんで おく"
    //% inlineInputMode=inline
    //% a.min=0 a.max=4 a.defl=1
    //% b.min=0 b.max=3 b.defl=1
    export function susundeoku(d: YakataMuki, a: number, e: YakataMuki, b: number): void {
        for (let i = 0; i < a; i++) send(YON[muki4(d)])
        for (let i = 0; i < b; i++) send(YON[muki4(e)])
        send(Block.LimeConcrete)
    }
    /**
     * かべを 1つ こわす
     */
    //% blockId=yakata_kabe block="かべを 1つ こわす"
    export function kabe(): void {
        send(Block.LimeConcrete)
    }
    /**
     * となりから じゅんばんに あかりを つける
     */
    //% blockId=yakata_akari block="あかりを %n こ つける"
    //% n.min=1 n.max=6 n.defl=1
    export function akari(n: number): void {
        for (let i = 0; i < n; i++) {
            send(Block.YellowConcrete)
            send(Block.LimeConcrete)
        }
    }
    /**
     * おびを よこに ずらす
     */
    //% blockId=yakata_obi block="%iro の おびを ひだりへ %n かい ずらす"
    //% n.min=1 n.max=5 n.defl=1
    export function obi(iro: YakataObi, n: number): void {
        for (let i = 0; i < n; i++) send([Block.OrangeConcrete, Block.LightBlueConcrete, Block.LimeConcrete][iro as number])
    }
}
