// ふたつの むら 用。子どもは マイクラの 標準ブロックだけを つかう。ここは ブロックに 出ない したじたく:
// ▶ を おすと、子どもの コードの まえに ① スタートへ もどす ② いたを もたせる。うしろで 見ていて、うごきが とまったら ワールドに しらせる。
// この版（v0.0.21〜）は 読みこむだけで 動くので、ロボットこうぼう・ちかきちの 手順は v0.0.20 を 読む（make.py の PIN）
namespace mura {
    function where(): string {
        const p = agent.getPosition()
        return p.getValue(Axis.X) + "," + p.getValue(Axis.Y) + "," + p.getValue(Axis.Z) + "," + agent.getOrientation()
    }
    // スタートの x。ふつうは 6。ワールドが 地下 (6, -20) に 金ブロックを おいた時は 9（ふねつきばの まがり角）
    function startX(z: number): number {
        return blocks.testForBlock(GOLD_BLOCK, world(6, -20, z)) ? 9 : 6
    }
    function ready() {
        const z = Math.max(0, Math.round(player.position().getValue(Axis.Z) / 80)) * 80
        player.execute("scriptevent techne:run 0")
        agent.teleportToPlayer()
        agent.teleport(world(startX(z), 0, z), CompassDirection.East)
        agent.setItem(PLANKS_OAK, 64, 1)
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
