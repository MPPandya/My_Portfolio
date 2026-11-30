# Madhav's portfolio

Next.js (App Router) portfolio with a dark terminal theme. All content lives in
`data/content.ts`.

## Edit your content

Open `data/content.ts` and replace every `TODO`:
email, GitHub, LinkedIn, project links. To add a résumé, drop `resume.pdf`
into `public/` and set `resume: "/resume.pdf"`.

Keep detection write-ups generic: no customer names, hostnames, index names
or anything client-specific.

## Run locally

Requires Node.js 18.18+ (20 LTS recommended).

    npm install
    npm run dev

Open http://localhost:3000

## Deploy free on Vercel

1. Create a new empty repo on GitHub (e.g. `portfolio`).
2. Push this folder:

       git init
       git add .
       git commit -m "Initial portfolio"
       git branch -M main
       git remote add origin https://github.com/<you>/portfolio.git
       git push -u origin main

3. Go to https://vercel.com, sign in with GitHub (Hobby plan is free).
4. Add New > Project > import the `portfolio` repo > Deploy.
   Vercel detects Next.js automatically; no settings to change.
5. You get a URL like `portfolio-<you>.vercel.app`. Every `git push`
   redeploys automatically.

Optional: rename the project in Vercel settings for a cleaner subdomain, or add
a custom domain under Settings > Domains.
