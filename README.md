# PALVIA — palvia.xyz

Clean hands, explained simply. Next.js site for the PALVIA clean-hands
education brand (TikTok @palvia.xyz).

- Homepage with email subscribe form (`app/page.tsx`, `app/api/subscribe/route.ts`)
- Daily blog in `lib/posts.ts` — one post per day mirroring the TikTok
  videos: one searchable phrase, one tip, CDC-accurate claims only
- SEO: per-post metadata, sitemap, robots

## Run
npm install
npm run dev

## Before launch
Set `SUBSCRIBE_WEBHOOK_URL` to your email provider's subscribe webhook
(Buttondown / ConvertKit / Resend) so signups are stored. Without it,
signups are only logged.
