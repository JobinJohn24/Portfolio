# Customizing the Portfolio — Cheat Sheet

Everything you edit lives in **`dark-portfolio/`**. Only that folder is deployed.
This file sits at the repo root on purpose, so it never gets served publicly.

**Always work in `~/Portfolio/dark-portfolio/`.**
If your editor ever shows `Portfolio › Portfolio`, you're in a stale path that
was deleted — close the tab and reopen from `~/Portfolio/dark-portfolio/`.
Edits saved there go nowhere and will not reach the live site.

---

## 1. What still needs filling in

Checklist of everything that is currently placeholder or template text:

- [ ] Work section intro line is the literal template sentence — `index.html:125`
- [ ] Project 1: image, link, title, tags — `index.html:131-143`
- [ ] Project 2: image, link, title, tags — `index.html:146-155`
- [ ] Contact form doesn't send (no Formspree ID) — `index.html:182`
- [ ] Confirm the three skill stats are accurate — `index.html:95-106`
- [ ] `portrait.jpg` is a 1.1 MB PNG with a `.jpg` name — works, but ~10x too heavy

Everything else (name, hero title, about paragraph, photo, LinkedIn, GitHub,
email) is already filled in with real content.

---

## 2. Fill-in map — every editable line

| What you want to change | File | Line |
| --- | --- | --- |
| Browser tab title | `index.html` | 8 |
| SEO description (Google result snippet) | `index.html` | 11 |
| Name in header wordmark | `index.html` | 29 |
| Nav link labels | `index.html` | 33-35 |
| Header GitHub URL | `index.html` | 38 |
| Greeting line ("Hello, I'm…") | `index.html` | 60 |
| Big hero title | `index.html` | 63 |
| Hero button text | `index.html` | 65 |
| Your photo | `index.html` | 70 |
| About paragraph | `index.html` | 90 |
| Skill 1 name + experience | `index.html` | 96-97 |
| Skill 2 name + experience | `index.html` | 100-101 |
| Skill 3 name + experience | `index.html` | 104-105 |
| Work intro line | `index.html` | 125 |
| Project 1 card | `index.html` | 131-143 |
| Project 2 card | `index.html` | 146-155 |
| Contact intro copy | `index.html` | 174 |
| Contact form target | `index.html` | 182 |
| Footer wordmark | `index.html` | 209-210 |
| Footer LinkedIn / email / GitHub | `index.html` | 214, 219, 225 |
| Colors and fonts | `style.css` | 15-24 |

Every editable spot is also marked with an `EDIT:` comment — search the file
for `EDIT` to find them all.

---

## 3. Projects section — complete guide

### 3a. Anatomy of one card

```html
<article class="project-card reveal">
    <a href="LINK-TO-REPO" target="_blank" rel="noopener noreferrer" class="project-thumb">
        <img src="project-1.jpg" alt="Screenshot of the project">
    </a>
    <h3 class="project-title">Project Name</h3>
    <p class="project-tags">PYTHON &nbsp; PANDAS &nbsp; SCIKIT-LEARN</p>
</article>
```

Four things to set per card: **link**, **image**, **title**, **tags**.

### 3b. Adding your screenshots

1. Save images into `dark-portfolio/` as `project-1.jpg`, `project-2.jpg`.
2. In each card, delete the `<div class="thumb-placeholder">…</div>` block and
   put an `<img>` in its place, keeping the `<a>` wrapper intact.

You do **not** need to touch `style.css` — `.project-thumb img` already sets
`width: 100%`, `height: 100%`, and `object-fit: cover`.

### 3c. Fixing the links

Both cards currently point at `https://github.com/JobinJohn24` — your profile,
not a project. Change each to the specific repo or live demo:

```
https://github.com/JobinJohn24/your-repo-name
```

### 3d. Tags

Separate tags with `&nbsp;` (a non-breaking space) so they don't collapse:

```html
<p class="project-tags">PYTHON &nbsp; PYTORCH &nbsp; DOCKER</p>
```

Uppercase matches the existing design. Three to four tags reads best.

### 3e. Adding a third project

Copy an entire `<article class="project-card">…</article>` block and paste it
before the closing `</div>` of `.projects-grid` (line 157).

**Gotcha:** the grid is two columns (`style.css:304`,
`grid-template-columns: repeat(2, 1fr)`). A third card drops to a new row by
itself. For three across, change the `2` to `3`. Four projects work fine in the
default 2-column layout.

### 3f. Removing a project

Delete the whole `<article>…</article>` block. A single remaining card will
occupy the left half of the grid.

---

## 4. Image specs

| Image | Ratio | Export at | Notes |
| --- | --- | --- | --- |
| `portrait.jpg` | 4:5 portrait | 800 × 1000 | Card is 340×430; `object-fit: cover` center-crops |
| `project-N.jpg` | 16:10 | 1200 × 750 | Keep the important part centered — edges get cropped |

Save as real JPEG at ~80% quality. Aim for under 200 KB each; a portfolio that
takes seconds to load costs you more than a slightly softer image.

If the portrait crop cuts your head off, change `object-position` at
`style.css:211` from `center bottom` to `center top` or `center center`.

---

## 5. Making the contact form actually send

Right now the form posts to a placeholder and shows an on-page reminder instead
of sending. To connect it:

1. Sign up free at <https://formspree.io>.
2. Create a form; copy the ID from the endpoint it gives you
   (`https://formspree.io/f/abcdwxyz` → the ID is `abcdwxyz`).
3. In `index.html:182`, replace `YOUR_FORM_ID` with that ID.
4. Submit the form once on the live site and confirm the email arrives.

Formspree's free tier covers 50 submissions/month.

---

## 6. Colors and fonts

All defined once at the top of `style.css` (lines 15-24). Change a value there
and it updates everywhere:

```css
--bg-dark: #0c0c0c;        /* page background */
--accent-blue: #93A8C9;    /* section headings, hero title */
--portrait-bg: #7C93B5;    /* photo card background */
--text-gray: #9A9A9A;      /* body paragraphs */
--white: #FFFFFF;          /* name, skill headings */

--font-heading: 'Poppins', sans-serif;
--font-body: 'Inter', ...;
```

Swapping a font takes two edits: the Google Fonts `<link>` at `index.html:15`,
and the variable in `style.css`. Request every weight you use (`wght@400;600;700`)
or the browser fakes them.

---

## 7. Preview and publish

Preview locally — no server needed:

```bash
open ~/Portfolio/dark-portfolio/index.html
```

Publish:

```bash
cd ~/Portfolio
git add dark-portfolio/
git commit -m "Describe what you changed"
git push origin main
```

Vercel rebuilds automatically on push to `main`.

**Images must be committed** to appear live. After `git add`, run `git status`
and confirm your `.jpg` files are staged. A missing image shows as a broken-image
icon, not a placeholder.

If `git commit` says *"nothing to commit, working tree clean"*, that means
everything is already committed — it is not an error.

---

## 8. Gotchas

- **HTML comments open with `<!--`, not `<--`.** The `!` is required. Without it
  the comment never opens, the markup renders as visible text, and tags inside
  it stay live.
- **Delete tags in matched pairs.** Removing a `<div>` means removing its
  `</div>` too. Unbalanced tags break layout in ways that are hard to spot.
- **Shared classes.** `.section-label` and `.section-copy` style the About,
  Work, and Contact sections alike. To restyle only one, scope it:
  `.about .section-label { … }`.
- **`white-space: nowrap` on section headings** (`style.css:251`) means a longer
  heading or bigger font squeezes the divider line. Check "Contact Me" on mobile.
- **The skills grid is three columns** (`style.css:277`). A fourth skill wraps
  to its own row.
