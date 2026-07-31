# Deployment Guide

## GitHub Pages Setup (Recommended)

I've created an automatic deployment workflow for you. Follow these steps:

### Step 1: Enable GitHub Pages

1. Go to https://github.com/JobinJohn24/Portfolio
2. Click **Settings** tab
3. In the left sidebar, click **Pages**
4. Under "Build and deployment":
   - **Source**: Select "GitHub Actions"
   - (NOT "Deploy from a branch")
5. Save

### Step 2: Push the Workflow

The deployment workflow is already created in `.github/workflows/deploy.yml`

Just commit and push:
```bash
cd /home/user/Portfolio
git add .github/workflows/deploy.yml
git commit -m "Add GitHub Pages deployment workflow"
git push origin main
```

### Step 3: Wait for Deployment

1. Go to the **Actions** tab in your repository
2. You'll see a workflow running called "Deploy Dark Portfolio to GitHub Pages"
3. Wait 1-2 minutes for it to complete
4. Once done, your site will be live at:

```
https://jobinjohn24.github.io/Portfolio/
```

## Troubleshooting

### "Workflow not running"
- Check that GitHub Pages source is set to "GitHub Actions" (not "Deploy from a branch")
- Make sure the workflow file is in the main branch
- Check the Actions tab for any errors

### "404 Not Found"
Your site might be at the root path. Try:
- https://jobinjohn24.github.io/Portfolio/
- https://jobinjohn24.github.io/Portfolio/index.html

### "Changes not showing"
- Wait 2-3 minutes after push
- Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)
- Check Actions tab to see if deployment completed
- Clear browser cache

### Still not working?
The workflow deploys the `dark-portfolio` folder as the root. Your site should be at:
```
https://jobinjohn24.github.io/Portfolio/
```

## Alternative: Netlify (Easier Setup)

If GitHub Pages isn't working:

1. Go to https://netlify.com
2. Sign in with GitHub
3. Click "Add new site" → "Import an existing project"
4. Choose your Portfolio repository
5. Settings:
   - **Base directory**: `dark-portfolio`
   - **Build command**: (leave empty)
   - **Publish directory**: `dark-portfolio`
6. Click "Deploy"

Your site will be live at: `https://random-name.netlify.app`
(You can customize the subdomain in settings)

## Alternative: Vercel

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Import your Portfolio repository
5. Settings:
   - **Root Directory**: `dark-portfolio`
   - **Build Command**: (leave empty)
   - **Output Directory**: (leave empty)
6. Click "Deploy"

Your site will be live at: `https://portfolio-xyz.vercel.app`

## Manual Deployment Check

To verify your changes are pushed:

```bash
cd /home/user/Portfolio
git status
git log --oneline -3
```

Make sure you see your recent commits and "nothing to commit, working tree clean".

## Current Status

✅ All files are in the repository
✅ Deployment workflow created
⏳ Waiting for you to enable GitHub Pages in Settings

Once you enable it, deployments will be automatic!
