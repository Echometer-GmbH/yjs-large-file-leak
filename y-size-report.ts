import * as Y from "yjs";

export type SizeReport = {
    bytes_full_update: number;
    bytes_state_vector: number;
    total_structs: number;
    deleted_structs: number;
    deleted_ratio: number;
};

export function ySizeReport(doc: Y.Doc): SizeReport {
    const full = Y.encodeStateAsUpdate(doc);
    const sv = Y.encodeStateVector(doc);

    let structs = 0;
    let deleted = 0;
    for (const [, clientStructs] of doc.store.clients) {
        for (const s of clientStructs) {
            structs += 1;
            if (s.deleted) {
                deleted += 1;
            }
        }
    }

    return {
        bytes_full_update: full.byteLength,
        bytes_state_vector: sv.byteLength,
        total_structs: structs,
        deleted_structs: deleted,
        deleted_ratio: structs ? +(deleted / structs).toFixed(3) : 0,
    } satisfies SizeReport;
}
