# Puttu Muni Narayana — AI & Data Science Portfolio

A modern, responsive developer portfolio built with **React**, **Vite**, and **Tailwind CSS** featuring a dark obsidian, navy blue, and purple gradient theme.

## Folder Structure

```text
c:\porfolio\
├── index.html                          # SEO meta tags, favicon & Google Fonts
├── package.json                        # Project scripts & dependencies
├── vite.config.js                      # Vite config (relative base for GH Pages & Vercel)
├── public/
│   ├── Puttu_Muni_Narayana_Resume.pdf  # Downloadable PDF resume (replace with yours anytime)
│   └── images/
│       ├── profile.jpg                 # Your real hero profile photo
│       ├── avatar.jpg                  # Backup generated illustration
│       ├── project-drowsiness.jpg      # Driver Drowsiness Detection visual
│       ├── project-ctr.jpg             # Click-Through Rate Prediction visual
│       └── project-portfolio.jpg       # Personal Portfolio mockup visual
└── src/
    ├── main.jsx                        # Application entry point
    ├── index.css                       # Theme tokens, glassmorphism, animations & print styles
    ├── App.jsx                         # Root page layout & modal state
    ├── data/
    │   └── portfolio.js                # Single file to customize all portfolio content & links
    ├── hooks/
    │   └── useScrollReveal.js          # Scroll-reveal observer & active navbar scrollspy
    └── components/
        ├── AmbientBackground.jsx       # Subtle navy/purple radial glows & dot-grid backdrop
        ├── NeuralCanvas.jsx            # Interactive Hero constellation animation
        ├── SectionHeading.jsx          # Reusable numbered section header
        ├── Navbar.jsx                  # Sticky glass navigation bar & mobile drawer
        ├── Hero.jsx                    # Hero section with animated role switcher & CTAs
        ├── About.jsx                   # About narrative & structured info cards
        ├── Skills.jsx                  # Technical skills grouped by domain
        ├── Experience.jsx              # Internship timeline (INNOVATE by HEXAIND)
        ├── Projects.jsx                # Project showcase cards
        ├── ProjectModal.jsx            # Interactive project details dialog
        ├── Education.jsx               # Academic timeline with metric indicators
        ├── SoftSkills.jsx              # Soft skills icon cards
        ├── ResumeSection.jsx           # Resume download & preview banner
        ├── ResumeModal.jsx             # In-browser printable resume preview
        ├── Contact.jsx                 # Contact details, quick links & mailto form
        └── Footer.jsx                  # Minimal footer with navigation & Back to Top
```

## Replacing Your Resume or Images

1. **Resume PDF/DOCX**: Replace `public/Puttu_Muni_Narayana_Resume.pdf` with your uploaded resume file. If you use a `.docx` file or a different filename, update `resumeUrl` and `resumeFileName` in `src/data/portfolio.js`.
2. **Profile Photo / Project Screenshots**: Replace any file inside `public/images/` keeping the same filename, or update paths inside `src/data/portfolio.js`.
3. **Individual GitHub Repo Links**: Once you push each project to its own repository, paste the URL into `repoUrl` inside `PROJECTS` in `src/data/portfolio.js`. Each card button automatically upgrades from **GitHub** (profile link) to **View Code** (direct repo link).

## Running in Visual Studio Code

1. Open **Visual Studio Code**.
2. Go to **File → Open Folder...** and select `c:\porfolio`.
3. Open the integrated terminal (**Terminal → New Terminal**).
4. Install dependencies (already installed if run once):
   ```powershell
   npm.cmd install
   ```
5. Start the development server:
   ```powershell
   npm.cmd run dev
   ```
6. Open the local URL printed in the terminal (typically `http://localhost:5173`).
7. Create a production build anytime with:
   ```powershell
   npm.cmd run build
   ```
   > **PowerShell tip**: If `npm` gives an execution-policy error in Windows PowerShell, use `npm.cmd` instead (or switch the VS Code terminal profile to Command Prompt).

## Deploying for Free

### Option A: Vercel (Recommended — fastest)

1. Push this folder to a GitHub repository (e.g., `muni-83/portfolio`).
2. Visit [vercel.com](https://vercel.com), sign in with GitHub, and click **Add New → Project**.
3. Import your repository. Vercel auto-detects **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**. Your live HTTPS URL is generated automatically and redeploys on every `git push`.

### Option B: GitHub Pages

1. Push your project to a public GitHub repository (e.g., `muni-83/portfolio`).
2. Build locally with `npm.cmd run build` — this outputs `dist/` with relative asset paths (`base: './'` is already configured in `vite.config.js`).
3. Install `gh-pages` (`npm.cmd install -D gh-pages`), add a script `"deploy": "gh-pages -d dist"` to `package.json`, and run `npm.cmd run deploy` — **OR** deploy via a GitHub Actions workflow using `actions/deploy-pages` publishing the `dist` directory.
4. In GitHub **Settings → Pages**, verify **Source** points to `gh-pages` (or **GitHub Actions**).
