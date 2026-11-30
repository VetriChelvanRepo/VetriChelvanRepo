# Vetri Hair Exports — website

Static, prerendered marketing site for a raw hair export business, with an optional Spring Boot microservice for the
product catalogue and wholesale enquiries.

| Part | Stack | Folder |
| --- | --- | --- |
| Front-end | Angular 22 (standalone components, signals, static prerendering / SSG) | [`frontend/`](frontend) |
| Back-end | Spring Boot 4.1 · Java 17 · Spring Data JPA · Flyway | [`backend/`](backend) |
| Database | PostgreSQL 16 · Flyway migrations (H2 in-memory for local dev & tests) | [`database/`](database) |

## Pages

Home · Collection (filterable by category) · Process & Quality · About · Gallery (lightbox) · FAQ · Contact (enquiry form).

The front-end is fully static: every route is prerendered to HTML at build time and can be hosted on any static host
(Netlify, Vercel, S3/CloudFront, GitHub Pages, nginx). When the API is reachable at `/api`, the catalogue is loaded
from the database and enquiries are stored there; otherwise the site falls back to the bundled catalogue and a
pre-filled e-mail.

## Run everything with Docker

```bash
docker compose up --build
# site: http://localhost:8081   API: http://localhost:8080/api/products (also proxied at :8081/api)
```

## Run locally without Docker

```bash
# 1. API with in-memory H2 database (port 8080)
cd backend && ./mvnw spring-boot:run -Dspring-boot.run.profiles=local

# 2. Angular dev server (port 4200, proxies /api to 8080)
cd frontend && npm install && npm start
```

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/products?category=BULK\|WEFT\|CLOSURE\|FRONTAL\|WIG` | Active products, ordered |
| `GET` | `/api/products/{slug}` | Single product (404 if missing) |
| `POST` | `/api/enquiries` | Store a wholesale enquiry; returns `201 { reference, receivedAt }` |
| `GET` | `/actuator/health` | Health check |

Backend configuration (environment variables): `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `CORS_ALLOWED_ORIGINS`, `PORT`.

## Customising

- Business name, contact details, address, WhatsApp number, social links: `frontend/src/app/core/site.config.ts`
  (plus the JSON-LD block in `frontend/src/index.html` and URLs in `public/robots.txt` / `public/sitemap.xml`).
- Products: `database/migrations` (add a new `V3__...sql` migration) and the fallback list in
  `frontend/src/app/core/catalog.data.ts`.
- Images: `frontend/public/images` (sample photos from [Unsplash](https://unsplash.com/license) — replace with your own
  product photography).
- All copy, figures and testimonials are sample content and should be replaced with real business information.
