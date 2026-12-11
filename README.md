# Yas Clinic — Website (Homepage)

A static, dependency-free homepage for Yas Clinic: plain HTML, CSS and a small JavaScript file.
No build step is needed, so it deploys to Vercel as-is.

## Project structure

```
yas-clinic-website/
├── index.html            # the homepage
├── assets/
│   ├── css/styles.css    # all styles and animations
│   ├── js/main.js        # programs tabs + auto-advance
│   ├── js/site.js        # booking form, video popup, milestones timeline
│   └── images/           # photos, logos, accreditation marks
├── vercel.json           # clean URLs + long-term caching for /assets
└── README.md
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Publish to GitHub

```bash
cd yas-clinic-website
git init
git add .
git commit -m "Yas Clinic homepage"
git branch -M main
git remote add origin https://github.com/<your-org>/yas-clinic-website.git
git push -u origin main
```

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. Framework preset: **Other**. Leave **Build Command** empty and **Output Directory** as the project root (`.`).
3. Click **Deploy**. Every push to `main` redeploys automatically; pull requests get preview URLs.

Or from the command line: `npx vercel` (preview) and `npx vercel --prod` (production).

## Editing

- **Text**: edit `index.html` directly.
- **Therapy panel copy** (headline, text and label that change when a tab is selected): edit the
  `window.YAS_THERAPIES` list near the bottom of `index.html`. The first therapy is also written in
  the HTML of the panel, so update both for item 01.
- **Colours / animation**: `assets/css/styles.css`.
- **Images**: replace files in `assets/images/` keeping the same names, or update the paths.

## Still to do before launch

- Replace logos and accreditation marks with the official artwork files.
- Replace stand-in photos (Delma Mall clinic, therapy panels) with real photography.
- Point the placeholder links (`#top`, `#book`, `#advanced`) at real pages: Find a Doctor,
  Health Library, International Patients, booking, directions and "Know More" pages.
- Confirm group-wide contact details (phone, email) and figures in the About section.
- Brand fonts (Myriad, Frutiger) are licensed and not included; the site falls back to Tahoma.
  Add them via your web-font licence (`@font-face` in `styles.css`) if available.

## Browser support

Scroll-driven effects (reveal, parallax, growing image) use CSS scroll timelines
(Chrome, Edge, Safari 26+). Other browsers show the content without those effects.
All motion stops when the visitor has "reduce motion" enabled.
