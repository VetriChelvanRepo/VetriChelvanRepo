# Microservice — Spring Boot API

Spring Boot 4.1 · Java 17 · Spring Data JPA · Flyway · PostgreSQL (H2 for local development and tests).

```bash
./mvnw test                                                # API tests (H2)
./mvnw spring-boot:run -Dspring-boot.run.profiles=local    # port 8080, in-memory H2
docker compose up --build db backend                       # from the repo root, against PostgreSQL
```

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/products?category=BULK\|WEFT\|CLOSURE\|FRONTAL\|WIG` | Active products, ordered |
| `GET` | `/api/products/{slug}` | Single product (404 if missing) |
| `POST` | `/api/enquiries` | Store a wholesale enquiry; returns `201 { reference, receivedAt }` |
| `GET` | `/actuator/health` | Health check |

Configuration (environment variables): `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `CORS_ALLOWED_ORIGINS`, `PORT`.

The SQL migrations live in [`../database/migrations`](../database) and are packaged into the jar as
`db/migration`, so the Docker image is built from the repository root.
