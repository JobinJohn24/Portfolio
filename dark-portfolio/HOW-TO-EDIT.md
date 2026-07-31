# How to Edit Your Portfolio Yourself

## 📁 File Locations

Your dark portfolio files are located at:
```
/home/user/Portfolio/dark-portfolio/
├── index.html          # Main content - edit text, links, sections
├── style.css           # All styling - edit colors, sizes, spacing
├── script.js           # Interactions - edit animations, behaviors
├── portrait.jpg        # Your photo (you'll add this)
└── README.md           # Documentation
```

---

## 📸 Adding Your Own Photo

### Step 1: Get Your Photo File

**Option A: If your photo is on your computer**
1. Copy the photo file to the `dark-portfolio` folder
2. Rename it to `portrait.jpg` (or `portrait.png`)

**Option B: If your photo is online (LinkedIn, etc.)**
1. Download the image
2. Save it as `portrait.jpg` in the `dark-portfolio` folder

**Photo Requirements:**
- ✅ Minimum size: 640px wide × 800px tall
- ✅ Format: JPG or PNG
- ✅ Professional headshot (chest up)
- ✅ Good lighting, neutral background

### Step 2: Update the HTML

Open `index.html` in any text editor and find this section (around line 51-64):

**FIND THIS:**
```html
<div class="portrait-card">
    <!-- Placeholder: Replace with your own portrait image -->
    <div class="portrait-placeholder">
        <svg width="200" height="240" viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Simple illustrated portrait placeholder -->
            <circle cx="100" cy="80" r="40" fill="#5A6E8C"/>
            <ellipse cx="100" cy="180" rx="70" ry="90" fill="#3D4E66"/>
            <circle cx="88" cy="75" r="6" fill="#2C3847"/>
            <circle cx="112" cy="75" r="6" fill="#2C3847"/>
            <path d="M85 95 Q100 105 115 95" stroke="#2C3847" stroke-width="3" fill="none" stroke-linecap="round"/>
        </svg>
        <p class="placeholder-text">Replace with your photo</p>
    </div>
</div>
```

**REPLACE WITH THIS:**
```html
<div class="portrait-card">
    <img src="portrait.jpg" alt="Jobin John" class="portrait-image">
</div>
```

### Step 3: Add CSS for the Image

Open `style.css` and add this AFTER line 191 (after the `.portrait-placeholder` section):

```css
.portrait-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center bottom;
}
```

### Step 4: Preview Your Changes

**Option A: Open directly in browser**
- Right-click `index.html` → Open with → Your browser
- Or drag `index.html` into your browser window

**Option B: Use a local server (better)**
```bash
cd /home/user/Portfolio/dark-portfolio
python3 -m http.server 8000
# Then open: http://localhost:8000
```

---

## ✏️ Making Text Changes

All text content is in `index.html`. Here's what to change:

### 1. Page Title (Line 6)
```html
<title>Jobin John - Data Scientist</title>
```

### 2. Logo/Name (Line 20)
```html
<div class="logo">Jobin John</div>
```

### 3. GitHub Link (Line 26)
```html
<a href="https://github.com/JobinJohn24" target="_blank" ...>
```

### 4. Hero Section (Lines 46-47)
```html
<p class="eyebrow">Hello, I'm Jobin,</p>
<h1 class="hero-title">Data Scientist &<br>Bioinformatics Developer</h1>
```

### 5. About Bio (Lines 78-79)
Replace the two `<p>` paragraphs with your own bio.

### 6. Skills (Lines 88-99)
Update the three skill columns with your expertise.

---

## 🎨 Changing Colors

All colors are defined in `style.css` at the top (lines 10-17):

```css
:root {
    /* Color Palette */
    --bg-dark: #0c0c0c;         /* Background */
    --accent-blue: #93A8C9;     /* Headings, accents */
    --portrait-bg: #7C93B5;     /* Portrait card */
    --text-gray: #9A9A9A;       /* Body text */
    --nav-gray: #D9D9D9;        /* Nav links */
    --white: #FFFFFF;           /* White text */
}
```

**To change colors:**
1. Pick new colors from [coolors.co](https://coolors.co) or [color.adobe.com](https://color.adobe.com)
2. Replace the hex codes
3. Save and refresh your browser

**Example - Make it more cyan/teal:**
```css
:root {
    --bg-dark: #0a0e1a;
    --accent-blue: #00E5FF;      /* Bright cyan */
    --portrait-bg: #0097A7;      /* Teal */
    --text-gray: #B0BEC5;
    --nav-gray: #ECEFF1;
    --white: #FFFFFF;
}
```

---

## 🔧 Common Edits You Might Want

### Change Font Sizes

In `style.css`:

```css
/* Make hero title bigger */
.hero-title {
    font-size: 64px;  /* Was 56px */
}

/* Make body text larger */
body {
    font-size: 16px;  /* Was 15px */
}
```

### Add More Social Icons

After the GitHub icon (line 30 in `index.html`):

```html
<!-- LinkedIn -->
<a href="https://www.linkedin.com/in/jobinjohn" target="_blank" class="social-icon">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
    </svg>
</a>

<!-- Email -->
<a href="mailto:tuh20214@temple.edu" class="social-icon">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
    </svg>
</a>
```

Then add CSS (in `style.css`):
```css
.social-icon {
    color: var(--white);
    display: flex;
    align-items: center;
    transition: opacity 0.3s ease, transform 0.3s ease;
    margin-left: 16px;
}

.social-icon:hover {
    opacity: 0.8;
    transform: scale(1.05);
}
```

### Change the Contact Button

Replace line 48:
```html
<!-- Email link -->
<a href="mailto:tuh20214@temple.edu" class="cta-link">Contact Me</a>

<!-- Or external link -->
<a href="https://calendly.com/yourlink" target="_blank" class="cta-link">Schedule a Call</a>
```

---

## 📝 Editing Workflow

### 1. Make Changes
Edit the files in any text editor:
- **VS Code** (recommended)
- **Sublime Text**
- **Notepad++**
- **Nano/Vim** (in terminal)

### 2. Preview Locally
Open `index.html` in your browser or use:
```bash
python3 -m http.server 8000
```

### 3. Commit Changes
```bash
cd /home/user/Portfolio
git add dark-portfolio/
git commit -m "Update portfolio with my photo and customizations"
git push origin main
```

### 4. Deploy
If using GitHub Pages:
- Changes appear automatically in 2-3 minutes
- Just push to main branch

If using Netlify/Vercel:
- Redeploy automatically on push

---

## 🖼️ Image Best Practices

### For Your Portrait:
- **Size**: 640×800px minimum (or 1280×1600px for retina)
- **Format**: JPG (smaller file size) or PNG (better quality)
- **Optimize**: Use [TinyPNG](https://tinypng.com) to compress
- **Quality**: 80-90% quality is fine for web

### Cropping Tips:
- Frame from chest up
- Leave some headroom above
- Center yourself in the frame
- Make sure lighting is even

---

## 🆘 Troubleshooting

### Photo not showing?
```bash
# Check the file exists
ls -la dark-portfolio/portrait.jpg

# Check the filename matches exactly (case-sensitive)
# Make sure it's "portrait.jpg" not "Portrait.jpg" or "portrait.JPG"
```

### Changes not visible?
- Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Clear browser cache
- Check you saved the file
- Try incognito/private window

### CSS not working?
- Check for typos in class names
- Make sure you didn't break the syntax (missing `;` or `}`)
- Check browser console (F12) for errors

### Live site not updating?
- Wait 2-3 minutes after pushing
- Check GitHub Actions tab for build errors
- Make sure you pushed to the correct branch

---

## 📚 Learning Resources

### HTML & CSS Basics:
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn)
- [W3Schools](https://www.w3schools.com)
- [CSS-Tricks](https://css-tricks.com)

### Color Tools:
- [Coolors](https://coolors.co) - Color palette generator
- [Adobe Color](https://color.adobe.com) - Color wheel
- [Contrast Checker](https://webaim.org/resources/contrastchecker/) - Accessibility

### Image Tools:
- [TinyPNG](https://tinypng.com) - Compress images
- [Remove.bg](https://remove.bg) - Remove background
- [Squoosh](https://squoosh.app) - Image optimizer

---

## ✅ Quick Reference

### File Structure:
```
dark-portfolio/
├── index.html       ← Edit content here
├── style.css        ← Edit styling here
├── script.js        ← Edit interactions here
├── portrait.jpg     ← Your photo goes here
└── README.md
```

### Common Tasks:
| Task | File | Line(s) |
|------|------|---------|
| Change name | index.html | 6, 20, 46 |
| Change role | index.html | 47 |
| Update bio | index.html | 78-79 |
| Change colors | style.css | 10-17 |
| Add photo | index.html | 51-64 |
| Update links | index.html | 26, 48 |
| Change skills | index.html | 88-99 |

### Quick Commands:
```bash
# Navigate to folder
cd /home/user/Portfolio/dark-portfolio

# Preview locally
python3 -m http.server 8000

# Commit changes
git add .
git commit -m "Your change description"
git push origin main
```

---

**You're all set to edit your portfolio yourself! 🎉**

Remember: Make small changes, preview them, then commit. If something breaks, you can always revert with git!
