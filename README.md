# How to reproduce a memory leak in Yjs

1. Run `bun run generate-ydoc.ts`: This generates a 244 MB ydoc with 10_000_000 deleted structs (this is key for the issue)
2. Run `bun run reproduce-issue.ts`: The script does the following in order with some sleeps in between so that you can watch the memory consumption during each operation individually.
   1. Loads the document from disk
   2. Encodes the document into an update
   3. Destroys the document
   4. Manually runs garbage collection

