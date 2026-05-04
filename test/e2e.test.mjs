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

  /*test("Gosper Glider Gun returns correct pattern after 50 generations", () => {
    let blockPat = `x = 36, y = 9, rule = B3/S23
24bo11b$22bobo11b$12b2o6b2o12b2o$11bo3bo4b2o12b2o$2o8bo5bo3b2o14b$2o8b
o3bob2o4bobo11b$10bo5bo7bo11b$11bo3bo20b$12b2o!`

    /*let expectedPat = `x = 38, y = 25, rule = B3/S23
26bo$25b2o$9b2o13b2o4b2o2b2o$9b3o11b3o4b2o2b2o$2o9b2obo9b2o4b2o$o5bo4b
o2bo10b2o$5bo5b2obo11bo$bo3bo3b3o10bo$3bo5b2o9bobo$21b2o5$29bo$30bo$28b
3o6$37bo$35bobo$36b2o!`

    let expectedPat = `x = 36, y = 13
22bo$21bobo$11b2o7bob2o10b2o$10bobo6b2ob2o10b2o$2o7bo6b3obob2o$2o7bo2b
o2bo2bo2bobo$9bo6b2o4bo$10bobo$11b2o2$23bobo$24b2o$24bo!`

    let io = new fakeIO(blockPat);
    let gameOfLife = new GameOfLife(io, "fakefilepath", 1);
    gameOfLife.runGenerations();

    expect(io.output).to.equal(expectedPat);
  })*/
});