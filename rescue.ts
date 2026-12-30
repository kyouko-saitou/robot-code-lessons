// どうぶつ レスキュー 用。子どもは マイクラの 標準ブロックだけを つかう。ここは ブロックに 出ない したじたく（mura.ts と 同じ 役目。レスキューの 版だけに 入れる）:
// ▶ を おすと、子どもの コードの まえに スタートへ もどす。うしろで 見ていて、うごきが とまったら ワールドに しらせる。
// 「もし…なら くりかえし」は おわらない コードも 作れるので、うごきつづけても やく45びょうで しらせる。
namespace rescue {
    function where(): string {
        const p = agent.getPosition()
        return p.getValue(Axis.X) + "," + p.getValue(Axis.Y) + "," + p.getValue(Axis.Z) + "," + agent.getOrientation()
    }
    function ready() {
        const z = Math.max(0, Math.round(player.position().getValue(Axis.Z) / 96)) * 96
        player.execute("scriptevent techne:run 0")
        agent.teleportToPlayer()
        agent.teleport(world(6, 0, z), CompassDirection.East)
        loops.pause(1000)
        loops.runInBackground(() => {
            let last = ""
            let still = 0
            let all = 0
            while (still < 6 && all < 110) {
                loops.pause(400)
                const now = where()
                still = now == last ? still + 1 : 0
                last = now
                all += 1
            }
            player.execute("scriptevent techne:end " + last)
        })
    }
    ready()
}
