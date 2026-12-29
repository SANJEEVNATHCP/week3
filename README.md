# Dev-Detective — GitHub Profile Explorer

A responsive GitHub developer explorer built with HTML, CSS and Vanilla JavaScript. It uses the official GitHub REST API to search public profiles, show the five most recently updated repositories, and compare developers by total public repository stars.

## Features
- Search public GitHub users by username.
- Display avatar, name, username, bio, join date, location, followers and portfolio link.
- Loading, not-found, general error and API rate-limit states.
- Show the five most recently updated public repositories.
- Format API timestamps into readable dates.
- Battle Mode uses `Promise.all()` and `reduce()` to compare public repository stars.
- Responsive mobile and desktop layout.
- No framework, build step or API key required.

## Run locally
Because this project uses JavaScript ES modules, serve the folder over HTTP:

```bash
python -m http.server 5500
```

Open `http://localhost:5500`.

## GitHub Pages
1. Open repository Settings → Pages.
2. Select GitHub Actions as the deployment source.
3. The included workflow publishes the root folder when changes are pushed to `main`.

## API
- `GET https://api.github.com/users/{username}`
- `GET {repos_url}?per_page=100&sort=updated&direction=desc`

Unauthenticated API requests have a rate limit. Do not put a personal access token in frontend JavaScript.

## Project structure
```text
index.html
css/style.css
js/app.js
js/github-api.js
js/battle.js
.github/workflows/pages.yml
Prompts.md
README.md
```
