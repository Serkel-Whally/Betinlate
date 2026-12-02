# BetShelf

BetShelf is a responsive marketplace for discovering and comparing betting-code listings from independent providers.

## Stack
- Next.js App Router
- React + TypeScript
- CSS design system (no paid UI dependencies)
- Supabase/PostgreSQL schema prepared in `supabase/schema.sql`

## Run locally
```bash
npm install
npm run dev
```

## Current interface
- Premium responsive marketplace homepage with search, sport filters, sorting and listing details
- Login screen UI (authentication not yet connected)
- Provider workspace dashboard
- Provider listing submission form (preview only; does not save or publish)
- 18+ and responsible-play messaging
- GitHub Actions production-build workflow

## Database setup
1. Create a Supabase project.
2. Review `supabase/schema.sql` and apply it in the Supabase SQL editor.
3. Configure the environment variables from `.env.example` in your local environment and deployment provider.
4. Implement server-side authentication, provider role approval, listing persistence and moderation before accepting live submissions.

## Not connected yet
Authentication, listing persistence, real provider verification, payment processing, order fulfilment, secure code decryption/delivery, and production moderation are not active. The homepage and dashboard use sample content. The listing form is a non-persistent preview only.

## Launch safeguards
- Do not expose betting codes before a verified payment.
- Never trust a browser redirect as proof of payment; verify signed provider webhooks server-side.
- Keep secret codes out of public listing tables and client-readable APIs.
- Confirm applicable gambling, advertising, consumer-protection, age-verification and payment rules in each launch market. BetShelf must not market selections as guaranteed wins.
