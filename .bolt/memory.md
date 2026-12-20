# Project memory

## Product intent & audience

- USDN ecosystem site: Vite React SPA with Supabase auth plus an ecosystem/marketing layer. Audiences: general visitors, meme-coin community (growth channel for USDN), project founders submitting listings, and an internal ops team that reviews data via Supabase dashboard.
- Core areas: auth (login/signup/forgot/reset), Ecosystem page with meme-coin launchpad section, dynamic project detail pages, submit-project flow, and a Mint USDN page.

## Brand personality & voice

- Clean, minimal "plain white-style" presentation; straightforward, community-friendly tone. Meme-coin section framed as community-driven and growth-oriented.

## Visual design & UX direction

- White minimal aesthetic, stock photos via plain `<img>` tags in hero/intro.
- Responsive header with mobile menu; "Sign in" button; "Mint USDN" header button leads to mint page.
- Ecosystem meme section: project grid (image, ticker, USDN backing amount) linking to dynamic detail pages (about, tokenomics with USDN-supported liquidity, supply, roadmap, future plans, team, socials).
- Submit-project page styled like CoinMarketCap's listing form (name, ticker, supply, description, tokenomics, blockchain, website/socials, team, requested backing).
- Mint page: 2,000,000 USDN community reserve display, treasury wallet with copy button, 4-step claim guide.

## Decisions, constraints & rationale

- Client-only SPA; no server-side code. Supabase is the backend.
- Auth: Supabase email/password; signup collects name and writes a row to a `profiles` table. Forgot-password requests are logged to a password-reset-requests table; reset link targets `/reset-password` (Supabase site URL must be configured).
- Meme projects stored in a Supabase projects table, served by slug; submissions save as "pending" and only render publicly once approved in Supabase dashboard. Team invests USDN backing per project (20k–100k cap). Three seed projects preloaded.
- Mint claims (amount, wallet, tx hash) save to a mint-requests table for manual verification/fulfillment; initial 2M USDN reserved for community, distributed in exchange for USDT/USDC sent to treasury wallet.
- Supabase connection via build-time env vars, provisioned in hosted environment. Auth/credential requirements stay active; never store credentials or secrets in memory.
- Router uses a standalone plugin (Start plugin removed).

## Open questions & assumptions

- Treasury wallet on Mint page is a placeholder and must be replaced with the real address before launch.
- Supabase dashboard site URL still unconfirmed for password-reset redirects.
- Ops flow for reviewing/approving pending projects and mint requests is manual via Supabase dashboard; no admin UI yet.
- Business identity/copy still not captured.