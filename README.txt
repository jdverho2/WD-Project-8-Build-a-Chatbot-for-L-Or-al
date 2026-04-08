# L'Oréal Chatbot Project Files

## What is already done
- index.html
- style.css
- script.js
- worker.js
- wrangler.toml
- loreal-logo.svg

## What you still have to do
You still need:
1. A real OpenAI API key
2. A Cloudflare account
3. A deployed Cloudflare Worker URL

I could not fill those in for you because they require your own accounts and credentials.

## Upload to GitHub
Put these frontend files in your repo root:
- index.html
- style.css
- script.js
- loreal-logo.svg

The worker files can stay in the repo too:
- worker.js
- wrangler.toml

## Quick setup
1. Upload all files to your GitHub repo
2. In Cloudflare Workers, create a new Worker
3. Replace the Worker code with worker.js
4. Add a secret named OPENAI_API_KEY with your actual key
5. Deploy the Worker
6. Copy the Worker URL
7. Open script.js and replace:
   https://REPLACE-WITH-YOUR-WORKER-URL.workers.dev
   with your real Worker URL
8. Commit and push to GitHub
9. Turn on GitHub Pages in Settings > Pages > Deploy from a branch > main > /(root)

## Your final live site format
https://yourusername.github.io/your-repo-name
