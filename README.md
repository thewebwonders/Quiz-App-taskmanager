# Expert Tommy Quiz App

A premium, single-page browser quiz application built with **Vite**, **HTML/CSS/JS**, and **Supabase** — featuring authentication, a personal task manager, and a branded YouTube CTA.

---

## Features

- **5-question randomised quiz** drawn from a 12-question bank
- **Instant answer feedback** — correct answers highlighted green, wrong in red
- **Score result screen** — colour-coded tiers (Excellent / Good Job / Try Again) with score ring and badge
- **Email / password authentication** — sign up, sign in, session persistence across page refreshes, sign out
- **Personal task manager** — create, view, and delete tasks stored in Supabase (per user, Row Level Security enforced)
- **Expert Tommy YouTube CTA** — branded banner with Subscribe button linking to the creator's channel

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | Vanilla HTML, CSS, JavaScript       |
| Bundler     | Vite                                |
| Backend/DB  | Supabase (Auth + PostgreSQL)        |
| Fonts       | Google Fonts — Inter                |
| Hosting     | Replit (dev) / Replit Deployments   |

---

## Project Structure

```
artifacts/
└── quiz-app/
    ├── index.html          # Single-page app — all CSS and JS inline
    ├── public/
    │   ├── favicon.svg
    │   └── yt-logo.jpg     # Expert Tommy channel logo
    ├── vite.config.ts
    ├── package.json
    └── .env                # VITE_* vars (Supabase credentials — not committed)
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [pnpm](https://pnpm.io/) v8+
- A [Supabase](https://supabase.com/) project

### 1. Clone the repository

```bash
git clone https://github.com/thewebwonders/Quiz-App-taskmanager.git
cd Quiz-App-taskmanager
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure Supabase

Create `artifacts/quiz-app/.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Set up the database

Run this SQL in your Supabase SQL editor:

```sql
-- Tasks table
CREATE TABLE tasks (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title       text NOT NULL,
  created_at  timestamptz DEFAULT now() NOT NULL
);

-- Enable Row Level Security
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Policies — users can only access their own tasks
CREATE POLICY "select_own_tasks" ON tasks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "insert_own_tasks" ON tasks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_tasks" ON tasks FOR DELETE USING (auth.uid() = user_id);
```

### 5. Run the development server

```bash
pnpm --filter @workspace/quiz-app run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Screens & User Flow

```
Auth Screen (sign in / sign up)
    │
    └── Start Screen
            ├── Start Quiz ──→ Question Screen ──→ Result Screen ──→ Start Screen
            └── My Tasks   ──→ Tasks Screen ──→ (back) Start Screen
```

---

## Deployment

This project is deployed via **Replit Deployments**. Each push to the `replit-agent` branch is reflected in the live preview environment.

---

## YouTube Channel

[![Expert Tommy](https://img.shields.io/badge/YouTube-Expert%20Tommy-red?logo=youtube)](https://youtube.com/@experttommy)

Watch premium lifestyle content on the [Expert Tommy YouTube channel](https://youtube.com/@experttommy).

---

## License

MIT
