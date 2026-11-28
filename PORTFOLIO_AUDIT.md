# Portfolio Audit — before the redesign

Audit date: 28 November 2026
Repository: `zainabakramrao18/My-Portfolio`
Live URL (GitHub Pages): https://zainabakramrao18.github.io/My-Portfolio/

---

## 1. Existing website structure

| File | Size | Purpose |
|---|---|---|
| `index.html` | 6.3 KB | Whole website: inline `<style>` block plus five sections |
| `README.md` | 14 B | Only contains the heading `# My-Portfolio` |
| `LICENSE` | 1 KB | MIT License, © 2025 Zainab Akram Rao |

- **No** separate CSS files, JavaScript files, images, icons, favicon, fonts, CV/resume files or other assets.
- **No** build tooling (`package.json`), `.github/workflows`, `CNAME` or `.nojekyll`.
- Git history: 3 commits on `main` (`Initial commit`, `initialcommit`, `Enhance skills section and add AI exploration details`).
- **Deployment:** GitHub Pages, *Deploy from a branch* (`main`, root). Pages serves the root `index.html` as-is because there's no workflow or build step.
- **Design:** a dark theme (`#121212` background, `#00adb5` teal accent), Segoe UI font, centered hero, plain lists. No JavaScript and no animation. There's no mobile menu (the nav links wrap on small screens).

## 2. Existing content (preserved word for word in the new site)

**Name:** Zainab Akram Rao

**Hero:** "Welcome to My Portfolio — I am Zainab Akram Rao, a passionate Mathematics student with a love for problem-solving and data."

**About (4 paragraphs):**
1. Mathematics student with a passion for solving real-world problems through logical thinking and data-driven insights. Strong foundation in calculus, statistics and algebra, and enjoys turning abstract ideas into practical solutions.
2. Interested in programming, analytics and continuous learning. Exploring Python, Excel and GitHub to bridge mathematics and modern technology.
3. Loves elegant solutions through clean code, data visualization and mathematical modeling. Enjoys reading, sketching and exploring creative business ideas.
4. Exploring Agentic AI systems: building intelligent agents that can reason, retrieve information and perform multi-step tasks on their own.

**Skills (4 categories):**
- Programming & AI: Python, HTML & CSS, Basic JavaScript, Agentic AI Systems, AI Agents & Automation
- Problem Solving: Mathematical Modeling, Logical Thinking, Data Interpretation
- Soft Skills: Teamwork, Communication, Adaptability, Creative Thinking
- Tools & Technologies: Excel, Git & GitHub, Web Development, Visual Studio Code

**Sections not present:** Education/Journey, Experience, Internships, Achievements, Certifications, Resume.

## 3. Projects found (6). I checked every repo on 28 Nov 2026

| Project | Repo | What the repo shows |
|---|---|---|
| House Device System | `house-device-system` | Python OOP CLI smart-home simulator (lights, fans, cameras). The repo README notes a fork by sania1125, with Zainab as original author |
| To-Do List | `to-do-list` | Python + Tkinter desktop app, JSON persistence, OOP |
| Health and Fitness Tracker | `Health-and-Fitness-Tracker` | Single Python script. The README describes activity, workout, nutrition and goal tracking |
| Bank Management System | `Bank-Management-system` | `index.html`: a working in-browser JS demo (accounts, deposit, withdraw, loans). The README describes a Python/SQL backend and calls the repo a fork with enhancements |
| Movie Booking System | `Movie_Booking_system` | Python OOP console booking system (users, movies, seats, double-booking prevention) |
| Daily Brew Website | `daily-brew` | Static multi-page café site (HTML/CSS: home, menu, about, contact, book-a-table) |

## 4. Links found

| Link | Value | Status |
|---|---|---|
| Email | `mailto:zainabakramrao18@gmail.com` | Kept |
| LinkedIn | `https://www.linkedin.com/in/zainab-akram-a64136304` | ⚠️ **Needs checking.** Zainab has also given `linkedin.com/in/zainab-akram-rao-a64136304`. The new site uses the `-rao-` version. Change it in `src/data/profile.js` if that's wrong |
| GitHub | `https://github.com/zainabakramrao18` | Kept |
| 6 project repos | listed above | All 6 resolve (checked with `git ls-remote`) |

## 5. Assets found

None. The original site has no images, icons, logos, favicon or resume. Everything visual in the new site (the blob, favicon, artifact thumbnails) is drawn in code, so no stock images were added.

## 6. Information preserved

- All text above. The original about paragraphs and skill lists are used in the new About and Skills sections.
- All 6 projects and their GitHub links.
- All contact links.
- The original page itself: it's copied unchanged to `public/legacy/index.html` (served at `/My-Portfolio/legacy/`) and listed as an artifact ("Portfolio v1").
- The original `main` branch is untouched. The branch `backup/original-site` points to the same commit (`124ac46`).

## 7. Added content and where it comes from

Content beyond the old site came from Zainab herself (this request's project inventory and earlier conversations):
- BS Mathematics, Bahauddin Zakariya University (BZU), Multan, session 2023–2027
- Industrial internship report: Fazal Cloth Weaving Mill (five-person team)
- Speaker at AI Baithak (Zakariyan Google Developer Club, CASPAM Chapter) on app development, API integration and security with Google AI Studio
- Tools learned: Google AI Studio, Google Colab, RAG apps, n8n and Zapier automation
- Projects: Smart Stock AI, RAG chatbot, Insight Agent, stock volatility web app, sessional exam website, ZGDC CASPAM website, plus the rest of the inventory

## 8. Information that may need updating ⚠️

1. **LinkedIn URL.** Confirm which one is current (see §4).
2. **Resume/CV.** There isn't one yet. Drop a PDF at `public/resume.pdf` and set `resumeUrl` in `src/data/profile.js`.
3. **Project statuses.** Every inventory project the repos don't confirm is marked `Status to be confirmed`. Projects with no evidence at all are set to `hidden: true` in `src/data/projects.js`, so they're kept but not shown.
4. **GitHub/live links for AI and ML projects.** None are public yet. Add them in `src/data/projects.js`.
5. **Dates in the journey timeline.** Only the 2023–2027 degree session is confirmed. Other milestones show no dates.
6. **Certifications and competitions.** None were provided. The Achievements section has an editable placeholder.
7. **Two starter artifacts** (GBM Stock Simulator, Black–Scholes Calculator) were built as working demos of topics from the inventory. Their status reads `Draft · review`. Replace them with your own versions, or set `hidden: true`.
8. **Contact form.** There's no backend. It opens your email app with the message filled in (`mailto:`). See the README to connect Formspree or a similar service.
