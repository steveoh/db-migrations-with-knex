# pgsql migration option nodejs

This repository contains a small [Knex.js](https://knexjs.org/guide/migrations.html#migrations) setup with PostgreSQL migrations. Knex allows you to write migrations as well as [seeds](https://knexjs.org/guide/migrations.html#seed-files) to manage database versions and state.

## Development environment

**Prerequisites:** Node.js (>=22), `pnpm`, and a docker container app.

### Install Node (macOS)

Node.js can be installed on other platforms and you can [follow their instructions](https://nodejs.org/en/download).

```bash
# with Homebrew
brew install node
```

### Install pnpm

```bash
corepack enable pnpm
```

### Install Docker

If you aren't already using some containerization software here's a list of options.

1. [Rancher Desktop](https://rancherdesktop.io/)
1. [OrbStack](https://orbstack.dev/)
1. [Podman Desktop](https://podman-desktop.io/)
1. [Colima](https://github.com/abiosoft/colima)

#### Verify

```bash
node -v
pnpm -v
```

## Setup repository

```bash
git clone https://github.com/steveoh/knex
cd knex
pnpm install
```

## Database configuration

This project uses a `knexfile.js` for DB configuration. The `development.connection` section in the `knexfile.js` is configured to run with the credentials specified in the `docker-compose.yml` file.

To play with this project bring up Postgres with

```bash
docker-compose up -d
```

## Running migrations

Use the pnpm scripts defined in `package.json`:

```bash
# run all pending migrations
pnpm migrate:latest

# rollback last batch
pnpm migrate:rollback
```

Migrations are stored in the `migrations/` folder.

## Creating migrations

The knex cli is used to create migrations.

```bash
pnpm dlx knex migrate:make my_next_migration
```

This will create a file with your chosen name in the `migrations/` folder prefixed with date stamp so they are in chronological order.

The files will contain two empty methods, an up and a down. It is then up to you to write the code to make the new changes to the database in the up method and to undo them in the down method.
