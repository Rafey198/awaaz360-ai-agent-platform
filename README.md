# Awaaz360 – Open-Source AI Agent Platform

Awaaz360 is an open-source AI agent platform designed to build intelligent voice, chat, RAG, and workflow automation systems. It combines Large Language Models, Retrieval-Augmented Generation, APIs, and agentic workflows to create practical AI assistants for real-world use cases.

This repository is prepared for public GitHub release and Vercel deployment. The main deployable app is a Next.js application with serverless API routes. A separate `streamlit_deploy/` folder is included as an optional Python/Streamlit demo for platforms better suited to long-running Python apps.

## Key Features

- Multi-agent case workflow for input extraction, classification, RAG, evidence review, planning, drafting, verification, risk simulation, and export.
- Voice and text complaint intake with English, Urdu, and Roman Urdu support.
- Retrieval-Augmented Generation over demo policy and SOP documents.
- Upload flow for TXT, PDF, and image files, with safe serverless-friendly in-memory processing.
- Provider-flexible live AI integration for Gemini, OpenAI, and xAI.
- Demo mode that works without API keys.
- Case readiness scoring, evidence checklist, privacy warnings, quality gates, and timeline.
- JSON, TXT, and PDF export utilities.
- Pitch and architecture pages for product demos.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Zod
- Google GenAI SDK
- OpenAI SDK
- jsPDF
- In-memory RAG/vector store
- Optional Python/Streamlit demo in `streamlit_deploy/`

## Architecture Overview

```mermaid
flowchart LR
  User["User voice/text/files"] --> UI["Next.js UI"]
  UI --> API["Next.js API routes"]
  API --> Orchestrator["Agent orchestrator"]
  Orchestrator --> Agents["Specialized AI/rule agents"]
  Orchestrator --> RAG["RAG retriever + demo documents"]
  Agents --> CaseFile["Verified case file"]
  RAG --> CaseFile
  CaseFile --> Export["JSON/TXT/PDF export"]
```

The Next.js frontend renders the user workflow. API routes under `app/api/` run the server-side agent pipeline, provider calls, uploads, and document/RAG endpoints. Demo documents live in `data/demo-documents/` and are loaded read-only at runtime, which is compatible with Vercel serverless functions.

## Project Folder Structure

```text
app/                    Next.js pages, layouts, and API routes
components/             UI, case builder, architecture, pitch, and layout components
data/demo-documents/    Demo policy/SOP text files used by RAG
lib/                    AI agents, providers, schemas, RAG, scoring, privacy, utilities
public/                 Static assets
streamlit_deploy/       Optional Python/Streamlit deployment package
.env.example            Safe environment variable template
```

## Installation

```bash
npm install
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

## Environment Variables

Only add secrets locally in `.env.local` or in your hosting provider dashboard. Do not commit real keys.

| Variable | Required | Description |
| --- | --- | --- |
| `AI_PROVIDER` | No | `gemini`, `openai`, or `xai`. Defaults to `gemini`. |
| `GEMINI_API_KEY` | No | Gemini key for live AI mode. |
| `OPENAI_API_KEY` | No | OpenAI key for live AI mode. |
| `XAI_API_KEY` | No | xAI key for live AI mode. |
| `DEMO_MODE` | No | Set to `true` to force demo responses. |
| `GEMINI_MODEL` | No | Optional Gemini model override. |
| `OPENAI_MODEL` | No | Optional OpenAI model override. |
| `XAI_MODEL` | No | Optional xAI model override. |
| `HF_TOKEN` | No | Optional Hugging Face token for `streamlit_deploy/deploy_hf.py`. |
| `HUGGING_FACE_HUB_TOKEN` | No | Optional Hugging Face token alias for `streamlit_deploy/deploy_hf.py`. |

If no live provider key is configured, the app falls back safely with:

> Demo mode: Add API keys in environment variables to enable live AI features.

## How To Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands:

```bash
npm run lint
npm run build
npm start
```

`npm start` requires a successful `npm run build` first.

## How To Deploy On Vercel

1. Push this repository to GitHub as `awaaz360-ai-agent-platform`.
2. Open Vercel and choose **Add New Project**.
3. Import the GitHub repository.
4. Keep the Framework Preset as **Next.js**.
5. Add live AI environment variables if you want production AI calls.
6. Deploy.

The included Python/Streamlit app is not the primary Vercel target. Streamlit is better deployed separately on Streamlit Community Cloud, Render, Railway, or Fly.io. Keep the Next.js frontend/API on Vercel.

## Vercel Settings

- Framework Preset: `Next.js`
- Root Directory: repository root
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: leave default
- Development Command: `npm run dev`
- Node.js Version: 20 or newer

Required environment variables for live AI:

- `AI_PROVIDER`
- One of `GEMINI_API_KEY`, `OPENAI_API_KEY`, or `XAI_API_KEY`

Optional environment variables:

- `DEMO_MODE`
- `GEMINI_MODEL`
- `OPENAI_MODEL`
- `XAI_MODEL`

The Hugging Face variables in `.env.example` are only for the optional Streamlit deployment helper and are not needed on Vercel.

## Common Deployment Errors And Fixes

- Missing API key: deployment succeeds, but live AI uses demo mode. Add a provider key in Vercel Project Settings -> Environment Variables.
- `npm start` fails locally: run `npm run build` first.
- TypeScript or ESLint failure: run `npm run lint` and `npm run build` locally before pushing.
- File uploads do not persist: Vercel serverless functions are ephemeral. This app processes uploads in memory by design.
- RAG store resets after deployment/function restart: use a persistent database or vector store for production.
- Streamlit does not run on Vercel: deploy `streamlit_deploy/` separately on a Python-friendly host.

## Screenshots

Add screenshots after your first public deployment:

- Home page
- Case builder
- RAG evidence panel
- Exported case file
- Architecture page

## Roadmap

- Persistent vector database support with pgvector, Pinecone, or similar.
- Real OCR and vision extraction for images and PDFs.
- Authentication and user-owned case history.
- Webhook and automation integrations.
- WhatsApp/SMS workflow delivery.
- Full multilingual UI.
- Production observability, rate limiting, and audit logs.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Security

Please report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## License

MIT License. See [LICENSE](LICENSE).
