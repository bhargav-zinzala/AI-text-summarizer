# AI Text Summarizer

An extractive (TF-IDF + TextRank) and AI-powered (Claude) text summarizer.

## How it works

1. **Input** — you paste text, type it, or upload a `.txt` file in the browser.
2. **Mode select** — you choose *Extractive* or *AI-powered*, and a summary length (short/medium/long).
3. **Extractive path** (runs entirely in the browser, JavaScript):
   - The text is split into sentences.
   - Each sentence is converted into a TF-IDF vector (term frequency weighted by how rare a word is across sentences).
   - A similarity graph is built between all sentences using cosine similarity.
   - TextRank (a PageRank-style algorithm) ranks sentences by importance within that graph.
   - The top-ranked sentences are pulled out and reassembled in their original order.
4. **AI-powered path** (server-side):
   - The browser sends the text to `/api/summarize`, a serverless function.
   - That function calls the Claude API with the text and length instruction.
   - Claude generates a new, abstractive summary (not just extracted sentences) and returns it.
   - The API key lives only on the server, never in the browser.
5. **Output** — the summary is displayed, word counts and compression ratio are shown, and the result is saved to the browser's local history so you can revisit past runs.

## File organization

```
.
├── index.html          # Entire frontend: UI, styling, extractive summarizer logic, history handling
├── api/
│   └── summarize.js    # Serverless function: receives text, calls the Claude API, returns the summary
├── package.json         # Project metadata
└── .gitignore
```

- **`index.html`** is self-contained — markup, CSS, and JavaScript all in one file. It handles input, the local TF-IDF/TextRank engine, calling `/api/summarize` for AI mode, and rendering/saving history to `localStorage`.
- **`api/summarize.js`** is the only server-side code. It's a single request handler: validate input → call Claude → return the summary as JSON. It's the sole place the Claude API key is used.