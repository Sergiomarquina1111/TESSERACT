# Tesseract Platform

Full-stack web app for the Tesseract '26 hackathon. Built with Next.js 14, FastAPI, Supabase, and the ML + OpenGL framework engine.

## Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 14 (App Router) + TailwindCSS |
| State | Zustand + React Query |
| Auth + DB | Supabase (PostgreSQL + Auth) |
| Backend | FastAPI (Phase 2) |
| ML + Rendering | PyTorch + Three.js/WebGL (Phase 2) |
| Deploy | Vercel (frontend) + Railway (backend) |

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Supabase
- Create a project at https://supabase.com
- Go to Project Settings → API
- Copy your `Project URL` and `anon public` key

### 3. Configure environment
```bash
cp .env.local.example .env.local
```
Fill in your Supabase URL and anon key.

### 4. Run Supabase SQL (in Supabase SQL Editor)
```sql
-- Users profile table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  name text,
  role text default 'member',
  team_id uuid,
  skills text[],
  avatar_url text,
  created_at timestamptz default now()
);

-- Teams
create table teams (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  lead_id uuid references profiles(id),
  track text,
  created_at timestamptz default now()
);

-- Sessions
create table sessions (
  id uuid default gen_random_uuid() primary key,
  team_id uuid references teams(id),
  problem_statement text,
  framework_state jsonb default '{}',
  status text default 'active',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Solutions
create table solutions (
  id uuid default gen_random_uuid() primary key,
  session_id uuid references sessions(id),
  team_id uuid references teams(id),
  title text,
  revelation text,
  cost_visual_url text,
  is_published boolean default false,
  score integer,
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name)
  values (new.id, new.raw_user_meta_data->>'name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- Row-level security
alter table profiles enable row level security;
alter table sessions enable row level security;
alter table solutions enable row level security;

create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
```

### 5. Run the app
```bash
npm run dev
```

Open http://localhost:3000

## Project Structure

```
tesseract-platform/
├── app/
│   ├── auth/
│   │   ├── login/         # Login page
│   │   ├── signup/        # Signup page
│   │   └── callback/      # OAuth callback
│   ├── dashboard/         # Main dashboard
│   ├── workspace/         # Framework engine UI
│   ├── portfolio/         # Solution showcase
│   ├── admin/             # Admin panel
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── dashboard/         # Sidebar, header
│   └── ui/                # Shared components
├── lib/
│   ├── supabase.ts        # Browser client
│   ├── supabase-server.ts # Server client
│   ├── store.ts           # Zustand global state
│   └── utils.ts           # cn() utility
├── types/                 # TypeScript types
├── middleware.ts           # Route protection
└── .env.local.example     # Env template
```

## Phases

- **Phase 1** — The thinking framework (documented)
- **Phase 2** — This platform (in progress)
- **Phase 3** — Deployment to Vercel + Railway + Supabase
