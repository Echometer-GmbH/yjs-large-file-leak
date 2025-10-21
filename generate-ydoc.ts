#!/usr/bin/env bun
import {existsSync} from "node:fs";
import {mkdir, readFile, writeFile} from "node:fs/promises";
import * as path from "node:path";
import * as Y from "yjs";
import {ySizeReport} from "./y-size-report.ts";
import {BULK_UPDATE_COUNT, generateBulkUpdates} from "./generate-bulk-updates.ts";
import {bulkUpdaterRuns, ydocFilename} from "./constants.ts";

const targetPath = path.resolve(process.cwd(), ydocFilename);

await mkdir(path.dirname(targetPath), {recursive: true});

const doc = new Y.Doc();
if (existsSync(targetPath)) {
    const update = await readFile(targetPath);
    if (update.byteLength > 0) {
        Y.applyUpdate(doc, new Uint8Array(update));
    }
}

console.log(`Running bulk generator ${bulkUpdaterRuns} time(s) on ${targetPath}`);

const status = (message: string) => {
    process.stdout.clearLine(0);
    process.stdout.cursorTo(0);
    process.stdout.write(message);
};
for (let i = 0; i < bulkUpdaterRuns; i += 1) {
    const label = `run-${i + 1}`;
    const start = performance.now();

    status(`${label} | preparing …`);
    generateBulkUpdates(doc);

    const duration = performance.now() - start;
    const deletedTotal = (i + 1) * BULK_UPDATE_COUNT;
    status(`${label} | duration: ${duration.toFixed(2).padStart(8)} ms | total deleted: ${deletedTotal.toLocaleString()}`);
    process.stdout.write("\n");
}

status("");

const encoded = Y.encodeStateAsUpdate(doc);
await writeFile(targetPath, encoded);

console.log(`Persisted document state (${encoded.byteLength.toLocaleString()} bytes) to ${targetPath}`);
const report = ySizeReport(doc);
console.table(report)