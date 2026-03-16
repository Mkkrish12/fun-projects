# GEO Agent – SMB Lending (USA)

AI-powered GEO (Generative Engine Optimization) agent that measures and improves a brand’s **Share of Model (SoM)** for the SMB lending industry in the USA.

## Features

- **SoM measurement** across Tavily, Perplexity, OpenAI, and Gemini
- **Live data only** – no hardcoded rankings or static datasets
- **Evidence** – raw responses and real URLs per query and system
- **Competitor analysis** and **prioritized recommendations** (Wikipedia draft, comparison outline, content strategy, schema)

## Tech stack

- Next.js 14 (App Router), Tailwind CSS, shadcn/ui, Framer Motion
- Tavily Search + Extract, Perplexity Sonar, OpenAI, Google Gemini

## Setup

1. Clone and install:
   ```bash
   npm install
   ```
2. Copy `env.example` to `.env.local` and add your API keys:
   - `TAVILY_API_KEY` (required)
   - `PERPLEXITY_API_KEY`
   - `OPENAI_API_KEY`
   - `GOOGLE_GENERATIVE_AI_API_KEY`
3. Run locally:
   ```bash
   npm run dev
   ```

## Deploy on Vercel

1. Push the repo to GitHub and import the project in [Vercel](https://vercel.com).
2. Add the same environment variables in Project Settings → Environment Variables.
3. Deploy. The audit API route uses `maxDuration: 300` (set in `vercel.json` for the audit route).

## Usage

1. Open the app and go to **Audit** (or `/audit`).
2. Select or enter a brand (e.g. Bluevine, Fundbox, or a custom SMB lender).
3. Click **Run GEO Audit**. Progress streams live; when finished, view SoM score, evidence, competitor analysis, and recommendations.
4. Use **Download PDF** to export the report as a PDF.

## Push to a new GitHub repo ("fun projects")

See **[GITHUB_SETUP.md](./GITHUB_SETUP.md)** for step-by-step instructions to create a repo named `fun-projects` on your GitHub and push this code.
