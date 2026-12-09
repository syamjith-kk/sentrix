# Sentrix

Sentrix is a cybersecurity services website prototype with a public landing page and separate sign-in and dashboard views for users and officials. The dashboard currently includes placeholder data; it is not connected to a live monitoring feed.

## Run locally

Use Node.js 22.13 or later in the 22.x line, or Node.js 24, with npm.

```sh
git clone https://github.com/syamjith-kk/sentrix.git
cd sentrix
npm ci
```

Create a `.env.local` file in the project root:

```dotenv
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Use your project's public anon key, not a service-role key. For sign-in to work, the Supabase project needs email/password authentication and a `profiles` table with `id`, `role`, `full_name`, and `official_id` columns. Users need a matching profile row. This repository does not include database migrations.

Run `npm run dev` and open the URL printed by Vite.

## Project scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run lint` | Runs ESLint |
| `npm run build` | Produces the production build |
| `npm run preview` | Builds and serves the app locally with Wrangler |
| `npm run deploy` | Builds and deploys through Cloudflare Wrangler |

The app uses React, Vite, React Router, and Supabase. Cloudflare settings live in `wrangler.jsonc`.
