import { RLEParser } from "./RLEParser.mjs";

export class GameOfLife{
    io;
    filepath;
    generations;
    parser;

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
}