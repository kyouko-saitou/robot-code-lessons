// ふたつの むら 用。子どもは マイクラの 標準ブロックだけを つかう。ここは ブロックに 出ない したじたく:
// ▶ を おすと、子どもの コードの まえに ① スタートへ もどす ② つかう 物（いた・レール）を もたせる。うしろで 見ていて、うごきが とまったら ワールドに しらせる。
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
        // 場面 0 はし・1 ふねつきば・2 はたけ・3 かべ・4 レール。2〜4は 1だん 高く うかぶ（地めんの 上に おく。たがやすのも この 高さでないと「下」が きかない）
        const n = Math.min(4, Math.max(0, Math.round(player.position().getValue(Axis.Z) / 80)))
        const z = n * 80
        player.execute("scriptevent techne:run 0")
        agent.teleportToPlayer()
        // 「じかんの たび」は 地下 (8, -20) に ダイヤの ブロックが ある。もたせる物は (7, -20) と 同じ。場面4（ふんすい）だけ 1だん 高く うかぶ
        const tabi = blocks.testForBlock(DIAMOND_BLOCK, world(8, -20, z))
        agent.teleport(world(startX(z), (tabi ? n != 3 : n < 2) ? 0 : 1, z), CompassDirection.East)
        agent.setItem(tabi ? (blocks.testForBlock(BONE_BLOCK, world(7, -20, z)) ? BONE_BLOCK : blocks.testForBlock(RED_SANDSTONE, world(7, -20, z)) ? RED_SANDSTONE : blocks.testForBlock(BLOCK_OF_QUARTZ, world(7, -20, z)) ? BLOCK_OF_QUARTZ : blocks.testForBlock(IRON_BLOCK, world(7, -20, z)) ? IRON_BLOCK : PLANKS_OAK) : n == 4 ? RAIL : PLANKS_OAK, 64, 1)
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
