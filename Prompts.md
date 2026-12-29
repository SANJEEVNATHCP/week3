# Dev-Detective — AI Pair-Programming Log

Use this file to record the prompts used during development and the decisions made. Do not commit secrets, access tokens or private account data.

## Prompt 01 — Project foundation
Act as a senior frontend engineer. Build a responsive GitHub Profile Explorer called Dev-Detective using HTML5, CSS3 and Vanilla JavaScript. Use separate HTML, CSS and JavaScript files. Create a username search, profile area, repository area, loading/error states and a hidden Battle Mode section. Do not use React, Axios or fake API data.

## Prompt 02 — GitHub REST API integration
Implement native `fetch()` calls to `https://api.github.com/users/{username}`. Parse JSON, validate `response.ok`, render avatar, name, bio, created date and portfolio URL. Add a visible loading state and a clear 404 User Not Found state. Handle rate-limit responses and keep API code in `js/github-api.js`.

## Prompt 03 — Repository expansion
Use the profile response's `repos_url` to fetch public repositories. Render the five most recently updated repositories as safe external links. Format timestamps as `DD Mon YYYY`. Do not insert untrusted API strings using `innerHTML`.

## Prompt 04 — Battle Mode
Add two username inputs. Fetch both profile objects concurrently with `Promise.all()`, fetch both repository lists, calculate each star total using `reduce()` over `stargazers_count`, and render a winner/runner-up state.

## Implementation decisions
- Framework: none; native browser APIs only.
- API: official GitHub REST API, unauthenticated public endpoints.
- Modules: `github-api.js` owns HTTP requests and star aggregation; `app.js` owns single-user UI; `battle.js` owns comparison UI.
- Safety: no client-side personal access token.
- Repository scope: first 100 public repositories per user.
- Search UX: previous request is cancelled when a new profile search begins.