## Images and containers
An **image** is a read-only, layered template with your application and its runtime. A **container** is a running instance of an image. Many containers can start from one image, each with its own writable layer.

```bash
docker pull nginx:alpine
docker run --rm -d -p 8080:80 --name web nginx:alpine
docker ps
docker logs web
docker stop web
```

## Write a multi-stage Dockerfile
Build tools are not needed at runtime. A multi-stage build compiles in one image and copies only the result into a smaller one.

```dockerfile
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY pom.xml .
RUN mvn -q dependency:go-offline
COPY src ./src
RUN mvn -q package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /src/target/*.jar app.jar
USER 1000
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Copying `pom.xml` before the source lets Docker reuse the dependency layer when only code changes. Add a `.dockerignore` so `target`, `.git` and secrets stay out of the build.

```bash
docker build -t portfolio-api .
docker run --rm -p 8080:8080 portfolio-api
```

## Persist data with volumes
A container's writable layer disappears with the container. Use a named volume for database files.

```bash
docker volume create pgdata
docker run -d --name db \
  -e POSTGRES_PASSWORD=change-me \
  -v pgdata:/var/lib/postgresql/data \
  postgres:17
```

## Compose a local stack
```yaml
services:
  api:
    build: .
    ports: ["8080:8080"]
    environment:
      DB_URL: jdbc:postgresql://db:5432/app
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:17
    environment:
      POSTGRES_DB: app
      POSTGRES_PASSWORD: change-me
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 10
volumes:
  pgdata:
```

Run `docker compose up --build`. Services reach each other by service name, so the API connects to `db`, not `localhost`.

## Debugging checklist
- `docker compose logs -f api` shows application output.
- `docker compose exec db psql -U postgres` opens a database shell.
- A connection refused error often means the app listens only on `127.0.0.1` inside the container.

## Manage configuration and secrets
Build one image and configure it at run time. Environment variables suit addresses and feature switches. Do not copy passwords into the image, because anyone with the image can inspect its layers.

```bash
docker run --rm --env-file .env -p 8080:8080 portfolio-api
docker history portfolio-api
```

Keep the `.env` file out of Git and out of the build context.

## Keep images small and predictable
Choose a specific base tag such as `eclipse-temurin:21-jre` instead of `latest`, so a rebuild does not change Java versions unexpectedly. Run the process as a non-root user, and include only what the application needs at run time.

When disk space runs low, check what Docker is using before removing anything.

```bash
docker system df
docker image prune
```

`image prune` removes dangling images after asking for confirmation. It does not remove your volumes.

## FAQ
### Is a container a virtual machine?
No. Containers share the host kernel and isolate processes. A virtual machine runs its own kernel.

### Does docker compose down delete my data?
Named volumes are kept. Adding the `-v` flag deletes them.
