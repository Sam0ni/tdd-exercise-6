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
    let parsed = parser.parseFromRLE2(blockPat)
    let expectedOutput = [[0,0],[0,1],[1,0],[1,1]]
    expect(parsed).to.deep.equal(expectedOutput);
  });

  test("Parse to RLE returns correct RLE string", () => {
    let blockPat = `x = 2, y = 2
2o$2o!`
    let blockCells = [[0,0],[0,1],[1,0],[1,1]]
    let parsedString = parser.parseToRLE2(blockCells)
    expect(parsedString).to.equal(blockPat)
  })
});
