# Chef Claude

Chef Claude turns ingredients you have on hand into an AI-generated recipe. Add at least three ingredients, choose Claude or Hugging Face as the provider, and get a recipe formatted in Markdown.

## Purpose

This learning project explores how a frontend configures API keys, calls
multiple AI providers, handles their responses, and renders generated content.

This project was developed as part of Scrimba's [The AI Engineer
Path](https://scrimba.com/ai-engineer-path-c02v) coursework.

## Features

- Add ingredients to a list; blank entries are ignored.
- Generate a recipe once at least three ingredients have been added.
- Choose between Anthropic Claude and Hugging Face.
- View generated recipes rendered from Markdown.
- See loading and error feedback while a recipe is being generated.

## Screenshots

| Ingredients and provider selector | Claude-generated recipe | Hugging Face-generated recipe |
| --- | --- | --- |
| <img src="./docs/claude-chef-screenshot.png" alt="Chef Claude ingredient list and provider selector" width="280"> | <img src="./docs/claude-chef-screenshot-2.png" alt="Claude-generated recipe" width="280"> | <img src="./docs/claude-chef-screenshot-3.png" alt="Hugging Face-generated recipe" width="280"> |

## Getting started

### Prerequisites

- Node.js 22.12+ or Node.js 24+
- An Anthropic API key, a Hugging Face access token, or both, depending on which provider you plan to use

### API credits

Both providers may require paid API credits. Anthropic accounts can require a
prepaid balance, and Hugging Face Free accounts currently do not include
monthly Inference Provider credits. If a provider rejects requests because of
billing, add the smallest top-up available on its billing page before testing:

- [Anthropic Plans & Billing](https://platform.claude.com/settings/billing)
- [Hugging Face Billing](https://huggingface.co/settings/billing)

There is no universal minimum amount documented for every account, so use the
minimum offered by the provider's billing page. Never add billing credentials
or real API keys to this repository.

### Installation

```bash
npm install
cp .env.example .env
```

Add the credentials you plan to use to `.env`:

```env
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key
VITE_HF_ACCESS_TOKEN=your_hugging_face_access_token
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite.

## ⚠️ Security note

This project calls the AI providers directly from the browser as a personal portfolio demonstration. Vite exposes variables with the `VITE_` prefix in the client bundle, so these credentials must not be used in a public deployment. A production version should send provider requests through a backend and keep API keys on the server. Do not commit `.env` or share a build containing real keys.

For a personal project used only through `localhost`, this exposure is
generally acceptable. Do not use this architecture for a public production
application.

## Tech stack

- React 19
- Vite 6
- JavaScript
- Anthropic SDK for Claude requests
- Hugging Face chat completions API
- `react-markdown` for recipe rendering
- `uuid` for ingredient IDs

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run the unit tests once |

## Testing

The project uses Vitest for focused unit tests covering the capitalization
utility and the Claude and Hugging Face provider adapters. Tests mock provider
responses, so they do not use API keys or consume credits.

## Project structure

```text
.
├── docs/                 # Project screenshots and documentation
├── public/               # Static assets
├── src/
│   ├── assets/           # App images
│   ├── components/       # Ingredient form, list, header, and recipe view
│   ├── utils/            # AI provider requests and helpers
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── AGENTS.md
├── package.json
├── src/utils/*.test.js
└── vite.config.js
```
