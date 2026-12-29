# Rkyves Website

Professional multi-page marketing website for **Rkyves** — a technology and digital solutions company.

## Pages

- **Home**: what Rkyves keeps running, live client sites, what it builds, how a project runs
- **Services**: every service, each with its own anchor (`/services#hosting`)
- **Cullinos**: the restaurant product and its plans
- **About**, **Contact**, **Privacy** and **Terms**

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [TypeScript](https://www.typescriptlang.org/)
- [Resend](https://resend.com/) — contact form emails
- [Lucide React](https://lucide.dev/) — icons

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example env file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) |
| `CONTACT_EMAIL` | Where form submissions are delivered |
| `RESEND_FROM_EMAIL` | Sender on a domain verified in Resend. Needed for real delivery |
| `CRON_SECRET` | Long random value. Vercel sends it with the daily reminder job; without it that job is refused |
| `CULLINOS_API_URL` | Cullinos API address, ending in `/api/v1` |
| `CULLINOS_PROVISION_KEY` | Same value as `INTERNAL_API_KEY` on the Cullinos server. No default: without it, Cullinos changes are refused |
| `RAZORPAY_WEBHOOK_SECRET` | The secret set on the webhook in Razorpay. Messages without a matching signature are refused |

### 3. Update contact details

Edit [`lib/constants.ts`](lib/constants.ts) to set your real:

- Email address
- Phone number
- WhatsApp number
- Business address

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact Form Setup (Resend)

1. Create a free account at [resend.com](https://resend.com)
2. Generate an API key and set `RESEND_API_KEY`
3. Verify your domain in Resend and set `RESEND_FROM_EMAIL`, for example `Rkyves Website <hello@rkyves.com>`.
   Without it, Resend's test sender is used, which only delivers to the Resend account's own address
4. Set `CONTACT_EMAIL` to the inbox that should get the notices

When `DATABASE_URL` is set, each enquiry is saved as a lead in Rkyves OS before the e-mail goes out, so it is kept even if the e-mail fails. The visitor sees an error only when neither works.

## Daily reminder job

Vercel calls `/api/os/cron` once a day (see `vercel.json`). It marks overdue invoices, sends renewal reminders and suspends Cullinos tenants whose grace period has ended.

- **Settings > Automation** in Rkyves OS lists who would get a message if the job ran now, without sending anything
- **Run Now** on the same page works for staff who can manage settings, with or without `CRON_SECRET`

## Sign-in limit

Wrong tries on `/os/login` and `/portal/login` are counted in the audit log, so no extra table or setting is needed. The numbers are in [`lib/os/auth/login-limit.ts`](lib/os/auth/login-limit.ts):

- 5 wrong tries for one e-mail from one address, or 20 from one address for any e-mails, in 15 minutes
- 50 wrong tries for one e-mail from anywhere in an hour. An address that signed in to that account in the last 30 days is not held back by this one

The visitor sees how many minutes to wait, and staff see each wrong try on the Audit page.

## Deploy on Vercel

1. Push the project to GitHub
2. Import the repo at [vercel.com](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Project Structure

```
app/
  (marketing)/          # Public pages
  os/, portal/          # Staff and client areas
  api/contact/route.ts  # Contact form API
components/
  marketing/            # Parts of the public pages (rack, cables, site windows)
  os/, portal/          # Parts of the staff and client areas
lib/
  constants.ts          # Site text and contact details
  work.ts               # Client sites shown on the home page
  validations.ts        # Form validation (Zod)
public/work/            # Screenshots of the client sites
```

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```
