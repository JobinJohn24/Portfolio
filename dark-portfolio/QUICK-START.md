# 🚀 Quick Start Guide - Get Your Portfolio Live in 40 Minutes

## Step 1: Update Text (10 minutes)

Open `index.html` and make these changes:

### Line 6 - Page Title
```html
<!-- BEFORE -->
<title>Your Name - Full Stack Developer</title>

<!-- AFTER -->
<title>Jobin John - Data Scientist & Bioinformatics Developer</title>
```

### Line 20 - Logo
```html
<!-- BEFORE -->
<div class="logo">YourNameHere</div>

<!-- AFTER -->
<div class="logo">Jobin John</div>
```

### Line 26 - GitHub Link
```html
<!-- BEFORE -->
<a href="https://github.com/yourusername" target="_blank" ...>

<!-- AFTER -->
<a href="https://github.com/JobinJohn24" target="_blank" ...>
```

### Line 46-47 - Hero Section
```html
<!-- BEFORE -->
<p class="eyebrow">Hello, I'm [Your Name],</p>
<h1 class="hero-title">Full Stack<br>Developer</h1>

<!-- AFTER -->
<p class="eyebrow">Hello, I'm Jobin,</p>
<h1 class="hero-title">Data Scientist &<br>Bioinformatics Developer</h1>
```

### Lines 78-79 - About Bio
```html
<!-- BEFORE -->
<p>I'm a passionate full stack developer...</p>
<p>When I'm not coding...</p>

<!-- AFTER -->
<p>I'm a data scientist and bioinformatics developer passionate about genomics, machine learning, and space-inspired innovation. With expertise in R, Python, and modern web technologies, I transform complex biological data into actionable insights.</p>
<p>From building genome assembly pipelines to creating sports analytics dashboards, I love tackling diverse computational challenges. Currently exploring the intersection of clinical data science and precision medicine.</p>
```

### Lines 88-99 - Skills
```html
<!-- BEFORE -->
<div class="skill-column">
    <h3 class="skill-heading">Front-End</h3>
    <p class="skill-subtext">5+ Years Experience</p>
</div>
<div class="skill-column">
    <h3 class="skill-heading">Python</h3>
    <p class="skill-subtext">3 Years Experience</p>
</div>
<div class="skill-column">
    <h3 class="skill-heading">Machine Learning</h3>
    <p class="skill-subtext">50+ Hours Experience</p>
</div>

<!-- AFTER -->
<div class="skill-column">
    <h3 class="skill-heading">Bioinformatics</h3>
    <p class="skill-subtext">Genomics & Data Analysis</p>
</div>
<div class="skill-column">
    <h3 class="skill-heading">Machine Learning</h3>
    <p class="skill-subtext">Python & R</p>
</div>
<div class="skill-column">
    <h3 class="skill-heading">Web Development</h3>
    <p class="skill-subtext">React & Full Stack</p>
</div>
```

---

## Step 2: Add Your Photo (15 minutes)

### Option A: Use Existing Photo
1. Find a professional photo (LinkedIn, etc.)
2. Save it as `portrait.jpg` in the `dark-portfolio` folder
3. Make sure it's at least 640×800px

### Option B: Take New Photo
1. Use your phone in portrait mode
2. Stand against neutral background
3. Good lighting (near window, daytime)
4. Chest-up shot, look at camera
5. Save as `portrait.jpg`

### Option C: Use AI Avatar
1. Go to [Avatoon](https://avatoon.me/) or [PhotoRoom](https://photoroom.com)
2. Upload a photo
3. Download professional avatar
4. Save as `portrait.jpg`

### Update HTML
In `index.html`, replace lines 52-64 with:
```html
<div class="portrait-card">
    <img src="portrait.jpg" alt="Jobin John" style="width: 100%; height: 100%; object-fit: cover; object-position: center bottom;">
</div>
```

---

## Step 3: Deploy to GitHub Pages (15 minutes)

### 3.1 Commit Your Changes
```bash
cd /home/user/Portfolio
git add dark-portfolio/
git commit -m "Customize dark portfolio with personal information and photo"
git push origin main
```

### 3.2 Enable GitHub Pages
1. Go to https://github.com/JobinJohn24/Portfolio
2. Click **Settings** tab
3. Scroll to **Pages** in left sidebar
4. Under "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **Save**

### 3.3 Access Your Live Site
Wait 2-3 minutes, then visit:
```
https://jobinjohn24.github.io/Portfolio/dark-portfolio/
```

**Share this link on:**
- LinkedIn profile
- Resume
- Email signature
- GitHub profile README

---

## Step 4: Quick Improvements (Optional - 20 minutes)

### Add Email Contact
Replace line 48 in `index.html`:
```html
<!-- BEFORE -->
<a href="#contact" class="cta-link">Contact Me</a>

<!-- AFTER -->
<a href="mailto:tuh20214@temple.edu" class="cta-link">Contact Me</a>
```

### Add LinkedIn Icon
Add after line 30 in `index.html`:
```html
<a href="https://www.linkedin.com/in/jobinjohn" target="_blank" rel="noopener noreferrer" class="linkedin-icon" aria-label="LinkedIn Profile">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
    </svg>
</a>
```

Then add to `style.css` after line 148:
```css
.linkedin-icon {
    color: var(--white);
    display: flex;
    align-items: center;
    transition: opacity 0.3s ease, transform 0.3s ease;
    margin-left: 16px;
}

.linkedin-icon:hover {
    opacity: 0.8;
    transform: scale(1.05);
}
```

---

## ✅ Success Checklist

After completing all steps, you should have:
- [ ] All "YourNameHere" placeholders replaced
- [ ] Your actual photo displayed
- [ ] Correct GitHub link
- [ ] Customized bio
- [ ] Relevant skills listed
- [ ] Site deployed and live
- [ ] Shareable link ready

**Your live portfolio URL:**
```
https://jobinjohn24.github.io/Portfolio/dark-portfolio/
```

---

## 🆘 Need Help?

### Photo not showing?
- Make sure file is named exactly `portrait.jpg`
- Check it's in the same folder as `index.html`
- Try refreshing with Ctrl+Shift+R (hard refresh)

### Changes not showing on live site?
- Wait 2-3 minutes after pushing
- Clear browser cache
- Try incognito/private window

### Site not deploying?
- Check GitHub Pages is enabled in Settings
- Make sure you pushed to `main` branch
- Check Actions tab for build errors

---

## 🎯 Next Steps

Once your basic portfolio is live:
1. Read `IMPROVEMENTS.md` for enhancement ideas
2. Add a projects section
3. Implement contact form
4. Add SEO meta tags
5. Consider custom domain

**Total time invested: 40 minutes**
**Result: Professional portfolio live on the internet! 🎉**
