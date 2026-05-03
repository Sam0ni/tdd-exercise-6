import { describe, test } from "vitest";
import { expect } from "chai";
import { GameOfLife } from "../src/gameOfLife.mjs";

class fakeIO{
    input;
    output;
    constructor(input) {
        this.input = input;
    }

    readRLE(filepath) {
        return this.input;
    }

    outputRLE(out) {
        this.output = out;
    }
}

describe("e2e", () => {
  test("Block pattern returns the same", () => {
    let blockPat = `x = 2, y = 2
    2o$2o!`

    let io = new fakeIO(blockPat);
    let gameOfLife = new GameOfLife(io, "fakefilepath", 3);
    gameOfLife.runGenerations();

    expect(io.output).to.equal(blockPat);
  });
});