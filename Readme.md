# GigFlow – Freelance Marketplace (Demo Project)

GigFlow is a full-stack marketplace where clients can post gigs and freelancers can bid on them.

This project was built as a demonstration of backend architecture, authentication, and business logic handling.

---

## Tech Stack

**Backend**
- Node.js
- Express
- MongoDB + Mongoose
- JWT (HTTP-only cookies)

**Frontend**
- React (Vite)
- TypeScript
- React Router
- Context API
- Tailwind CSS

---

## Features

- User authentication using JWT stored in HTTP-only cookies
- Gig creation and listing
- Bidding system with:
  - One bid per user per gig
  - Gig owner can accept a bid
  - Other bids are auto-rejected
- Authorization checks (ownership-based access)

---

## Authentication Design

- JWT is stored in an HTTP-only cookie
- On app load, `/api/me` is called to hydrate user state
- React Context is used as the single source of truth
- A loading state is used to avoid auth flicker

> Note: As this is a client-side rendered app, user state is rehydrated asynchronously after refresh.

---

## Running Locally

### Backend
```bash
cd gigflow-backend
npm install
cp .env.example .env
npm run dev
