# Jobin John - Data Science & Bioinformatics Portfolio

A fully responsive, interactive portfolio website showcasing data science, bioinformatics, and computational biology projects. Built with React, Tailwind CSS, and Vite.

## Features

- **Modern Design**: Dark theme with teal/cyan and orange accents matching the brand logo
- **Fully Responsive**: Mobile-first design that looks great on all devices
- **Interactive Projects**: Filterable project showcase with categories:
  - Bioinformatics & Genomics
  - Machine Learning & Data Science
  - Computational Physics / Astro
  - Tools & Utilities
  - Sports & Games Analytics
- **Smooth Animations**: Scroll-based animations and hover effects
- **Accessible**: Semantic HTML, good contrast ratios, and keyboard navigation
- **Resume Section**: Inline resume display with downloadable PDF

## Tech Stack

- **React 19.2** - UI framework
- **Tailwind CSS 4.1** - Utility-first CSS framework
- **Vite 7.2** - Fast build tool and dev server
- **React Icons** - Icon library
- **Google Fonts** - Inter and Fira Code fonts

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Customization Guide

### 1. Update GitHub Username

Replace `<USERNAME>` with your actual GitHub username in the following file:

**File**: `src/components/Projects.jsx`

Find and replace all instances of:
```javascript
https://github.com/<USERNAME>/
```

With:
```javascript
https://github.com/your-actual-username/
```

Also update in `src/components/Contact.jsx` for the GitHub link.

### 2. Update LinkedIn Profile

**File**: `src/components/Contact.jsx`

Update the LinkedIn URL:
```javascript
link: 'https://www.linkedin.com/in/jobinjohn',
```

### 3. Update Contact Information

**File**: `src/components/Contact.jsx`

Update email and phone in the `contactInfo` array.

### 4. Add/Remove Projects

**File**: `src/components/Projects.jsx`

The `projects` array contains all project data. Each project has:
- `id`: Unique identifier
- `name`: Project name
- `description`: Short description
- `category`: One of the predefined categories
- `tags`: Array of technology tags
- `github`: GitHub repository URL
- `demo`: Live demo URL (optional)
- `featured`: Boolean to mark as featured

Example:
```javascript
{
  id: 1,
  name: 'Your Project Name',
  description: 'Project description...',
  category: 'Bioinformatics & Genomics',
  tags: ['Python', 'Biopython', 'Pandas'],
  github: 'https://github.com/username/repo',
  demo: 'https://your-demo-url.com',
  featured: true,
}
```

### 5. Update Resume

To update the resume:

1. Replace the PDF file in the `public` folder:
   - Delete: `public/Jobin's Resume (3) (1).pdf`
   - Add your new resume PDF

2. Update the download link in `src/components/Resume.jsx`:
   ```javascript
   href="/your-resume-filename.pdf"
   ```

3. Update inline resume content in the same file if needed (education, experience, projects, skills arrays).

### 6. Update Assets

**Logo**: Replace `public/portfolio_logo.jpeg` with your logo
**Background**: Replace `public/portfolio_background.jpeg` with your background image

Make sure to keep the same filenames or update all references in:
- `index.html` (favicon)
- `src/App.jsx` (background)
- `src/components/Navbar.jsx` (logo)
- `src/components/Hero.jsx` (logo)
- `src/components/Contact.jsx` (logo)
- `src/components/Footer.jsx` (logo and background)

### 7. Modify Color Scheme

**File**: `tailwind.config.js`

Update the custom colors in the `extend.colors` section:
```javascript
colors: {
  'primary-cyan': '#00D9FF',      // Main accent color
  'primary-teal': '#00C9CC',      // Secondary accent
  'primary-orange': '#FF6B35',    // Tertiary accent
  'dark-bg': '#0A0E27',           // Main background
  'dark-surface': '#141830',      // Surface background
  'dark-elevated': '#1E2442',     // Elevated elements
},
```

### 8. Modify Skills

**File**: `src/components/Skills.jsx`

Update the `skillCategories` array with your skills. Each category has:
- `title`: Category name
- `icon`: React icon component
- `skills`: Array of skill objects with `name`, `icon`, and `color`

### 9. Update About Section

**File**: `src/components/About.jsx`

Modify the paragraph text to reflect your background and interests.

### 10. Project Categories

**File**: `src/components/Projects.jsx`

To add/remove categories, update the `categories` array:
```javascript
const categories = [
  'All',
  'Your New Category',
  // ... other categories
]
```

Then assign projects to these categories using the `category` field.

## Project Structure

```
Portfolio/
├── public/
│   ├── portfolio_logo.jpeg          # Logo file
│   ├── portfolio_background.jpeg    # Background image
│   └── Jobin's Resume (3) (1).pdf   # Resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.jsx               # Navigation bar
│   │   ├── Hero.jsx                 # Hero section
│   │   ├── About.jsx                # About section
│   │   ├── Resume.jsx               # Resume section
│   │   ├── Projects.jsx             # Projects showcase
│   │   ├── Skills.jsx               # Skills display
│   │   ├── Contact.jsx              # Contact form
│   │   └── Footer.jsx               # Footer
│   ├── App.jsx                      # Main app component
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Global styles & Tailwind
├── index.html                       # HTML entry point
├── tailwind.config.js               # Tailwind configuration
├── vite.config.js                   # Vite configuration
├── postcss.config.js                # PostCSS configuration
├── package.json                     # Dependencies & scripts
└── README.md                        # This file
```

## Deployment

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

### Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this template for your own portfolio!

## Contact

Jobin John
- Email: tuh20214@temple.edu
- Phone: 215-485-1630
- LinkedIn: [linkedin.com/in/jobinjohn](https://www.linkedin.com/in/jobinjohn)
- GitHub: [github.com/<USERNAME>](https://github.com/JobinJohn24)

---

Built with passion for data science, bioinformatics, and space exploration 🧬🚀
