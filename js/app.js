import { getUser, getRepositories } from './github-api.js';
import { initBattleMode } from './battle.js';

const elements = {
  form: document.querySelector('#search-form'),
  input: document.querySelector('#username-input'),
  welcome: document.querySelector('#welcome-state'),
  loading: document.querySelector('#loading-state'),
  error: document.querySelector('#error-state'),
  errorTitle: document.querySelector('#error-title'),
  errorMessage: document.querySelector('#error-message'),
  result: document.querySelector('#profile-result'),
  profile: document.querySelector('#profile-card'),
  repos: document.querySelector('#repo-list'),
  repoCount: document.querySelector('#repo-count'),
  searchButton: document.querySelector('#search-form button')
};
let activeController = null;

function formatDate(value) {
  if (!value) return 'Not available';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Not available';
  return new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
}

function showState(state) {
  elements.welcome.classList.toggle('hidden', state !== 'welcome');
  elements.loading.classList.toggle('hidden', state !== 'loading');
  elements.error.classList.toggle('hidden', state !== 'error');
  elements.result.classList.toggle('hidden', state !== 'result');
}

function showError(error) {
  if (error.name === 'AbortError') return;
  if (error.rateLimited) {
    elements.errorTitle.textContent = 'GitHub rate limit reached';
    elements.errorMessage.textContent = 'The public API allows a limited number of unauthenticated requests per hour. Please wait and try again later.';
  } else if (error.status === 404) {
    elements.errorTitle.textContent = 'User not found';
    elements.errorMessage.textContent = 'We could not find that GitHub username. Check the spelling and try again.';
  } else {
    elements.errorTitle.textContent = 'Something went wrong';
    elements.errorMessage.textContent = error.message || 'Unable to load GitHub data. Please try again.';
  }
  showState('error');
}

function safeExternalUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}

function addMeta(parent, label) {
  const item = document.createElement('span');
  item.textContent = label;
  parent.append(item);
}

function renderProfile(user) {
  const portfolio = safeExternalUrl(user.blog);
  const name = user.name || user.login;
  elements.profile.replaceChildren();

  const avatar = document.createElement('img');
  avatar.className = 'avatar';
  avatar.src = user.avatar_url;
  avatar.alt = `${name}'s GitHub avatar`;
  avatar.loading = 'lazy';

  const main = document.createElement('div');
  main.className = 'profile-main';
  const heading = document.createElement('h3');
  heading.className = 'profile-name';
  heading.textContent = name;
  const login = document.createElement('a');
  login.className = 'profile-login';
  login.href = user.html_url;
  login.target = '_blank';
  login.rel = 'noreferrer';
  login.textContent = `@${user.login}`;
  const bio = document.createElement('p');
  bio.className = 'profile-bio';
  bio.textContent = user.bio || 'This developer has not added a bio yet.';
  const meta = document.createElement('div');
  meta.className = 'profile-meta';
  addMeta(meta, `Joined ${formatDate(user.created_at)}`);
  addMeta(meta, user.location || 'Location not set');
  addMeta(meta, `${Number(user.followers || 0).toLocaleString()} followers`);
  main.append(heading, login, bio, meta);
  elements.profile.append(avatar, main);

  if (portfolio) {
    const link = document.createElement('a');
    link.className = 'profile-link';
    link.href = portfolio;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = 'Portfolio ↗';
    elements.profile.append(link);
  }
}

function renderRepositories(repositories) {
  elements.repos.replaceChildren();
  const latest = [...repositories].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)).slice(0, 5);
  elements.repoCount.textContent = `${latest.length} of ${repositories.length} public repos`;
  if (!latest.length) {
    const empty = document.createElement('p');
    empty.className = 'battle-status';
    empty.textContent = 'No public repositories found for this account.';
    elements.repos.append(empty);
    return;
  }

  latest.forEach(repo => {
    const card = document.createElement('article');
    card.className = 'repo-card';
    const top = document.createElement('div');
    top.className = 'repo-top';
    const name = document.createElement('a');
    name.className = 'repo-name';
    name.href = repo.html_url;
    name.target = '_blank';
    name.rel = 'noreferrer';
    name.textContent = repo.name;
    const visibility = document.createElement('span');
    visibility.className = 'repo-visibility';
    visibility.textContent = 'Public';
    top.append(name, visibility);
    const description = document.createElement('p');
    description.className = 'repo-description';
    description.textContent = repo.description || 'No description provided.';
    const meta = document.createElement('div');
    meta.className = 'repo-meta';
    addMeta(meta, `★ ${Number(repo.stargazers_count || 0).toLocaleString()}`);
    addMeta(meta, repo.language || 'Other');
    addMeta(meta, `Updated ${formatDate(repo.updated_at)}`);
    card.append(top, description, meta);
    elements.repos.append(card);
  });
}

async function searchProfile(username) {
  if (!username.trim()) return;
  if (activeController) activeController.abort();
  activeController = new AbortController();
  const { signal } = activeController;
  elements.searchButton.disabled = true;
  showState('loading');
  try {
    const user = await getUser(username, signal);
    const repositories = await getRepositories(user.repos_url, signal);
    if (signal.aborted) return;
    renderProfile(user);
    renderRepositories(repositories);
    showState('result');
  } catch (error) {
    showError(error);
  } finally {
    if (!signal.aborted) elements.searchButton.disabled = false;
  }
}

elements.form.addEventListener('submit', event => {
  event.preventDefault();
  searchProfile(elements.input.value);
});
document.querySelectorAll('[data-username]').forEach(button => {
  button.addEventListener('click', () => {
    elements.input.value = button.dataset.username;
    searchProfile(button.dataset.username);
  });
});
document.querySelector('#battle-nav').addEventListener('click', () => {
  const section = document.querySelector('#battle-section');
  section.classList.toggle('hidden');
  if (!section.classList.contains('hidden')) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
initBattleMode();