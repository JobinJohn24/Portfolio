# Deployment Guide

This site deploys to **Vercel only**. There is no build step — the files in
`dark-portfolio/` are served as-is.

## How it's wired

`vercel.json` at the repository root tells Vercel what to do:

```json
{
  "framework": null,
  "buildCommand": null,
  "outputDirectory": "dark-portfolio"
}
```

- `framework: null` — no framework preset (this is plain HTML/CSS/JS)
- `buildCommand: null` — no build command override; with no framework preset and
  no `package.json` at the repository root, there is nothing for Vercel to run
- `outputDirectory` — serve the `dark-portfolio` folder as the site root

## Deploying

Push to `main`. Vercel builds and promotes to production automatically.

```bash
git add .
git commit -m "Your message"
git push origin main
```

Watch the deployment at https://vercel.com/dashboard → your Portfolio project →
Deployments.

## One-time Vercel dashboard check

In **Project Settings → General → Root Directory**, this must be **empty**
(the repository root). If it's set to `dark-portfolio`, Vercel looks for
`vercel.json` *inside* that folder and the config above is ignored, which
double-nests the output path and produces a 404.

Leave **Build & Development Settings** on their defaults — `vercel.json`
overrides them.

## Troubleshooting

### 404 on the deployed URL
- Confirm Root Directory is empty (see above).
- Confirm `vercel.json` is at the repository root, not inside `dark-portfolio/`.
- Check the deployment's Build Logs for the resolved output directory.

### Changes not showing
- Confirm the push landed: `git log --oneline -3` and check GitHub.
- Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows/Linux).

### Contact form does nothing
Expected until it's connected. The form in `index.html` posts to
`https://formspree.io/f/YOUR_FORM_ID`, a placeholder. Create a free form at
formspree.io and replace `YOUR_FORM_ID` with your real ID. Until then,
submitting shows an on-page reminder instead of sending.

## Local preview

No server required — open `dark-portfolio/index.html` in a browser. If you
prefer a local server:

```bash
npx serve dark-portfolio
```
