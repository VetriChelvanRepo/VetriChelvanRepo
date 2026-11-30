# Database — PostgreSQL

Schema and seed data for the Vetri Hair Exports catalogue and wholesale enquiries.

| File | Purpose |
| --- | --- |
| [`migrations/V1__create_schema.sql`](migrations/V1__create_schema.sql) | Tables `product`, `product_highlight`, `enquiry` and the enquiry date index |
| [`migrations/V2__seed_products.sql`](migrations/V2__seed_products.sql) | The 9 starting catalogue products |

Migrations are plain SQL in [Flyway](https://documentation.red-gate.com/flyway) format (`V<version>__<description>.sql`).
The Spring Boot API (`backend/`) packages this folder and applies pending migrations on start-up, so the database
never needs to be set up by hand. Never edit a migration that has already run; add a new `V3__...sql` instead.

## Run PostgreSQL

```bash
docker compose up -d db
docker compose exec db psql -U rawhair -d rawhair   # interactive SQL shell
```

| Setting | Value |
| --- | --- |
| Image | `postgres:16-alpine` |
| Database / user | `rawhair` / `rawhair` |
| Password | `DB_PASSWORD` environment variable (default `rawhair` — change it outside local development) |
| Data | Docker volume `db-data` |

Local development and the API tests use an in-memory H2 database in PostgreSQL mode with the same migrations.
