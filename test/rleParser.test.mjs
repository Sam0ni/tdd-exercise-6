import { describe, test, beforeEach } from "vitest";
import { expect } from "chai";
import { RLEParser } from "../src/RLEParser.mjs";

describe("RLE Parser", () => {
  let parser;
  beforeEach(() => {
    parser = new RLEParser()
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
    console.log(parsed)
    expect(parsed).to.deep.equal(expectedOutput);
  })
});
