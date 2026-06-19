# Houss_BRS — Luxury Photography Platform

Production-ready photography portfolio and client management platform built from the **Stitch** design system (*Cinematic Noir*).

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS v4** + **shadcn/ui**
- **Framer Motion** + **GSAP** animations
- **Prisma ORM** + PostgreSQL
- **NextAuth.js** (Credentials) — Admin & Client roles
- **Cloudinary** image storage & optimization

## Features

| Area | Features |
|------|----------|
| **Public Site** | Cinematic hero, portfolio masonry grid, services/packages, about, contact, booking |
| **Client Dashboard** | Private galleries, favorites, downloads, booking status |
| **Admin Dashboard** | Analytics charts, CRM, bookings, messages, gallery & portfolio management |
| **API** | Secure REST routes with role-based access |
| **SEO** | Metadata, sitemap, robots.txt, JSON-LD |

## Design System (from Stitch)

- **Theme:** Dark cinematic noir with gold accent (`#D4AF37`)
- **Fonts:** Playfair Display (headlines) + Inter (body)
- **UI:** Glassmorphism cards, parallax, luxury spacing

## Getting Started

### 1. Install dependencies

```bash
cd houss-brs
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Fill in:
- `DATABASE_URL` — PostgreSQL connection string
- `AUTH_SECRET` — `openssl rand -base64 32`
- `CLOUDINARY_*` — Cloudinary credentials
- `NEXT_PUBLIC_SITE_URL` — e.g. `http://localhost:3000`

### 3. Database setup

```bash
npm run db:push
npm run db:seed
```

Default admin (from seed):
- Email: `admin@houss-brs.com`
- Password: `ChangeMe123!`

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (public)/          # Public website
│   ├── (auth)/            # Login & register
│   ├── (dashboard)/
│   │   ├── admin/         # Admin panel
│   │   └── client/        # Client portal
│   └── api/               # REST API routes
├── components/
│   ├── animations/        # Framer Motion + GSAP
│   ├── forms/
│   ├── gallery/
│   ├── home/
│   ├── layout/
│   └── ui/                # shadcn + custom components
├── lib/                   # Prisma, auth, cloudinary, validations
├── auth.ts                # NextAuth config
└── middleware.ts          # Route protection & RBAC
prisma/
├── schema.prisma          # Database models
└── seed.ts                # Initial data
```

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables from `.env.example`
4. Use Vercel Postgres or external PostgreSQL
5. Deploy — `vercel.json` runs `prisma generate` before build

## API Routes

| Method | Route | Access |
|--------|-------|--------|
| POST | `/api/contact` | Public |
| POST | `/api/bookings` | Public |
| POST | `/api/register` | Public |
| GET/POST | `/api/galleries` | Auth |
| POST | `/api/upload` | Admin |
| GET | `/api/analytics` | Admin |
| POST | `/api/photos/[id]/download` | Auth |
| POST | `/api/photos/[id]/favorite` | Auth |

## License

Private — Houss_BRS © 2026
