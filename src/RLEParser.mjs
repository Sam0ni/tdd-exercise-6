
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
                        aliveCells.push((y,x+n))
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
}