# Saasfly Manual Setup Checklist

> Use this list as you collect secrets for `.env.local` and Vercel's Environment Variables page. Replace placeholder values with the actual keys generated from each provider. Never commit the populated `.env.local` file.

## 1. Database
- Provision a Postgres instance (Supabase, Vercel Postgres, Neon, Render, etc.).
- Copy the full connection string and set `POSTGRES_URL`. Make sure the database user has permissions to create tables.
- If you rotate credentials later, update the variable both locally and on Vercel.

## 2. Authentication
- Generate a NextAuth secret with `openssl rand -base64 32` → `NEXTAUTH_SECRET`.
- Set `NEXTAUTH_URL` to your deployed domain (保持本地为 `http://localhost:3000`).
- Create a GitHub OAuth app (Homepage/Authorization URL: your app URL, Callback URL: `<APP_URL>/api/auth/callback/github`). Copy the Client ID/Secret to `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`.
- (Optional) If using the `apps/auth-proxy`, create `AUTH_SECRET` (random string) and set `AUTH_REDIRECT_PROXY_URL` to the proxy domain.

## 3. Email (Resend)
- Create a verified domain in Resend.
- Copy the API key to `RESEND_API_KEY` and choose a verified sender (`RESEND_FROM`, e.g. `Saasfly <hello@yourdomain.com>`).

## 4. Stripe Billing
- Create the products and pricing plans for Standard, Pro, and Business tiers. Capture the product and price IDs for the monthly/yearly options.
- Set `STRIPE_API_KEY` (secret key) and create a webhook signing secret for the endpoint `<APP_URL>/api/webhooks/stripe` → `STRIPE_WEBHOOK_SECRET`.
- Populate the published price IDs: `NEXT_PUBLIC_STRIPE_STD_PRODUCT_ID`, `NEXT_PUBLIC_STRIPE_STD_MONTHLY_PRICE_ID`, `NEXT_PUBLIC_STRIPE_PRO_PRODUCT_ID`, `NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID`, `NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID`, `NEXT_PUBLIC_STRIPE_BUSINESS_PRODUCT_ID`, `NEXT_PUBLIC_STRIPE_BUSINESS_MONTHLY_PRICE_ID`, `NEXT_PUBLIC_STRIPE_BUSINESS_YEARLY_PRICE_ID`.

## 5. Analytics (optional)
- Create a PostHog project if you plan to use analytics. Copy the Public Key and Host to `NEXT_PUBLIC_POSTHOG_KEY` / `NEXT_PUBLIC_POSTHOG_HOST` (or leave blank to disable).

## 6. Admin Defaults & Debug
- Update `ADMIN_EMAIL` with a comma-separated list of admin user emails.
- Set `IS_DEBUG` to `true` only if you need verbose NextAuth logs locally.

## 7. Sync to Vercel
- Mirror every non-public secret into Vercel → Settings → Environment Variables. Create entries for Production, Preview, and Development environments as needed.
- After updating values, trigger a redeploy so the new environment variables take effect.

## 8. Local Follow-up
- Once all variables are in place, run `bun run db:push` to apply Prisma schema to the database.
- Start the app locally with `bun run dev:web` and confirm login, billing, and emails (use Stripe test keys and Resend sandbox if needed).
