
function isCharNumber(c) {
    return c >= '0' && c <= '9';
}

export class RLEParser{
    trailingDeadCells;

    constructor(trailing = false) {
        this.trailingDeadCells = trailing;
    }

    parseFromRLE(RLE) {
        let aliveCells = [];
        let lines = RLE.split("\n")
        let cellString = "";
        for (const line of lines) {
            if (line[0] != "#" && line[0] != "x") {
                cellString += line
            }
        }
        lines = cellString.split("$")
        let cellsInRow = 1;
        let x = 0;
        for (let y = 0; y < lines.length; ++y) {
            for (let i = 0; i < lines[y].length; ++i) {
                if (isCharNumber(lines[y][i])) {
                    let numString = lines[y][i]
                    for (let j = i + 1; j < lines[y].length; ++j) {
                        if (isCharNumber(lines[y][j])) {
                            numString += lines[y][j];
                            i++
                        }
                        else {
                            break
                        }
                    }
                    cellsInRow = parseInt(numString)
                    continue
                }
                if (lines[y][i] == 'o') {
                    for (let n = 0; n < cellsInRow; ++n) {
                        aliveCells.push([y,x+n])
                    }
                }
                x += cellsInRow
                cellsInRow = 1;
            }
            x = 0;
        }
        return aliveCells;
    }

    parseToRLE(cells) {
        let minY = cells.reduce((prev, curr) => prev[0] < curr[0] ? prev : curr)[0]
        let maxY = cells.reduce((prev, curr) => prev[0] > curr[0] ? prev : curr)[0]
        let minX = cells.reduce((prev, curr) => prev[1] < curr[1] ? prev : curr)[1]
        let maxX = cells.reduce((prev, curr) => prev[1] > curr[1] ? prev : curr)[1]

        let deadRows = 0;
        let cellsInRow = 0;
        let isAlive = false;

        let RLEString = `x = ${maxX-minX+1}, y = ${maxY-minY+1}\n`;

        for (let y = minY; y <= maxY; ++y) {
            let deadRow = true;
            for (let x = minX; x <= maxX; ++x) {
                let alive = cells.some(cell => cell[0] === y && cell[1] === x);
                if (alive && !isAlive) {
                    if (deadRow) {
                        ({RLEString} = this.addToRLEString(RLEString, deadRows, isAlive, "$"))
                        deadRows = 0;
                        deadRow = false;
                    }
                    ({RLEString, cellsInRow, isAlive} = this.addToRLEString(RLEString, cellsInRow, isAlive, "b"))
                    continue;
                }
                if (!alive && isAlive) {
                    if (deadRow) {
                        ({RLEString} = this.addToRLEString(RLEString, deadRows, isAlive, "$"))
                        deadRows = 0;
                        deadRow = false;
                    }
                    ({RLEString, cellsInRow, isAlive} = this.addToRLEString(RLEString, cellsInRow, isAlive, "o"))
                    continue;
                }
                cellsInRow++
            }
            if (isAlive) {
                if (deadRow) {
                    ({RLEString, deadRows} = this.addToRLEString(RLEString, deadRows, isAlive, "$"))
                    deadRows = 0;
                    deadRow = false;
                }
                ({RLEString, cellsInRow, isAlive} = this.addToRLEString(RLEString, cellsInRow, isAlive, "o"))
            } else {
                if (y != maxY && this.trailingDeadCells) {
                    ({RLEString, cellsInRow, isAlive} = this.addToRLEString(RLEString, cellsInRow, isAlive, "b"))
                }
            }
            cellsInRow = 0;
            if (y == maxY) {
                RLEString += "!";
            } else {
                deadRows += 1;
            }

        }

        return RLEString
    }

    addToRLEString(RLE, cellsInRow, isAlive, char) {
        if (cellsInRow > 1) {
            RLE += cellsInRow.toString() + char
        } else if (cellsInRow == 1) {
            RLE += char
        }
        cellsInRow = 1;
        isAlive = !isAlive
        return {RLEString: RLE, cellsInRow, isAlive}
    }
}