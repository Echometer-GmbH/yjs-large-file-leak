#!/usr/bin/env bun
import * as Y from "yjs";
import {loadFile} from "./files.ts";
import {ydocFilename} from "./constants.ts";

// not using bun sleep so we can drop in deno or node if we want to.
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const state = await loadFile(ydocFilename);

if (!state) {
    console.error(`Document "${ydocFilename}" not found. Run "generate-ydoc.ts" first.`);
    process.exitCode = 1;
    process.exit(1);
}

const doc = new Y.Doc();

if (state.byteLength > 0) {
    Y.applyUpdate(doc, state);
    console.log(`Loaded ${state.byteLength.toLocaleString()} byte(s) into Y.Doc`);
} else {
    console.log("Document is empty; opened a fresh Y.Doc");
}

console.log(`Document loaded. Waiting 5 seconds doing nothing...`)
await sleep(5000);
console.log("Encoding State as Update...");
const fullUpdate = Y.encodeStateAsUpdate(doc);
console.log(`Full update size:${fullUpdate.byteLength.toLocaleString()} byte(s)`);


console.log(`Waiting 5 seconds doing nothing...`)
await sleep(5000);
console.log(`Destroying ydoc...`)
doc.destroy();
console.log(`Manually force running GC...`)
// Force garbage collection to clean up destroyed Y.Doc
Bun.gc(true);
console.log(`Doc destroyed. Waiting 20 seconds - then exit. Exit early with ctrl-c...`)

await sleep(20000);
console.log(`Bye Bye!`)
