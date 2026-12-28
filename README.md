# Sabzlearn Original

A Persian-language course platform with a public catalog, course and lesson pages, and an administration panel. The frontend is a multi-page HTML and JavaScript application. An Express API serves it with data from MongoDB.

## What you can explore

| Area | Entry point | What it covers |
| --- | --- | --- |
| Storefront | [/](http://127.0.0.1:5500/) | Browse categories, open course pages, and read articles. |
| Account | [/login.html](http://127.0.0.1:5500/login.html) | Sign in or create an account. |
| Administration | [/panel/main/](http://127.0.0.1:5500/panel/main/) | Manage courses, lessons, articles, users, and comments with an admin account. |
| API | [/v1/courses](http://localhost:4000/v1/courses) | Inspect the course catalog as JSON. |

The links assume the local services are running. Course and article listings use records and media from your local setup.

## Repository layout

```text
backend/                Express API and Mongoose models
frontend/               Static pages, admin panel, and Tailwind build
package-lock.json       Dependency lockfile for both active workspaces
```

npm Workspaces manages the two active applications from the root. The frontend and API are served separately and communicate over HTTP.

## Run locally

Use Node.js 24, npm, Python 3 for the development static server, and a running MongoDB instance. On a fresh checkout, run these commands from the repository root.

```sh
npm ci
cp backend/.env.example backend/.env
```

Set `MONGO_URI` in `backend/.env` and give `JWT_SECRET` a unique value. Then run each command in its own terminal from the repository root.

```sh
npm run dev:api
npm run dev:web
```

The API defaults to port 4000, and the development site listens on port 5500. If the API moves, set `API_ORIGIN` in [frontend/js/config.js](frontend/js/config.js). On a POSIX shell, use `WEB_PORT=5502 npm run dev:web` to change the frontend port.

## Build and configuration

| Command | Result |
| --- | --- |
| `npm run build` | Generates Tailwind CSS and copies the Preline browser bundle for static serving. |
| `npm run watch:css` | Regenerates CSS as frontend sources change. |
| `npm run start:api` | Starts the API without Nodemon. |

To restore a local catalog, connect the API to the restored database and place the corresponding course and article media under `backend/public/courses/covers/`. Environment settings, database dumps, and uploaded files are local to the deployment.

## Local code index

[AGENTS.md](AGENTS.md) describes the repository entry points and verification workflow for contributors and coding agents. To install Graphify with [uv](https://docs.astral.sh/uv/) and build the local code index, run these commands from the repository root.

```sh
uv tool install graphifyy==0.9.106
graphify extract . --code-only --max-workers 2
graphify cluster-only . --no-label
graphify query "courses routes controllers" --budget 1200
```

Rerun extraction after source changes and rerun clustering to refresh the report. The structural index runs locally without an API key. The commands write `graphify-out/graph.json` and `graphify-out/GRAPH_REPORT.md`. The output is Git-ignored, and [`.graphifyignore`](.graphifyignore) filters vendor files, generated assets, and local media from the scan.

## About the developer

[Amin Abdi](https://aminabdi.vercel.app) · Software Engineer

I built the course pages and admin panel with JavaScript and Tailwind CSS, backed by an Express API and MongoDB.

[GitHub](https://github.com/aminabdiii) · [LinkedIn](https://www.linkedin.com/in/amin-abdi-340273349/) · [Telegram](https://t.me/AminAP9) · [Instagram](https://www.instagram.com/aminabdi.work/) · [Email](mailto:aminabdiii2006@gmail.com) · [Contact](https://aminabdi.vercel.app#contact)
