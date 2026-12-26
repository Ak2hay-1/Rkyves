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
