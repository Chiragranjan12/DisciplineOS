# DisciplineOS Backend API

Spring Boot API for authentication, tasks, habits, reflections, identity, and analytics.

## Requirements

- Java 17
- Maven 3.6 or later
- PostgreSQL 14 or later

## Local setup

Create a PostgreSQL database named `disciplineos`, then set the database password in your environment. The application reads `DB_URL` (defaults to `jdbc:postgresql://localhost:5432/disciplineos`), `DB_USERNAME` (defaults to `postgres`), and `DB_PASSWORD`.

From this directory, run:

```bash
mvn spring-boot:run
```

Flyway applies the migrations from `src/main/resources/db/migration` at startup. Hibernate validates the resulting schema. The API listens on port 8080 by default.

For a Docker Compose setup, run `docker compose up --build` from this directory after setting `DB_PASSWORD` and `JWT_SECRET` in the environment. Compose starts PostgreSQL and the API.

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `DB_URL` | `jdbc:postgresql://localhost:5432/disciplineos` | PostgreSQL JDBC URL |
| `DB_USERNAME` | `postgres` | Database user |
| `DB_PASSWORD` | none | Database password |
| `JWT_SECRET` | Development key in application config | Base64 signing key; set a private key outside development |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000` | Comma-separated allowed frontend origins |
| `MAIL_ENABLED` | `false` | Enable email verification messages |
| `MAIL_HOST`, `MAIL_PORT` | `smtp.gmail.com`, `587` | SMTP server settings |
| `MAIL_USERNAME`, `MAIL_PASSWORD` | empty | SMTP credentials |
| `MAIL_FROM` | `no-reply@disciplineos.local` | Sender address |
| `OTP_EXPIRATION_MINUTES` | `10` | Email verification code lifetime |

Keep local credentials in environment variables or an ignored local configuration file; do not commit secrets.

## API documentation

When the backend is running, Swagger UI is available at <http://localhost:8080/swagger-ui/index.html> and the OpenAPI document at <http://localhost:8080/v3/api-docs>.

## Main endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Register an account |
| POST | `/api/v1/auth/login` | Log in |
| GET, POST | `/api/v1/tasks` | List and create tasks |
| PATCH | `/api/v1/tasks/{id}/toggle` | Toggle task completion |
| GET, POST | `/api/v1/habits` | List and create habits |
| PATCH | `/api/v1/habits/{id}/toggle` | Toggle habit completion |
| GET | `/api/v1/daily-logs/{date}` | Get a daily log and score |
| POST | `/api/v1/daily-logs/{date}/reflection` | Save a reflection |
| GET | `/api/v1/analytics/summary` | Get the 30-day summary |
| GET | `/api/v1/analytics/weekly-scores` | Get recent daily scores |
| GET | `/api/v1/analytics/radar-data` | Get life-area data |
| GET, PATCH | `/api/v1/identity` | Read or update identity |
