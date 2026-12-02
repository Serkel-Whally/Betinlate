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

## Supabase setup
1. Create a Supabase project.
2. Apply `supabase/schema.sql` in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local` and fill in the project URL, anon key and site URL.
4. Add the same environment variables to Vercel.
5. In Supabase Authentication URL settings, add your deployed site URL and `/auth/callback` to the allowed redirect URLs.
6. For provider approval, an administrator must verify the applicant and update the member role to `provider` using a trusted admin workflow. Never expose a service-role key in the browser.

## Current integration boundary
Supabase email/password authentication and private provider application / listing draft flows are implemented in code, but they only become active after the project environment variables and SQL schema are configured. Payment processing, order fulfilment, secure code encryption/decryption and delivery, automated identity verification, and production moderation are not active.

## Launch safeguards
- Do not expose betting codes before a verified payment.
- Never trust a browser redirect as proof of payment; verify signed provider webhooks server-side.
- Keep secret codes out of public listing tables and client-readable APIs.
- Confirm applicable gambling, advertising, consumer-protection, age-verification and payment rules in each launch market. BetShelf must not market selections as guaranteed wins.
