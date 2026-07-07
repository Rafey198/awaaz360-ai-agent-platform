# Security Policy

## Supported Versions

Security fixes are accepted for the current `main` branch.

## Reporting A Vulnerability

Please do not open public issues for security vulnerabilities.

Report privately by contacting the project maintainer through the GitHub repository owner profile or by using GitHub Security Advisories once enabled for the repository.

Include:

- Affected files, routes, or components.
- Steps to reproduce.
- Impact and severity.
- Any suggested fix.

## Secret Handling

- Never commit `.env`, `.env.local`, production keys, API tokens, database URLs, or private credentials.
- Use `.env.example` for safe placeholders only.
- Store production secrets in Vercel Environment Variables or the relevant deployment platform.
- Rotate any credential that was committed, shared, pasted into logs, or exposed in a screenshot.

## Deployment Notes

Awaaz360 uses Vercel-compatible serverless API routes for the main Next.js app. Serverless functions should not write persistent files to disk. Use external storage for production uploads, audit logs, databases, or vector stores.
