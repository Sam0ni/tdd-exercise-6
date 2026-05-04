import { readFile } from "node:fs/promises";

export class RLEIO{

    async readRLE(filepath) {
        const data = await readFile(filepath)
        return data
    }

    outputRLE(out) {
        console.log(out);
    }
}