---
headline: Docker for small teams: what it gives you, where it adds work, and a simple setup
seoTitle: Docker for Small Teams: A Simple Setup — Hicaso
description: Learn what Docker does for a small team, when it adds more work than it saves, and how to set up a Dockerfile and Compose file for local work and deploys.
category: web
date: 2027-08-09
keyword: docker
---

Docker packages your app and everything it needs to run into an image, so it behaves the same on every developer's laptop, in testing and on the server. For a small team, the payoff is fewer "works on my machine" problems and a repeatable way to deploy. The cost is one more tool to learn and keep working.

You do not need Kubernetes, a registry full of images or a platform team to get that payoff. A Dockerfile, a Compose file and a basic deploy script cover most small products.

## What Docker actually gives you

**Same environment everywhere.** The Node.js or PHP version, system libraries and settings live in the Dockerfile, in version control. A new developer runs one command instead of following a long setup document.

**Local services without installing them.** Need Postgres, Redis or a mail catcher for development? Start them as containers and delete them when done. Nothing is left on your machine.

**A clean deploy unit.** You build an image once, test it, and run that same image in production. What you tested is what runs.

**Isolation.** Two apps needing different runtime versions can run side by side on one server without conflict.

## Where Docker adds work

Be honest about the costs:

- **A learning curve.** Images, layers, volumes, networks and port mapping are new ideas for developers who have never used them.
- **Slower feedback loops if set up badly.** File watching and installs inside containers can be slower than running directly on your machine, especially on macOS and Windows where Docker runs in a virtual machine.
- **More to secure.** Base images need updates, and you need to avoid shipping secrets inside an image.
- **Debugging has an extra layer.** When something fails, you now check whether the problem is in the app, the image or the container configuration.

If your app is a single static site or a simple app on a managed platform that builds from your repository, Docker may not earn its keep. When you have a database, a cache, a background worker and a web process, it usually does.

## The three pieces to know

1. **Dockerfile.** The recipe for building an image of your app.
2. **Image.** The built result. It is read-only.
3. **Container.** A running instance of an image.

Plus one more for teams: **Docker Compose**, a file that describes several containers (your app, a database, a cache) and starts them together.

## A simple Dockerfile for a Node.js app

This example uses a multi-stage build. The first stage installs dependencies and builds, and the second stage contains only what is needed to run.

```dockerfile
FROM node:lts-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:lts-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/server.js"]
```

Adjust the build output folder and start command to your project. A few habits matter more than the file itself:

- **Copy `package*.json` before the rest of the code.** Docker caches each step, so dependencies are not reinstalled unless they change.
- **Add a `.dockerignore` file** listing `node_modules`, `.git` and `.env`, so you do not copy local junk or secrets into the image.
- **Run as a non-root user** (`USER node` above).
- **Pin the base image to a specific version tag** once you are in production, so a base image update does not surprise you. The `lts-slim` tag above is fine for getting started.

## A Compose file for local development

This starts your app and a Postgres database together:

```yaml
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://app:app@db:5432/app
    depends_on:
      - db
  db:
    image: postgres
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: app
      POSTGRES_DB: app
    volumes:
      - dbdata:/var/lib/postgresql/data

volumes:
  dbdata:
```

Run it with `docker compose up`. The `dbdata` volume keeps the database between restarts. Note the host name `db` in the connection string: containers in one Compose project reach each other by service name.

For day-to-day coding, many teams run the app directly on their machine and use Compose only for the supporting services, such as the database. That avoids slow file syncing and keeps debugging simple. Run the full containerized app when you want to test the real image.

## Using Docker for deploys

A basic flow for a small team:

1. CI builds the image on every merge to your main branch.
2. CI runs your tests against it.
3. CI pushes the image to a registry, such as GitHub Container Registry, Docker Hub or your cloud provider's registry.
4. The server pulls the new image and restarts the container.

On a single VPS you can run Compose with a production file, and a small script that pulls and restarts is enough. Managed container services from the cloud providers take an image and run it, handling restarts, scaling and certificates. See [web app hosting options](/blog/web-app-hosting-options) for how those compare, and [CI/CD for small teams](/blog/ci-cd-for-small-teams) for the pipeline side.

## Rules that save you trouble

- **Never bake secrets into an image.** Pass them as environment variables or use your platform's secret store. Anyone who can pull the image can read what is inside it.
- **Keep containers disposable.** Do not store uploads or data in the container's file system. Use volumes for databases and object storage for files.
- **One main process per container.** Run the web app, the worker and the scheduler as separate containers from the same image.
- **Set a health check** so your platform can restart a container that is running but stuck.
- **Log to standard output.** Docker and every hosting platform collect it. See [monitoring and logging web apps](/blog/monitoring-and-logging-web-apps).
- **Rebuild regularly.** Base images receive security fixes. A schedule for rebuilding and redeploying is part of owning containers.

## Signs you should wait on Docker

- The team is two developers on a static site or a simple app already deployed from Git by a platform.
- Nobody has time to learn it before a deadline.
- Your hosting forbids containers or makes them awkward.

You can add Docker later, once the pain of mismatched environments appears. It is a straightforward change when the app already reads its configuration from environment variables.

If you are weighing whether containers belong in your stack, our [cloud and DevOps service](/services/cloud-devops) page describes how we help teams set this up.

## Questions people ask

### Do I need Docker for a small project?

No. If a managed platform builds and runs your app from Git, you can skip it. Docker helps most when the app has several services, several developers, or a server you manage yourself.

### Is Docker the same as a virtual machine?

No. A virtual machine runs a full operating system on virtualized hardware. A container shares the host's kernel and packages only the app and its dependencies, so it starts quickly and uses less memory.

### Should the database run in Docker in production?

For small projects on one server it can work, with a volume and tested backups. Many teams prefer a managed database service so backups, upgrades and failover are handled for them. Whichever you choose, restore a backup at least once before you rely on it.

### Is Docker Desktop free?

Docker's licensing terms depend on your company size and use, and they change over time. Check Docker's current terms, and know that other tools that run containers on a laptop exist if the terms do not suit you.

If you want a team to containerize an existing app and set up its deploys, see [Hicaso's cloud and DevOps service](/services/cloud-devops) and get in touch.
