# Contributing

Thank you for helping improve Awaaz360.

## Development Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Leave API keys blank to use demo mode. Add real keys only to `.env.local` or your hosting provider environment settings.

## Pull Request Guidelines

- Keep changes focused and avoid unrelated refactors.
- Run `npm run lint` and `npm run build` before opening a pull request.
- Do not commit `.env`, `.env.local`, credentials, generated build output, or dependency folders.
- Include screenshots for visible UI changes.
- Update the README when behavior, routes, setup, or environment variables change.

## Code Style

- Prefer existing project patterns and components.
- Keep TypeScript types explicit at API and agent boundaries.
- Keep server-only provider code inside server routes or `lib/ai`.
- Use demo-mode fallbacks for features that need external AI keys.

## Issues

When opening an issue, include:

- What you expected to happen.
- What actually happened.
- Steps to reproduce.
- Relevant logs or screenshots, with secrets removed.
