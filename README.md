# Lidetu Gebeye — Software Engineer Portfolio

![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-Personal-success)

A modern, responsive software engineering portfolio for **Lidetu Gebeye**, a full-stack developer and Software Engineering graduate from Debre Markos University.

The portfolio presents technical capabilities, education, professional experience, selected engineering projects, resume information, and direct contact options in a polished single-page experience.

---

## Overview

- Responsive desktop and mobile interface
- Animated sections and project cards
- Technical skills organized by category
- Project descriptions with technology stacks and repository links
- Downloadable and printable resume
- Validated contact form with FormSubmit email delivery
- Accessible navigation and semantic section structure

## Selected Projects

| Project | Description | Core Technologies | Source |
|---|---|---|---|
| Ambagiorgis Town Smart Water Billing & Management System | Centralized municipal customer, meter, billing, payment, and administration workflows | Python, Django, PostgreSQL, Docker | [GitHub](https://github.com/lidetugebeye1212-dotcom/AMBAGIORGIS-TOWN-SMART-WATER-BILLING-AND-MANAGEMENT-SYSTEM) |
| DMU One Card System | Centralized meal-distribution and student meal-access platform for Debre Markos University | PHP, Python, Kotlin | [GitHub](https://github.com/lidetugebeye1212-dotcom/DMU-onecard-system) |
| Fasil Castle Ticket Booking | Visitor booking and staff ticket check-in platform for Fasil Ghebbi | React, Django REST Framework, PostgreSQL | [GitHub](https://github.com/lidetugebeye1212-dotcom/fasil-castle) |
| Hotel Management System | Room booking, guest, billing, payment, and revenue management platform | Java, JSP, Servlets, PostgreSQL | [GitHub](https://github.com/lidetugebeye1212-dotcom/HotelManagementSystem) |
| Advanced E-Book System | Digital catalog and electronic reading-content platform | Web development, database technologies | [GitHub](https://github.com/lidetugebeye1212-dotcom/Advanced-E-book-System) |
| Payroll Management Project | Employee and payroll-administration web application | PHP, JavaScript, CSS | [GitHub](https://github.com/lidetugebeye1212-dotcom/payrollproject) |

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React 19, JavaScript, HTML5, CSS3, Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| Backend Experience | Python, Django, Django REST Framework, FastAPI, Node.js, PHP, Java |
| Databases | PostgreSQL, MySQL, Redis |
| Data and AI | NumPy, Pandas, Scikit-learn, NLP |
| Tooling | Git, GitHub, Docker, Postman, VS Code |
| Build Tool | Vite |
| Contact Delivery | FormSubmit |

## Getting Started

### Requirements

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

The default Vite URL is `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The optimized static output is written to `dist/`.

### Preview the Production Build

```bash
npm run preview
```

## Contact Form Configuration

The contact form uses [FormSubmit](https://formsubmit.co/) to deliver messages to the email address configured in `src/data/personalInfo.js`.

No EmailJS account, API keys, or `.env` variables are required. On the first form submission, FormSubmit may send an activation email to the recipient address. Confirm that email to activate message delivery.

When deploying to Vercel, Netlify, GitHub Pages, or another static host, no contact-form environment variables need to be added.

## Resume

Place the PDF resume in the public directory with the following filename:

```text
public/Lidetu Gebeye Resume.pdf
```

The portfolio's resume modal supports browser printing and saving as PDF.

## Content Structure

Portfolio content is separated into data modules so it can be updated without modifying section components.

```text
src/
├── assets/
├── components/
├── data/
│   ├── personalInfo.js
│   ├── projects.js
│   ├── skills.js
│   ├── experience.js
│   └── services.js
├── hooks/
├── sections/
├── App.jsx
├── index.css
└── main.jsx
```

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |

## Deployment

This project builds into standard static assets and can be deployed to:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- AWS Amplify
- Any static web hosting provider

Build command:

```bash
npm run build
```

Publish directory:

```text
dist
```

## Professional Links

- [GitHub](https://github.com/lidetugebeye1212-dotcom)
- [LinkedIn](https://www.linkedin.com/in/lidetu-gebeye-dev)
- [Email](mailto:lidetugebeye1212@gmail.com)

## Author

**Lidetu Gebeye**  
Software Engineer — Debre Markos University

## License

This repository contains a personal portfolio implementation. Reuse or redistribution of its branding, identity, or personal content should be discussed with the author.
