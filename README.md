# PALVIA — palvia.xyz

<img width="150" height="150" alt="palvia-droplet" src="https://github.com/user-attachments/assets/a6733c96-ad17-466c-951f-5a3a5529b66d" />
<img width="400" height="400" alt="palvia-droplet" src="https://github.com/user-attachments/assets/185fc439-1cf0-4b21-ae64-28d727207ad7" />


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
