# Project memory

## Product intent & audience

- Marketing/lead-gen website for a small business, migrating from a full-stack (Cloudflare/Base44) setup to a **client-only Vite React SPA**.
- Core features: informational pages (hero, intro, contact form) plus user accounts and a contact/enquiry form.
- Audience: general site visitors; operations team reads contact submissions internally.

## Brand personality & voice

- Simple, clean, "plain white-style" presentation — straightforward and unfussy.

## Visual design & UX direction

- White, minimal aesthetic; stock photos (via plain `<img>` tags) replaced a removed Base44 image component in hero/intro sections.
- "Sign in" button in the header on both desktop and mobile menus; simple account page showing signed-in email with sign-out.
- Responsive header with mobile menu.

## Decisions, constraints & rationale

- Removed all server-side code (Cloudflare modules), server config, and Base44 image/auth helpers; app is client-only.
- Auth via **Supabase email/password**: Sign in, Create account, Forgot password, Reset password pages; reset email link targets `/reset-password` (site URL must be set in Supabase dashboard).
- Contact enquiries written to a Supabase `contact_messages` table with RLS: public can insert, no public read (ops team reads via dashboard).
- Supabase connection details come from environment variables at build time; they are provisioned in the hosted environment. Store secrets only in secure env/storage, never in code.
- Auth requirements are active: keep references to secure credential storage; never record credentials in memory.
- Route tree now uses a standalone router plugin (auto-generation ended when the Start plugin was removed).

## Open questions & assumptions

- Assumed Supabase env vars (public URL + anon key) are provisioned automatically; if forms show connection errors in preview, check hosted environment variables.
- Supabase dashboard site URL not yet confirmed as set for password-reset redirects.
- Exact business identity/copy not yet captured in memory.