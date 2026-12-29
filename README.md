# Dev-Detective | GitHub Explorer

Responsive GitHub profile explorer built with HTML, CSS and Vanilla JavaScript. No build step, framework, API key or backend is required.

## Features
- Search public GitHub profiles; show avatar, bio, location, join date, portfolio and profile statistics.
- Display five most recently updated repositories with language, stars, forks and update date.
- Calculate total stars and forks across all public repositories using GitHub pagination (100 per page and Link-header traversal).
- Battle Mode compares stars, followers, public repositories and forks. Each category win earns 1 point; a tie earns 0.5 point. All categories have equal weight.
- Shareable profile URLs such as `?user=octocat`, with browser back/forward support.
- Last five searches stored locally with a clear-history action.
- Top language and most-starred repository insights.
- Clear invalid username, 404, network and GitHub rate-limit errors.

## Run locally
Serve this directory using any static web server, then open the local URL. For example: `python -m http.server 5500`.

## Netlify
Connect this repository to Netlify. Leave build command blank and set publish directory to `.`.

## GitHub API
Uses unauthenticated public REST endpoints. GitHub imposes per-IP rate limits; the app displays a specific retry-later message. No token is embedded in frontend code. Complete repository lists are fetched page by page.

## Project structure
```
index.html
css/style.css
js/app.js
js/github-api.js
js/battle.js
README.md
Prompts.md
.github/workflows/pages.yml
```

Battle scores are an entertainment comparison of public activity, not a measure of engineering ability.
