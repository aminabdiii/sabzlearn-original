# Repository guide

# >>> agentsmd:project >>>
## Project

- sabzlearn-original — JavaScript (Node.js) project, monorepo
- Package manager: `npm`

## Commands

```bash
npm run build  # build
```
# <<< agentsmd:project <<<
## Where to start

- Use the root npm workspace commands in [README.md](README.md) to install, run, and build the project.
- The frontend serves separate HTML pages. For admin behavior, start at `frontend/panel/<page>/index.html` and follow its script tags to `frontend/js/panel/` and any page-local scripts. API configuration lives in `frontend/js/config.js`.
- Follow API calls through `backend/app.js` to `backend/routes/`, then to the controller, middleware, validators, and Mongoose models used by that route.

## Working in this repo

- Trace the current behavior before editing. For an admin action, check the page event handler, the request method and path, the response, and the resulting UI state.
- Reuse existing code where it preserves the contract. Keep changes scoped and verify affected behavior through its normal entry point.
- When changing Tailwind styles, edit the source or template and use the root build command to regenerate `frontend/src/output.css`.
- Keep local environment files, database dumps, and uploaded media out of Git. Preserve existing work and get authorization before committing, pushing, or deploying.

## Code index

Follow [the Graphify setup in README.md](README.md#local-code-index). For cross-file questions, use the local graph to find entry points and verify the relevant paths in source. HTTP URLs and HTML event wiring can require direct source checks.

# >>> agentsmd:conventions >>>
## Conventions

> Distilled from this project's source by the `agentsmd-analyze` skill.
> Run it to fill this block. Hand-edits belong OUTSIDE the managed block (they are preserved; this block is regenerated).
# <<< agentsmd:conventions <<<
