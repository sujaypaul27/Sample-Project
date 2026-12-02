# R.M.D. Engineering College Website

A scalable, SEO-friendly and accessible website for R.M.D. Engineering College, Chennai. Visitors get fast, cached public pages. Staff publish notices, events, faculty profiles and downloads from an admin dashboard without touching code.

## Features

**Public site**
- Home, About, Departments, Admissions, Academics, Placements, Research
- Faculty directory, News, Events, Notices, Gallery, Downloads, Alumni, Contact
- Site-wide search, sitemap, SEO metadata, dark mode
- Mobile-first layout, WCAG AA accessibility

**Admin dashboard**
- Content management for every module
- File and image uploads
- Draft, publish and schedule workflow
- Role-based access: Super Admin, Department Admin, Editor
- Audit logs for every content change

## Tech Stack

| Layer | Technology |
|---|---|
| Public site and admin | Next.js (App Router), TypeScript, Tailwind CSS |
| API | Spring Boot (modular monolith) |
| Database | PostgreSQL |
| Cache | Redis |
| File storage | S3-compatible storage (Cloudflare R2 or AWS S3) |
| CDN | Cloudflare |
| Containers | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Auth | JWT with role-based access control |

## Architecture

```
Visitors ──> Cloudflare CDN ──> Next.js (ISR / static pages)
                                      │
                                      ▼
                               Spring Boot API ──> Redis
                                      │
                         ┌────────────┴────────────┐
                         ▼                         ▼
                    PostgreSQL              S3-compatible storage
```

**Scalability principles**
- Public pages are statically generated or ISR-cached, so most traffic never reaches the database.
- The API is stateless and can run as multiple instances behind a load balancer.
- Hot reads such as notices, events and search results are cached in Redis.
- Each domain is an isolated module with its own entities, repository, service, controller and DTOs. No module reads another module's tables, so any module can later become its own service.

## Project Structure

```
rmd-website/
├── apps/
│   ├── web/                Public Next.js site
│   └── admin/              Admin dashboard
├── services/
│   └── api/                Spring Boot API
│       └── src/main/java/edu/rmd/
│           ├── academics/
│           ├── admissions/
│           ├── placements/
│           ├── news/
│           ├── faculty/
│           ├── media/
│           └── auth/
├── packages/
│   └── ui/                 Shared component library
├── infra/
│   ├── docker/
│   └── github-actions/
└── docs/
```

## Prerequisites

- Node.js 20 or later
- pnpm 9 or later
- JDK 21
- Maven 3.9 or later
- Docker and Docker Compose

## Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/<your-username>/rmd-website.git
cd rmd-website
```

**2. Configure environment variables**

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection string |
| `JWT_SECRET` | Secret used to sign tokens |
| `JWT_EXPIRY_MINUTES` | Access token lifetime |
| `STORAGE_ENDPOINT` | S3-compatible endpoint |
| `STORAGE_BUCKET` | Bucket name for uploads |
| `STORAGE_ACCESS_KEY` | Storage access key |
| `STORAGE_SECRET_KEY` | Storage secret key |
| `NEXT_PUBLIC_API_URL` | Base URL of the API |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for SEO and sitemap |

**3. Start the infrastructure**

```bash
docker compose -f infra/docker/docker-compose.yml up -d postgres redis
```

**4. Run the API**

```bash
cd services/api
mvn spring-boot:run
```

Database migrations run automatically on startup.

**5. Run the frontends**

```bash
pnpm install
pnpm --filter web dev
pnpm --filter admin dev
```

| App | URL |
|---|---|
| Public site | http://localhost:3000 |
| Admin dashboard | http://localhost:3001 |
| API | http://localhost:8080 |

## Running Everything with Docker

```bash
docker compose -f infra/docker/docker-compose.yml up --build
```

## Testing

```bash
cd services/api && mvn test
pnpm --filter web test
pnpm --filter admin test
```

## Roles and Permissions

| Role | Access |
|---|---|
| Super Admin | Everything, including user and role management |
| Department Admin | Full control over their own department's content |
| Editor | Create and edit content, cannot publish without approval |

## API Overview

| Module | Base path |
|---|---|
| Auth | `/api/auth` |
| Academics | `/api/academics` |
| Admissions | `/api/admissions` |
| Placements | `/api/placements` |
| News and Events | `/api/news` |
| Faculty | `/api/faculty` |
| Media | `/api/media` |

Interactive API documentation is served at `/swagger-ui.html` when the API is running.

## Roadmap

- [ ] **Phase 1: Foundation** - repo setup, design system, auth, database schema
- [ ] **Phase 2: Public core** - Home, About, Departments, Contact
- [ ] **Phase 3: Content engine** - News, Events, Notices, Downloads, admin dashboard
- [ ] **Phase 4: People and outcomes** - Faculty, Placements, Alumni, Gallery
- [ ] **Phase 5: Scale and polish** - Redis caching, search, SEO, performance and accessibility audits
- [ ] **Phase 6: Launch** - CDN, monitoring, backups, load testing

## Deployment

1. Build and push Docker images through GitHub Actions on merge to `main`.
2. Deploy the API behind a load balancer with at least two instances.
3. Deploy the Next.js apps and place Cloudflare in front for caching and DDoS protection.
4. Use managed PostgreSQL and Redis with automated backups.
5. Store uploads in object storage, never on the application server.

## Contributing

1. Create a branch from `main`: `feature/<short-name>`
2. Keep changes inside a single module where possible
3. Run tests and linting before opening a pull request
4. Use conventional commit messages (`feat:`, `fix:`, `docs:`)

## License

To be decided by the project owner.

## Contact

Maintainer: Sujay Paul P
GitHub: https://github.com/sujaypaul27