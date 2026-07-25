# Prime Services

A full-stack marketing and lead-generation website for a multi-service business offering solar solutions, insurance plans, mutual funds, and demat accounts. Built with a React frontend and an Express backend that emails contact-form leads in real time.

**Live site:** https://prime-services-lyart.vercel.app

## Features

- Responsive, animated single-page site with sections for Hero, Services, Why Choose Us, Process, Stats, Testimonials, About, and Contact
- Smooth-scroll navigation with a sticky, scroll-aware navbar
- Lead-generation contact form that instantly emails submissions (name, phone, service, email) to the business owner via the Resend API
- Scroll- and load-triggered animations using Framer Motion

## Tech stack

**Frontend**
- React 19
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React (icons)

**Backend**
- Node.js
- Express 5
- Resend API (transactional email)
- CORS-restricted to the deployed frontend origin

**Deployment**
- Frontend: Vercel
- Backend: Render

## Project structure

```
prime-services/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Process.jsx
│   │   ├── Stats.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Showcase.jsx
│   │   ├── About.jsx
│   │   ├── Contacts.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   └── main.jsx
├── backend/
│   └── server.js       # Express server + /contact route (Resend email)
└── public/
```

## Getting started

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```
PORT=5001
RESEND_API_KEY=your_resend_api_key
```

Then start the server:

```bash
node server.js
```

## How the contact flow works

1. A visitor submits the contact form with their name, phone, service of interest, and (optional) email.
2. The frontend sends this data to the Express backend's `/contact` endpoint.
3. The backend uses the Resend API to send a formatted email notification to the business owner, so no lead sits unnoticed in a database.

## Deployment notes

- The backend restricts CORS to the deployed Vercel frontend origin only.
- Environment variables (API keys, port) are kept out of source control via `.env` and `.gitignore`.
