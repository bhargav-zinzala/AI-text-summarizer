# AI Text Summarizer

Extractive (TF-IDF + TextRank, runs fully client-side) and AI-powered (Claude API,
via a serverless proxy) text summarizer.

## Project structure

```
.
├── index.html          # Frontend — UI + extractive summarizer (all JS, no build step)
├── api/
│   └── summarize.js    # Vercel serverless function — proxies AI-powered requests to Claude
├── package.json
└── README.md
```

## Deploy: GitHub → Vercel

### 1. Push to GitHub

```bash
cd ai-text-summarizer
git init
git add .
git commit -m "Initial commit: AI text summarizer"
git branch -M main
git remote add origin https://github.com/<your-username>/ai-text-summarizer.git
git push -u origin main
```

(Create the empty repo on GitHub first at github.com/new — don't initialize it with a
README there, since you already have one locally.)

### 2. Import into Vercel

1. Go to vercel.com and sign in with your GitHub account.
2. Click **Add New → Project**.
3. Select your `ai-text-summarizer` repo and click **Import**.
4. Framework preset: leave as **Other** (no build step needed — it's static + one API route).
5. Before clicking Deploy, add an environment variable:
   - Go to **Environment Variables**
   - Key: `ANTHROPIC_API_KEY`
   - Value: your Anthropic API key (get one at console.anthropic.com)
6. Click **Deploy**.

Vercel will give you a live URL like `ai-text-summarizer.vercel.app` within ~30 seconds.

### 3. Verify

- Extractive mode should work immediately (no API key needed).
- AI-powered mode needs the `ANTHROPIC_API_KEY` env var set correctly — if it fails,
  check **Project → Settings → Environment Variables**, and check the function logs
  under **Project → Deployments → (latest) → Functions**.

## Notes

- No `ANTHROPIC_API_KEY`? The extractive mode is still fully functional on its own —
  you can ship without AI mode and enable it later once you have a key.
- History is saved in the browser's `localStorage`, per-device — there's no shared
  database in this deployment. For a multi-user database, see `database_schema.sql`
  from the project report and add a real Postgres instance (e.g. Vercel Postgres or
  Supabase), then extend `api/summarize.js` to write to it.
