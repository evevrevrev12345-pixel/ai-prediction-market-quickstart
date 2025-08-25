
# AI Prediction Market — Quickstart (Next.js + Prisma SQLite)

This is a minimal, **ready-to-run** starter so you can verify your Node/pnpm setup and see a working website & database quickly.

## Run locally
```bash
pnpm install
copy .env.example .env   # on Windows; macOS/Linux: cp .env.example .env
pnpm prisma generate
pnpm prisma db push
pnpm dev
# open http://localhost:3000
```

## What’s included
- Next.js 14 app with a homepage, API health endpoint, and a DB demo page.
- Prisma + SQLite with a tiny `Demo` table.

## Troubleshooting
- If `prisma` not found, use: `npx prisma generate` and `npx prisma db push`
- Make sure you are in this folder before running commands.
