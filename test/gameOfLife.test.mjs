import { describe, test, beforeEach } from "vitest";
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

describe("Game Of Life", () => {
  let game;
  beforeEach(() => {
    game = new GameOfLife(new fakeIO(), "fakefile", 10)
  })

  test("Live cells with fewer than two live neighbours die", () => {
    game.liveCells = [[0,0], [1,0]];
    game.tick();
    expect(game.liveCells).to.deep.equal([]);
  });

  test("Live cells with two or three live neighbours move on to next generation", () => {
    game.liveCells = [[0,0], [0,1], [1,0], [1,1]];
    game.tick();
    expect(game.liveCells).to.deep.equal([[0,0], [0,1], [1,0], [1,1]]);
  });

  test("Live cells with more than three live neighbours die", () => {
    game.liveCells = [[0,0], [0,1], [1,0], [1,1], [1,2]];
    game.tick();
    expect(game.liveCells).to.not.deep.include([1,1]);
  });

  test("Dead cells with three live neighbours become live cells", () => {
    game.liveCells = [[0,0], [0,1], [1,0]];
    game.tick();
    expect(game.liveCells).to.deep.include([1,1]);
  });

  test("The rules work with each other", () => {
    game.liveCells = [[0,1], [1,2], [2,0], [2,1], [2,2]]
    game.tick();
    expect(game.liveCells.length).to.equal(5)
    for (const expected of [[1,0], [1,2], [2,1], [2,2], [3,1]]) {
        expect(game.liveCells).to.deep.include(expected)
    }
  })
});
