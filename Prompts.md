# Dev-Detective — Project Requirements and AI Prompts

## Foundation
Build a public GitHub profile explorer using semantic HTML, CSS and Vanilla JavaScript. Use Fetch API, async/await and JSON parsing. Include loading and user-not-found states.

## Profile and repositories
Display profile avatar, name, bio, location, joined date, portfolio, repository/follower/following counts. Show the five latest updated repositories with language, stars, forks and formatted dates.

## Battle Mode
Use Promise.all() to retrieve two users and compare four categories: total stars, followers, public repositories and total forks. Each category win is 1 point; ties are 0.5 each. Explain scoring and handle overall ties.

## Reliability and polish
- Follow GitHub pagination Link headers; do not stop at the first 100 repositories.
- Detect HTTP 403/429 rate limits and show a clear retry-later message.
- Avoid stale results after failed requests.
- Support shareable ?user=username URLs and browser navigation.
- Store the last five searches in localStorage, with graceful storage failure handling.
- Highlight top language and most-starred repository.
- Fix repository source link, remove sprint label, keep footer links visible and mobile responsive.
- Never embed access tokens in frontend code.

## Acceptance checks
Test valid and invalid usernames, two-user comparisons, 100+ repository pagination, rate-limit responses, shareable URLs, browser back/forward, recent search history, users without repositories, and mobile layout.
