# Dark Portfolio Landing Page

A single-page, dark-themed developer portfolio built with pure HTML, CSS, and vanilla JavaScript.

## Features

- 🎨 Dark theme with sophisticated color palette
- 📱 Fully responsive (mobile-first design)
- ✨ Subtle scroll animations
- 🚀 Zero dependencies, lightweight and fast
- ♿ Accessible navigation and semantic HTML

## Color Palette

- **Background**: `#0c0c0c` (near-black)
- **Primary Accent**: `#93A8C9` (soft periwinkle blue)
- **Portrait Frame**: `#7C93B5` (muted slate blue)
- **Body Text**: `#9A9A9A` (mid gray)
- **Nav Links**: `#D9D9D9` (light gray)
- **White Text**: `#FFFFFF`

## Quick Start

1. Open `index.html` in your browser
2. Customize the content (see below)
3. Deploy to any static hosting service (Netlify, Vercel, GitHub Pages, etc.)

## Customization Guide

### 1. Personal Information

**In `index.html`:**

- **Line 6**: Update the `<title>` tag with your name and role
- **Line 20**: Change `YourNameHere` to your actual name/brand
- **Line 22-24**: Update navigation links if needed
- **Line 26**: Replace GitHub URL with your profile
- **Line 41**: Replace `[Your Name]` with your name
- **Line 42**: Update role (e.g., "Front-End Developer", "Data Scientist", etc.)

### 2. Portrait Image

**Replace the placeholder SVG with your photo:**

In `index.html`, replace lines 48-56 (the `.portrait-placeholder` div) with:

```html
<img src="your-portrait.jpg" alt="Your Name" class="portrait-image">
```

Then add this CSS to `style.css` (around line 190):

```css
.portrait-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center bottom;
}
```

**Tips for the portrait:**
- Use a high-quality image (at least 640x800px)
- Crop to show from chest up
- Dramatic lighting works well with the dark theme
- Consider using an illustrated/artistic version for uniqueness

### 3. About Section

**In `index.html` (lines 69-70):**

Replace the placeholder bio with your own 2-3 sentence introduction. Keep it conversational and highlight:
- Your expertise/specialization
- What drives you
- Your unique value proposition

### 4. Skills Section

**In `index.html` (lines 77-89):**

Update the three skill columns:
- Change skill names (e.g., "Front-End", "Python", "Design")
- Update experience levels
- Consider your top 3 areas of expertise

### 5. Contact Link

The "Contact Me" button currently scrolls to top. To make it functional:

**Option A: Link to email**
```html
<a href="mailto:your.email@example.com" class="cta-link">Contact Me</a>
```

**Option B: Link to contact form**
```html
<a href="#contact-form" class="cta-link">Contact Me</a>
```
Then add a contact form section below the skills.

## Deployment

### GitHub Pages
1. Create a new repository
2. Upload these files
3. Go to Settings > Pages
4. Select branch and save
5. Your site will be live at `https://yourusername.github.io/repo-name`

### Netlify
1. Drag and drop the `dark-portfolio` folder into Netlify
2. Your site is live instantly

### Vercel
```bash
npm install -g vercel
cd dark-portfolio
vercel
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari 12+
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Structure

```
dark-portfolio/
├── index.html      # Main HTML structure
├── style.css       # All styles and responsive design
├── script.js       # Interactive features and animations
└── README.md       # This file
```

## Customization Tips

### Change Color Scheme

Edit CSS variables in `style.css` (lines 10-17):

```css
:root {
    --bg-dark: #0c0c0c;           /* Background color */
    --accent-blue: #93A8C9;       /* Primary accent */
    --portrait-bg: #7C93B5;       /* Portrait card background */
    --text-gray: #9A9A9A;         /* Body text */
    --nav-gray: #D9D9D9;          /* Navigation links */
    --white: #FFFFFF;             /* Headings and highlights */
}
```

### Add More Sections

To add a projects or work section:

1. Add a new section in `index.html` between about and skills
2. Style it in `style.css`
3. Add to navigation links
4. Use the IntersectionObserver pattern for scroll animations

### Modify Fonts

Change Google Fonts in `index.html` (line 11) and update variables in `style.css`:

```css
--font-heading: 'Your-Heading-Font', sans-serif;
--font-body: 'Your-Body-Font', sans-serif;
```

## Performance

- ✅ No external dependencies
- ✅ Minimal HTTP requests
- ✅ Optimized animations (GPU-accelerated)
- ✅ Lazy-loading ready
- ✅ ~10KB total (before images)

## License

Free to use for personal and commercial projects. No attribution required.

## Credits

Built following modern web standards with attention to accessibility, performance, and user experience.
