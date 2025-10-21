import {readFile} from "node:fs/promises";

export async function loadFile(path: string): Promise<Uint8Array | null>{
    try {
        return await readFile(path);
    } catch (error) {
        if ((error as { code?: string }).code === "ENOENT") {
            return null;
        }
        throw error;
    }
}