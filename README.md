# EmpowerED NYU website

The website for EmpowerED, NYU's student-led consultancy for educational development. It's built with [Astro](https://astro.build) and deployed to GitHub Pages.

**Live site:** https://mzwang74.github.io/empowered-nyu/

## Run locally (for editing)
```sh
npm install
npm run dev        # http://localhost:4321/empowered-nyu/
npm run build && npm run preview
```

## Where things live
- `src/pages/`: one file per page (home, About, Services, Team, Contact, Get Involved)
- `src/data/`: editable content
  - `team.json`: Team page cards, in order
  - `partners.json`: partner logos
  - `testimonials.json`: home page quotes
- `src/assets/team/`: team headshots, one per member, named after the `photo` field in team.json (any size; Astro makes the smaller versions)
- `src/components/`: header, footer, team card and the "Let's Close the Gap" banner
- `src/layouts/BaseLayout.astro`: `<head>`, the paper texture and shared scripts
- `public/styles/`: page styles
- `public/legacy/`: animation scripts (scroll reveals, rough-notation sketches, the WebGL paper shader)
- `public/logos/`: partner logo files

Every internal link goes through `u` from `src/lib/paths.ts`, so the site works under the `/empowered-nyu/` base path.

## Deploy
Pushing to `main` builds and deploys to https://mzwang74.github.io/empowered-nyu/ through `.github/workflows/deploy.yml` (Settings → Pages → Source: GitHub Actions).
