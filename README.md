# Manoj S — Personal Portfolio

A Neo-Brutalist, responsive developer portfolio for **Manoj S** (Software Development Engineer | AI/ML Engineer), built with React, TypeScript, Tailwind CSS, Vite, Lucide React, and GSAP (with ScrollTrigger).

## Tech Stack

- **React 18** + **TypeScript**
- **Tailwind CSS**
- **GSAP** + **ScrollTrigger**
- **Lucide React**
- **Vite**

## Project Structure

```text
src/
├── assets/            # Brand SVG favicon
├── components/        # Modular UI sections (Navbar, Hero, Skills, Projects, Experience, Certifications, About, Contact, Footer, ProjectCard)
├── data/              # Typed resume-driven data (profile, skills, projects, experience, certifications)
├── hooks/             # GSAP ScrollTrigger lifecycle hook (useGSAPAnimations.ts)
├── styles/            # Global Tailwind + Neo-Brutalist styling (index.css)
├── types/             # TypeScript interfaces
├── App.tsx
└── main.tsx
```

## Setup & Run Locally

```bash
npm install
npm run dev
```

The local development site will be available at <http://localhost:4178/>.

## Production Build

```bash
npm run build
npm run preview
```

## Resume Asset

The resume PDF is served from `public/Manoj_S_Resume_AI_Engineer_Final.pdf` and wired directly to the **DOWNLOAD RESUME** button in the Hero section.
