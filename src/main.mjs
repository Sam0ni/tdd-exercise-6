import { RLEIO } from "./RLEIO.mjs"
import { GameOfLife } from "./gameOfLife.mjs"

function main() {
    const args = process.argv.slice(2)

    const filepath = args[0]
    const generations = args[1]

    const io = new RLEIO()

    const game = new GameOfLife(io, filepath, generations)

    game.runGenerations()
}

main()