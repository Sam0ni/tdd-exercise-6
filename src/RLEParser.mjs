
function isCharNumber(c) {
    return c >= '0' && c <= '9';
}

export class RLEParser{

    parseFromRLE(RLE) {
        return RLE
    }

    parseFromRLE2(RLE) {
        let aliveCells = [];
        let lines = RLE.split("\n")
        lines = lines[lines.length-1].split("$")
        let cellsInRow = 1;
        let x = 0;
        for (let y = 0; y < lines.length; ++y) {
            for (let i = 0; i < lines[y].length; ++i) {
                if (isCharNumber(lines[y][i])) {
                    cellsInRow = parseInt(lines[y][i])
                    continue
                }
                if (lines[y][i] == 'o') {
                    for (let n = 0; n < cellsInRow; ++n) {
                        aliveCells.push([y,x+n])
                    }
                }
                cellsInRow = 1;
            }
        }
        return aliveCells;
    }

    parseToRLE(cells) {
        return cells
    }

    parseToRLE2(cells) {
        let minY = cells.reduce((prev, curr) => prev[0] < curr[0] ? prev : curr)[0]
        let maxY = cells.reduce((prev, curr) => prev[0] > curr[0] ? prev : curr)[0]
        let minX = cells.reduce((prev, curr) => prev[1] < curr[1] ? prev : curr)[1]
        let maxX = cells.reduce((prev, curr) => prev[1] > curr[1] ? prev : curr)[1]

        let cellsInRow = 0;
        let isAlive = false;

        let RLEString = `x = ${maxX-minX+1}, y = ${maxY-minY+1}\n`;

        for (let y = minY; y <= maxY; ++y) {
            for (let x = minX; x <= maxX; ++x) {
                let alive = cells.some(cell => cell[0] === y && cell[1] === x);
                if (alive && !isAlive) {
                    if (cellsInRow > 1) {
                        RLEString += cellsInRow.toString() + "b"
                    } else if (cellsInRow == 1) {
                        RLEString += "b"
                    }
                    cellsInRow = 1;
                    isAlive = !isAlive
                    continue;
                }
                if (!alive && isAlive) {
                    if (cellsInRow > 1) {
                        RLEString += cellsInRow.toString() + "o"
                    } else if (cellsInRow == 1) {
                        RLEString += "o"
                    }
                    cellsInRow = 1;
                    isAlive = !isAlive
                    continue;
                }
                cellsInRow++
            }
            if (isAlive) {
                if (cellsInRow > 1) {
                    RLEString += cellsInRow.toString() + "o"
                } else if (cellsInRow == 1) {
                    RLEString += "o"
                }
                cellsInRow = 0;
                isAlive = !isAlive
            }
            if (y == maxY) {
                RLEString += "!";
            } else {
                RLEString += "$";
            }

        }

        return RLEString
    }
}