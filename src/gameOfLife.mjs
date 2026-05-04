import { RLEParser } from "./RLEParser.mjs";

export class GameOfLife{
    io;
    filepath;
    generations;
    parser;
    liveCells;

    constructor(io, filepath, generations) {
        this.io = io;
        this.filepath = filepath;
        this.generations = generations;
        this.parser = new RLEParser()
    }

    async runGenerations() {
        let RLE = await this.io.readRLE(this.filepath)
        this.liveCells = this.parser.parseFromRLE(RLE)

        for (let gen = 0; gen < this.generations; ++gen) {
            this.tick()
        }

        let outputRLE = this.parser.parseToRLE(this.liveCells)
        await this.io.outputRLE(outputRLE)
    }

    tick() {
        let newAliveCells = []
        for (const cell of this.liveCells) {
            let y = cell[0];
            let x = cell[1];
            let aliveNeighbours = -1;
            for (let h = y-1; h <= y+1; ++h) {
                for (let w = x-1; w <= x+1; ++w) {
                    if (this.liveCells.some(neighbour => neighbour[0] === h && neighbour[1] === w)) {
                        aliveNeighbours += 1;
                    } else {
                        if (newAliveCells.some(neighbour => neighbour[0] === h && neighbour[1] === w)) {
                            continue
                        }
                        let deadAliveNeighbours = 0;
                        for (let hy = h-1; hy <= h+1; ++hy) {
                            for (let wx = w-1; wx <= w+1; ++wx) {
                                if (this.liveCells.some(neighbour => neighbour[0] === hy && neighbour[1] === wx)) {
                                    deadAliveNeighbours += 1;
                                }
                            }
                        }
                        if (deadAliveNeighbours == 3) {
                            newAliveCells.push([h, w])
                        }
                    }
                }
            }
            if (aliveNeighbours <= 1) {
                continue;
            }
            if (aliveNeighbours == 2 || aliveNeighbours == 3) {
                newAliveCells.push(cell)
                continue;
            }
        }
        this.liveCells = newAliveCells;
    }
}