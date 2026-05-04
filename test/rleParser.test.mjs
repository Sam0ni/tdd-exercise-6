import { describe, test, beforeEach } from "vitest";
import { expect } from "chai";
import { RLEParser } from "../src/RLEParser.mjs";

describe("RLE Parser", () => {
  let parser;
  beforeEach(() => {
    parser = new RLEParser(true)
  })

  test("Parse from RLE returns correct live cells", () => {
    let blockPat = `x = 2, y = 2
2o$2o!`
    let parsed = parser.parseFromRLE(blockPat)
    let expectedOutput = [[0,0],[0,1],[1,0],[1,1]]
    expect(parsed).to.deep.equal(expectedOutput);
  });

  test("Parse to RLE returns correct RLE string", () => {
    let blockPat = `x = 2, y = 2
2o$2o!`
    let blockCells = [[0,0],[0,1],[1,0],[1,1]]
    let parsedString = parser.parseToRLE(blockCells)
    expect(parsedString).to.equal(blockPat)
  })

  test("Parse from RLE with dead cells returns correct live cells", () => {
    let blockPat= `x = 3, y = 3
bob$2bo$3o!`
    let parsed = parser.parseFromRLE(blockPat)
    let expectedOutput = [[0,1],[1,2],[2,0],[2,1],[2,2]]
    expect(parsed).to.deep.equal(expectedOutput);
  })

  test("Parse from long RLE input returns correct live cells", () => {
    let blockPat= `x = 36, y = 9, rule = B3/S23
24bo11b$22bobo11b$12b2o6b2o12b2o$11bo3bo4b2o12b2o$2o8bo5bo3b2o14b$2o8b
o3bob2o4bobo11b$10bo5bo7bo11b$11bo3bo20b$12b2o!`
    let parsed = parser.parseFromRLE(blockPat)
    let expectedOutput = [[0,24], [1,22], [1,24], [2,12], [2,13], [2,20], [2,21], [2,34], [2,35], [3,11], [3,15], [3,20], [3,21], [3,34], [3,35], [4,0], [4,1], [4,10], [4,16], [4,20], [4,21],
  [5,0], [5,1], [5,10], [5,14], [5,16], [5,17], [5,22], [5,24], [6,10], [6,16], [6,24], [7,11], [7,15], [8,12], [8,13]]
    expect(parsed).to.deep.equal(expectedOutput);
  });

  test("Parse from RLE to string to RLE gives the same input as output", () => {
    let blockPat= `x = 36, y = 9
24bo11b$22bobo11b$12b2o6b2o12b2o$11bo3bo4b2o12b2o$2o8bo5bo3b2o14b$2o8bo3bob2o4bobo11b$10bo5bo7bo11b$11bo3bo20b$12b2o!`
    let parsed = parser.parseFromRLE(blockPat)
    let parsedRLE = parser.parseToRLE(parsed)
    expect(parsedRLE).to.equal(blockPat)
  })

  test("Parse pattern with more than 1 empty rows between live cells returns correct RLE string", () => {
    parser = new RLEParser()
    let blockCells = [[0,0],[4,0]]
    let parsedRLE = parser.parseToRLE(blockCells)
    let expectedRLE = `x = 1, y = 5
o4$o!`
    expect(parsedRLE).to.equal(expectedRLE)
  })
});
