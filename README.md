# Zainab Akram Rao — Portfolio

A light, pastel, animated student portfolio built with **React + Vite + Tailwind CSS + Framer Motion + Lucide**.
Live: https://zainabakramrao18.github.io/My-Portfolio/

- Signature animated organic blob in the hero (pure CSS, no 3D library)
- Sections: Home · About · Journey · Skills · Projects · Artifacts · Achievements · Contact
- **Artifacts**: an exhibition of working things visitors can open in an immersive viewer (iframe, fullscreen, new tab, deep links)
- All content lives in `src/data/`, so you never have to touch components to update it
- The original 2025 site is preserved at `/legacy/` and on the `backup/original-site` branch

---

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173/My-Portfolio/
npm run build     # production build in dist/
npm run preview   # serve the built site
```

## Deploy (GitHub Pages)

Deployment is handled by `.github/workflows/deploy.yml`: every push to `main` builds the site and publishes `dist/`.

**One-time setup:** Repository → **Settings → Pages → Build and deployment → Source → "GitHub Actions"**.

> The site is served from `/My-Portfolio/`, which is set as `base` in `vite.config.js`. If you ever rename the repo or use a custom domain, update `base` (use `'/'` for a custom domain or a `username.github.io` repo).

---

## Editing content

| What | File |
|---|---|
| Name, intro, rotating roles, links, about text, résumé | `src/data/profile.js` |
| Skills | `src/data/skills.js` |
| Timeline | `src/data/journey.js` |
| Projects | `src/data/projects.js` |
| Artifacts | `src/data/artifacts.js` |
| Achievements / certifications | `src/data/achievements.js` |
| Colours, fonts, blob animation | `src/index.css`, `tailwind.config.js` |

### Add a project

Add an object to the `projects` array in `src/data/projects.js`:

```js
{
  id: 'customer-churn',
  title: 'Customer Churn Prediction',
  category: 'Machine Learning',        // must be one of PROJECT_CATEGORIES
  status: 'Completed',                 // 'Completed' | 'In progress' | 'Prototype' | 'Status to be confirmed'
  description: 'One or two sentences for the card.',
  problem: 'What problem it tackles.',
  solution: 'How it tackles it.',
  tech: ['Python', 'scikit-learn'],
  githubUrl: 'https://github.com/zainabakramrao18/…',
  liveUrl: '',                          // optional
  thumbnail: 'images/projects/churn.jpg', // optional, file in public/images/projects/
  artifactId: '',                       // optional: links to an artifact ("Try it live")
  featured: true,                       // optional: shown first
  hidden: false,                        // true = keep in data, don't show
  experimental: false,                  // true = "Experimental" tag
}
```

The inventory projects that haven't been confirmed yet are already in the file with `hidden: true`. Fill one in, set `hidden: false`, and it appears.

### Add an artifact (HTML app, PDF, or external app)

1. **Create a folder** under `public/artifacts/`, e.g. `public/artifacts/mathbot/`.
2. **Put the files there.** The entry file is usually `index.html`. Keep paths inside it relative (`style.css`, `script.js`), and the app stays independently usable at `/My-Portfolio/artifacts/mathbot/`.
3. *(Optional)* add a screenshot as `public/artifacts/mathbot/thumb.jpg` (about 1000×750).
4. **Register it** in `src/data/artifacts.js`:

```js
{
  id: 'mathbot',
  title: 'MathBot',
  description: 'Algebra & linear algebra tutor.',
  category: 'AI Application',          // one of ARTIFACT_CATEGORIES
  type: 'html',                        // 'html' | 'pdf' | 'external'
  technologies: ['JavaScript'],
  thumbnail: 'artifacts/mathbot/thumb.jpg',
  localPath: 'artifacts/mathbot/index.html',
  githubUrl: '',
  status: 'Live',
  featured: false,
  date: '2026',
}
```

- **PDF:** `type: 'pdf'`, `localPath: 'artifacts/report/report.pdf'`
- **External app** (Streamlit, Hugging Face, Vercel…): `type: 'external'`, `externalUrl: 'https://…'`. Some sites block embedding, and the viewer then offers "Open in new tab". For Streamlit, add `?embed=true` to the URL.
- Artifacts can be deep-linked: `…/My-Portfolio/#artifact/mathbot`

**Security:** local HTML artifacts run in a sandboxed iframe *without* `allow-same-origin`, so they can't touch the portfolio page. If an artifact needs `localStorage` or similar, add a per-artifact `sandbox: '…'` override, and only do that for code you wrote.

### Add your résumé

Place `resume.pdf` in `public/` and set `resumeUrl: 'resume.pdf'` in `src/data/profile.js`. A download button appears in Contact.

### Contact form

The form has no backend. It opens the visitor's email app with the message pre-filled (`mailto:`). To receive messages directly, create a free form at [Formspree](https://formspree.io), then in `src/components/Contact.jsx` replace the `submit` function with a `fetch('https://formspree.io/f/<id>', { method: 'POST', body: new FormData(e.target), headers: { Accept: 'application/json' } })` call (give each input a `name`).

---

## Project structure

```
public/
  artifacts/<id>/index.html   standalone artifacts (+ thumb.jpg)
  legacy/index.html           original 2025 site, untouched
  favicon.svg, og-image.jpg
src/
  components/                 Navbar, Hero, Blob, About, Journey, Skills,
                              Projects, ProjectCard, ProjectModal,
                              Artifacts, ArtifactCard, ArtifactViewer,
                              Achievements, Contact, Footer, Modal, Reveal …
  data/                       profile, skills, journey, projects, artifacts, achievements
  lib/utils.js                asset paths, generated covers, status colours
  index.css                   design tokens + the blob animation
```

See `PORTFOLIO_AUDIT.md` for what was carried over from the original site and what still needs your confirmation.
