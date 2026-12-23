# WiBC Gender Equity Diagnostic (SGED)

Assessment wizard for the Women in Business Charter — suppliers complete an intake, Stripe contribution, and a 7-goal maturity diagnostic, then get a scored results report (and PDF).

## Setup

```bash
cd wibc-sged
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Local dry-run

Set `SGED_DRY_RUN=true` in `.env.local` to skip Stripe / Supabase / HubSpot writes while developing.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run test:pdf` | Dev-only: generate a sample results PDF to `/tmp/wibc-pdf-test` |

### PDF smoke tests (dev only)

- **CLI:** `npm run test:pdf`
- **HTTP:** `GET /api/dev/test-pdf` (returns 404 in production)

## Stack

Next.js · Supabase · Stripe · HubSpot · `@react-pdf/renderer`
