import * as Y from "yjs";

export const BULK_UPDATE_COUNT = 50_000;

const CHUNK_KEYS = Array.from({length: BULK_UPDATE_COUNT}, (_, index) => `k-${index.toString(36)}`);

const nextMapName = (() => {
    let counter = 0;
    return () => `_bulk_map_${(counter += 1).toString(36)}`;
})();

export const generateBulkUpdates = (doc: Y.Doc) => {
    const mapName = nextMapName();
    const map = doc.getMap<unknown>(mapName);

    for (let i = 0; i < CHUNK_KEYS.length; i += 1) {
        map.set(CHUNK_KEYS[i] ?? '', i);
    }

    for (let i = 0; i < CHUNK_KEYS.length; i += 1) {
        map.delete(CHUNK_KEYS[i] ?? '');
    }
};
