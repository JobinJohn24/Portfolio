# Portfolio

Single-page dark portfolio in plain HTML, CSS, and JavaScript. No build step — open `index.html` in a browser to see it.

Everything you'd want to change is marked with an `EDIT:` comment in the source. Search the files for `EDIT` and you'll find each spot.

## Where things live

| What you want to change          | File           | Look for                            |
| -------------------------------- | -------------- | ----------------------------------- |
| Your name, nav links, GitHub URL | `index.html` | the`HEADER` block                 |
| Greeting and big hero title      | `index.html` | the`HERO` block                   |
| Your photo                       | `index.html` | `EDIT: YOUR PHOTO`                |
| About paragraph, skill columns   | `index.html` | the`ABOUT + SKILLS` block         |
| Projects                         | `index.html` | the`WORK` block                   |
| Contact heading and form target  | `index.html` | the`CONTACT` block                |
| Footer social links              | `index.html` | the`FOOTER` block                 |
| Colors and fonts                 | `style.css`  | `EDIT: COLORS & FONTS` at the top |

## Adding your photo

1. Put your photo in this folder named `portrait.jpg` (at least 640×800px, chest-up works best).
2. In `index.html`, find the `EDIT: YOUR PHOTO` comment.
3. Delete the `<div class="portrait-placeholder">…</div>` block and uncomment the `<img>` line directly above it.

If the crop looks wrong, change `object-position: center bottom` on `.portrait-image` in `style.css` to `center top` or `center center`.

## Adding a project

In the `WORK` section of `index.html`, copy a whole `<article class="project-card">` block and paste it after the last one. In your copy, change the link URL, the project title, and the tech tags. For a screenshot, save an image in this folder and replace the `<div class="thumb-placeholder">` with `<img src="your-screenshot.jpg" alt="Project name">`.

The grid is two columns on desktop and one on mobile; extra cards wrap automatically.

## Making the contact form send email

The form posts to [Formspree](https://formspree.io), which is free for low volume and needs no backend.

1. Sign up at formspree.io and create a form.
2. Copy the form ID from the endpoint they give you (the part after `/f/`).
3. In `index.html`, replace `YOUR_FORM_ID` in the form's `action` attribute.

Until you do that, submitting shows a reminder message rather than silently failing.

## Changing colors

All colors are CSS variables at the top of `style.css`. Change one hex value and it updates everywhere it's used:

```css
--bg-dark: #0c0c0c;        /* page background */
--accent-blue: #93A8C9;    /* section headings, hero title */
--portrait-bg: #7C93B5;    /* photo card background */
--text-gray: #9A9A9A;      /* body paragraphs */
--white: #FFFFFF;          /* name, skill headings */
```

## Previewing your changes

Open `index.html` in a browser and refresh after each save. If a change doesn't appear, hard-refresh with `Cmd+Shift+R`.

For a local server (needed if you later add anything that fetches files):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publishing

See [DEPLOY.md](DEPLOY.md). Short version: push to `main` and Vercel deploys this folder automatically. There's no build step — `vercel.json` at the repository root serves `dark-portfolio/` as the site root.
