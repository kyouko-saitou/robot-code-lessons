// 「ロボットの ショー」の ブロック（文も 中身も 自作）。この 版だけに 入れる。make_butai.py が 書き出す
enum ButaiGakki {
    //% block="ピアノ"
    Piano = 0,
    //% block="ギター"
    Gita = 1,
    //% block="もっきん"
    Mokkin = 2,
    //% block="かね"
    Kane = 3,
    //% block="ふえ"
    Fue = 4,
    //% block="ベース"
    Besu = 5,
    //% block="シンセ"
    Shinse = 6,
    //% block="むらびと"
    Murabito = 7
}
enum ButaiKeikoGakki {
    //% block="ギター"
    Gita = 0,
    //% block="もっきん"
    Mokkin = 1,
    //% block="かね"
    Kane = 2
}
enum ButaiOto {
    //% block="ド"
    Do = 0,
    //% block="レ"
    Re = 1,
    //% block="ミ"
    Mi = 2,
    //% block="ファ"
    Fa = 3,
    //% block="ソ"
    So = 4,
    //% block="ラ"
    Ra = 5,
    //% block="シ"
    Shi = 6
}
enum ButaiTaiko {
    //% block="ゆっくり"
    Yukkuri = 0,
    //% block="ふつう"
    Futsuu = 1,
    //% block="はやい"
    Hayai = 2,
    //% block="とめる"
    Nashi = 3
}
enum ButaiDansu {
    //% block="ゴーレム ダンス"
    Goremu = 1,
    //% block="イルカ ダンス"
    Iruka = 2,
    //% block="ウィザー ダンス"
    Wiza = 3,
    //% block="きのこ ダンス"
    Kinoko = 4,
    //% block="ブレイズ ダンス"
    Bureizu = 5,
    //% block="クリーパー ダンス"
    Kuripa = 6,
    //% block="ラヴェジャー ダンス"
    Raveja = 7,
    //% block="ホグリン ダンス"
    Hogurin = 8,
    //% block="ほりほり ダンス"
    Horihori = 9,
    //% block="アレックス ダンス"
    Arekkusu = 10,
    //% block="ウォーデン ダンス"
    Woden = 11
}
enum ButaiKeikoDansu {
    //% block="ゴーレム ダンス"
    Goremu = 1,
    //% block="イルカ ダンス"
    Iruka = 2,
    //% block="ウィザー ダンス"
    Wiza = 3,
    //% block="きのこ ダンス"
    Kinoko = 4
}
enum ButaiNingyou {
    //% block="1ばん"
    Ichi = 1,
    //% block="2ばん"
    Ni = 2,
    //% block="3ばん"
    San = 3,
    //% block="4ばん"
    Yon = 4
}
enum ButaiAtama {
    //% block="うちゅうの ヘルメット"
    Uchuu = 6,
    //% block="カウボーイの ぼうし"
    Kauboi = 5,
    //% block="こうじの ヘルメット"
    Kouji = 8,
    //% block="きしの かぶと"
    Kishi = 2,
    //% block="バレリーナの かんむり"
    Barerina = 9,
    //% block="スターの ぼうし"
    Suta = 1,
    //% block="サングラス"
    Sangurasu = 3,
    //% block="めがね"
    Megane = 4,
    //% block="やきゅうの ぼうし"
    Yakyuu = 7
}
enum ButaiKarada {
    //% block="うちゅうふく"
    Uchuu = 4,
    //% block="カウボーイの シャツ"
    Kauboi = 3,
    //% block="こうじの ベスト"
    Kouji = 2,
    //% block="きしの よろい"
    Kishi = 5,
    //% block="バレリーナの ふく"
    Barerina = 9,
    //% block="スターの ふく"
    Suta = 1,
    //% block="ジャンパー"
    Janpa = 6,
    //% block="みどりの Tシャツ"
    Midori = 7,
    //% block="バスケの ふく"
    Basuke = 8
}
enum ButaiAshi {
    //% block="うちゅうの ズボン"
    Uchuu = 5,
    //% block="カウボーイの ズボン"
    Kauboi = 4,
    //% block="こうじの ズボン"
    Kouji = 8,
    //% block="きしの ズボン"
    Kishi = 3,
    //% block="バレリーナの スカート"
    Barerina = 9,
    //% block="スターの ズボン"
    Suta = 1,
    //% block="みずぎの ズボン"
    Mizugi = 2,
    //% block="はんズボン"
    Hanzubon = 6,
    //% block="くろい ブーツ"
    Butsu = 7
}
enum ButaiKagiAtama {
    //% block="うちゅうの ヘルメット"
    Uchuu = 6,
    //% block="カウボーイの ぼうし"
    Kauboi = 5,
    //% block="こうじの ヘルメット"
    Kouji = 8,
    //% block="きしの かぶと"
    Kishi = 2,
    //% block="バレリーナの かんむり"
    Barerina = 9
}
enum ButaiKagiKarada {
    //% block="うちゅうふく"
    Uchuu = 4,
    //% block="カウボーイの シャツ"
    Kauboi = 3,
    //% block="こうじの ベスト"
    Kouji = 2,
    //% block="きしの よろい"
    Kishi = 5,
    //% block="バレリーナの ふく"
    Barerina = 9
}
enum ButaiKagiAshi {
    //% block="うちゅうの ズボン"
    Uchuu = 5,
    //% block="カウボーイの ズボン"
    Kauboi = 4,
    //% block="こうじの ズボン"
    Kouji = 8,
    //% block="きしの ズボン"
    Kishi = 3,
    //% block="バレリーナの スカート"
    Barerina = 9
}
enum ButaiBasho {
    //% block="さむい もり"
    Samuimori = 2,
    //% block="さばく"
    Sabaku = 3,
    //% block="ジャングル"
    Janguru = 4,
    //% block="もり"
    Mori = 5,
    //% block="うみ"
    Umi = 6,
    //% block="そうげん"
    Sougen = 1,
    //% block="ネザー"
    Neza = 7,
    //% block="エンド"
    Endo = 8,
    //% block="まち"
    Machi = 9,
    //% block="うちゅう"
    Uchuu = 10
}
enum ButaiJikan {
    //% block="ひる"
    Hiru = 2,
    //% block="ゆうがた"
    Yuugata = 3,
    //% block="よる"
    Yoru = 4,
    //% block="あさ"
    Asa = 1
}
enum ButaiTenki {
    //% block="はれ"
    Hare = 1,
    //% block="あめ"
    Ame = 3,
    //% block="ゆき"
    Yuki = 4,
    //% block="くもり"
    Kumori = 2,
    //% block="かみなり"
    Kaminari = 5
}
enum ButaiDaihonBasho {
    //% block="さむい もり"
    Samuimori = 2,
    //% block="さばく"
    Sabaku = 3,
    //% block="ジャングル"
    Janguru = 4
}
enum ButaiDaihonJikan {
    //% block="ひる"
    Hiru = 2,
    //% block="ゆうがた"
    Yuugata = 3,
    //% block="よる"
    Yoru = 4
}
enum ButaiDaihonTenki {
    //% block="はれ"
    Hare = 1,
    //% block="あめ"
    Ame = 3,
    //% block="ゆき"
    Yuki = 4
}
//% block="ショー" weight=200 color=#0b3d91 icon="\uf001"
namespace butai {
    function send(s: string) { player.execute("scoreboard players " + s) }
    function add(name: string) {
        send("set " + name + " song.inst 01")
        loops.pause(50)
    }
    function three(kind: string, names: string[], v: number[]) {
        for (let i = 0; i < 3; i++) {
            send("set " + names[i] + " " + kind + ".var " + v[i])
            loops.pause(50)
        }
    }
    /**
     * がっきを たす
     */
    //% blockId=butai_gakki block="がっきを たす %g"
    export function gakki(g: ButaiGakki): void {
        add(["piano", "guitar", "xylophone", "bells", "flute", "bass", "synth", "villager"][g as number])
    }
    /**
     * がっきを たす
     */
    //% blockId=butai_keiko_gakki block="がっきを たす %g"
    export function keikoGakki(g: ButaiKeikoGakki): void {
        add(["guitar", "xylophone", "bells"][g as number])
    }
    /**
     * おとを 1つ ならす
     */
    //% blockId=butai_oto block="おと %o"
    export function oto(o: ButaiOto): void {
        send("reset * song.key")
        send("set " + ["do", "re", "mi", "fa", "so", "la", "ti"][o as number] + " song.key 01")
        loops.pause(50)
    }
    /**
     * たいこの はやさを きめる
     */
    //% blockId=butai_taiko block="たいこ %t"
    export function taiko(t: ButaiTaiko): void {
        send("reset * song.drums")
        if (t != ButaiTaiko.Nashi) send("set " + ["slow", "medium", "fast", ""][t as number] + " song.drums 01")
        loops.pause(50)
    }
    /**
     * なかの ブロックを くりかえす
     */
    //% blockId=butai_kurikaesu block="%n かい くりかえす"
    //% n.min=1 n.max=5 n.defl=2
    //% handlerStatement=true
    export function kurikaesu(n: number, handler: () => void): void {
        for (let i = 0; i < n; i++) handler()
    }
    /**
     * にんぎょうが おどる
     */
    //% blockId=butai_ningyou block="%s の にんぎょうが %d"
    export function ningyou(s: ButaiNingyou, d: ButaiKeikoDansu): void {
        send("set move dance.var " + ((s as number) * 100 + (d as number)))
        loops.pause(50)
    }
    /**
     * ロボットが おどる
     */
    //% blockId=butai_dansu block="ロボットが %d"
    export function dansu(d: ButaiDansu): void {
        send("set move dance.var " + (d as number))
        loops.pause(50)
    }
    /**
     * カギに あわせて ふくを えらぶ
     */
    //% blockId=butai_kagi block="あたま %u からだ %m あし %l"
    //% inlineInputMode=external
    export function kagi(u: ButaiKagiAtama, m: ButaiKagiKarada, l: ButaiKagiAshi): void {
        three("costume", ["upper", "middle", "lower"], [u as number, m as number, l as number])
    }
    /**
     * ロボットが きがえる
     */
    //% blockId=butai_kigae block="あたま %u からだ %m あし %l"
    //% inlineInputMode=external
    export function kigae(u: ButaiAtama, m: ButaiKarada, l: ButaiAshi): void {
        three("costume", ["upper", "middle", "lower"], [u as number, m as number, l as number])
    }
    /**
     * だいほんの とおりに ぶたいを かざる
     */
    //% blockId=butai_daihon block="ばしょ %b じかん %t てんき %w"
    //% inlineInputMode=external
    export function daihon(b: ButaiDaihonBasho, t: ButaiDaihonJikan, w: ButaiDaihonTenki): void {
        three("set", ["biome", "time", "weather"], [b as number, t as number, w as number])
    }
    /**
     * ぶたいを かざる
     */
    //% blockId=butai_kazari block="ばしょ %b じかん %t てんき %w"
    //% inlineInputMode=external
    export function kazari(b: ButaiBasho, t: ButaiJikan, w: ButaiTenki): void {
        three("set", ["biome", "time", "weather"], [b as number, t as number, w as number])
    }
}
