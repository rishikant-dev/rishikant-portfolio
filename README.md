# Rishikant Chaturvedi — Developer Portfolio

Personal developer portfolio built with **React**, **Vite**, and **Tailwind CSS**, showcasing full-stack web applications, AI-powered tools, internship builds, technical skills, and education.

## Features

- **Centralized Project Registry (`src/data/portfolioData.js`)**: All resume projects (`LearnAI`, `AI Fitness Coach`, `Online Cab Booking Platform`, `College Lost & Found Portal`) configured with dedicated live-integration slots.
- **Interactive Filtering & Accessible Project Modal**: Filter projects by category (`All`, `AI & Full-Stack`, `Full-Stack`, `Java & Backend`) and inspect architecture highlights & integration slots.
- **Complete Resume Sections**: Hero with developer config card, Experience & Training timeline (`Thiranex`, `LearnSquare`), Categorized Skills, Education & Certifications, and Contact section with one-click email copy.

## Tech Stack

- **Frontend:** React 18, Tailwind CSS v4, Lucide Icons
- **Build Tool:** Vite 6
- **CI:** GitHub Actions (`npm ci && npm run build`)

## Local Setup

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Connecting Live Projects Later

Edit `src/data/portfolioData.js` and add `liveUrl` or `repoUrl` to any project object under `projects` to enable direct live-app launching from the portfolio.
