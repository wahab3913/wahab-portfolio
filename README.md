# Wahab Noor — Portfolio

A personal portfolio laid out like a search results page: a search bar, result-style
projects and career, a profile card on the right, and an encyclopedia-style About page.
Built with Next.js (App Router), TypeScript and Tailwind CSS. Light and dark mode included.

## Edit your content

Everything you see on the page comes from one file: `src/data/profile.ts`.

- **Photo:** your LinkedIn photo is at `public/wahab.jpg`. Replace that file to change it.
- **CV download:** put your CV at `public/Wahab_Noor_CV.pdf`, then set `cvUrl: "/Wahab_Noor_CV.pdf"`.
- **GitHub:** set `github` to your profile URL (the button stays hidden while it is empty).
- Projects, experience, skills and the FAQ answers are plain lists in the same file.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploy on Vercel

1. Create a new repository on GitHub (for example `portfolio`) and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. Go to vercel.com, sign in with GitHub, click **Add New… → Project**, and import the repository.
3. Leave the settings as they are (Vercel detects Next.js) and click **Deploy**.
4. Every later `git push` redeploys the site automatically. You can add a custom domain under
   **Project → Settings → Domains**.
