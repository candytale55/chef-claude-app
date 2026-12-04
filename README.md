# Chef Claude

## Local setup

Copy `.env.example` to `.env`, add the Anthropic and Hugging Face keys, then
run:

```bash
npm install
npm run dev
```

This personal portfolio project intentionally calls both providers directly
from the browser so it remains a simple local-only Vite app. Variables
prefixed with `VITE_` are included in the client bundle and can be inspected
by anyone who accesses a deployed build. This is acceptable only for this
personal/local demonstration; a public production app must move provider calls
and secrets to a backend.
