# Project memory

## Product intent & audience

- Vite + React SPA for a Montreal-based local service business (bilingual EN/FR via i18n translation files, Quebec/Law 25 awareness).
- Single-page marketing site: hero, testimonials, FAQ, contact form; legal/404 added as extra routes.
- Contact submissions go through a form endpoint (Formspree-style) configured via env vars.

## Brand personality & voice

- On-brand styling consistent across pages (404, legal, banner follow the existing theme).
- Bilingual copy required for user-facing additions (EN/FR translation files).

## Visual design & UX direction

- Tailwind CSS, lucide-react icons, system fonts (no web fonts loaded).
- Anchor-based nav on the home page; mobile menu; responsive grids; ≥44px tap targets.
- Toast system (`Toast.tsx`) with success/error variants for user actions.
- Landmarks, heading hierarchy, focus-visible rings in place; `prefers-reduced-motion` supported.
- Above-fold hero image intentionally eager; below-fold images use `loading="lazy"` + explicit width/height.

## Decisions, constraints & rationale

- Pre-launch checklist audit (20 items) completed; all missing/partial items fixed.
- Routing: SPA fallback in `vercel.json`; added `/privacy`, `/terms`, and a 404 route wired in `main.tsx`.
- Security headers (X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, HSTS) live in `vercel.json`.
- Secrets must live in env vars, never in code: `VITE_FORM_ENDPOINT`, `VITE_FORM_ACCESS_KEY` (contact form), `VITE_ANALYTICS_ID`, site URL for canonicals — documented in `.env.example`. These must be set in Vercel project settings; previously a form access key was hardcoded (removed).
- Contact form: honeypot field, 10s submit rate-limit, client validation, bilingual loading/error/success states.
- Analytics: env-gated gtag placeholder (`VITE_ANALYTICS_ID`) + `trackEvent` on hero CTA and contact submit; gated on cookie consent accept.
- SEO: per-site meta + canonical, OG/Twitter tags with `og:image`, `LocalBusiness` JSON-LD (Montreal service area), `robots.txt`, sitemap including legal pages.
- Legal pages use a shared `LegalPage.tsx` template; cookie banner stores choice in `localStorage` key `cookie-consent` (opt-in, Law 25 model, clearable via browser storage).
- New files: `ContactForm.tsx`, `Toast.tsx`, `CookieConsent.tsx`, `LegalPage.tsx`, `NotFoundPage.tsx`, `PrivacyPage.tsx`, `TermsPage.tsx`, `analytics.ts`; public assets: `favicon.svg`, `site.webmanifest`, apple-touch-icon, `robots.txt`, updated `sitemap.xml`.
- Pre-existing typecheck errors remain in untouched checkout/dashboard components; all touched files typecheck clean and the build passes.

## Open questions & assumptions

- Testimonials ("Sarah Johnson", "Mike Rodriguez", "Lisa Chen") appear fictional — replace or remove before launch (Law 25 / consumer-protection risk).
- Stats ("500+ happy customers", "15+ years", "24/7 emergency") unverified — confirm accuracy.
- Hardcoded `© 2024` copyright in both translation files — should be current year.
- Favicon/OG image are clean placeholders; confirm final brand assets.
- Contact form requires real endpoint + access key in hosting env vars to function.