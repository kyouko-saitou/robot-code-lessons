// ロボットの ショー 用。子どもは マイクラの 標準ブロックだけを つかう。ここは ブロックに 出ない したじたく（mura.ts と 同じ 役目。ショーの 版だけに 入れる）:
// ▶ を おすと、子どもの コードの まえに ① スタートへ もどす ② おとの ブロックを もたせる。うしろで 見ていて、うごきが とまったら ワールドに しらせる。
namespace show {
    function where(): string {
        const p = agent.getPosition()
        return p.getValue(Axis.X) + "," + p.getValue(Axis.Y) + "," + p.getValue(Axis.Z) + "," + agent.getOrientation()
    }
    function ready() {
        const z = Math.max(0, Math.round(player.position().getValue(Axis.Z) / 80)) * 80
        player.execute("scriptevent techne:run 0")
        agent.teleportToPlayer()
        agent.teleport(world(6, 0, z), CompassDirection.East)
        agent.setItem(GLOWSTONE, 64, 1)
        agent.setSlot(1)
        loops.pause(1000)
        loops.runInBackground(() => {
            let last = ""
            let still = 0
            while (still < 5) {
                loops.pause(400)
                const now = where()
                still = now == last ? still + 1 : 0
                last = now
            }
            player.execute("scriptevent techne:end " + last)
        })
    }
    ready()
}
