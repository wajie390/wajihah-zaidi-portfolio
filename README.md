# Wajihah Zaidi Portfolio

Personal developer portfolio built with Next.js, TypeScript, Tailwind CSS and Motion.

Live site: [https://wajihah-zaidi-portfolio.vercel.app](https://wajihah-zaidi-portfolio.vercel.app)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3003](http://localhost:3003).

## Production build

```bash
npm run build
npm start
```

## Where to update content

- Contact details, LinkedIn and GitHub: `data/site.ts`
- Resume PDF: `public/resume/Wajihah-Zaidi-Resume.pdf`
- Project screenshots: add images to `public/images` and set `src` on a project's `screenshots` entry in `data/projects.ts` (or `screenshot` for other projects)
- Project GitHub and demo links: `data/projects.ts`
- Skills, experience and education: `data/skills.ts`, `data/experience.ts`, `data/education.ts`

## Deployment

This repository is hosted on Vercel. Set `NEXT_PUBLIC_SITE_URL` if a custom domain is attached.
