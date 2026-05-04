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

    runGenerations() {
        let RLE = this.io.readRLE(this.filepath)
        let parsed = this.parser.parseFromRLE(RLE)
        let outputRLE = this.parser.parseToRLE(parsed)
        this.io.outputRLE(outputRLE)
    }

    tick() {
        let newAliveCells = []
        for (const cell of this.liveCells) {
            let y = cell[0];
            let x = cell[1];
            let aliveNeighbours = -1;
            for (let h = y-1; h <= y+1; ++h) {
                for (let w = x-1; w <= x+1; ++w) {
                    aliveNeighbours += this.liveCells.some(neighbour => neighbour[0] === h && neighbour[1] === w) ? 1 : 0;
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