import { getUser, getRepositories, totalStars } from './github-api.js';

const form = document.querySelector('#battle-form');
const inputOne = document.querySelector('#battle-user-one');
const inputTwo = document.querySelector('#battle-user-two');
const status = document.querySelector('#battle-status');
const results = document.querySelector('#battle-results');
const button = form.querySelector('button');

function createBattleCard(data, isWinner, isTie) {
  const card = document.createElement('article');
  card.className = `battle-card ${isTie ? '' : isWinner ? 'winner' : 'loser'}`;
  const label = document.createElement('span');
  label.className = 'winner-label';
  label.textContent = isTie ? 'TIED' : isWinner ? 'WINNER' : 'RUNNER-UP';
  const user = document.createElement('div');
  user.className = 'battle-user';
  const avatar = document.createElement('img');
  avatar.src = data.user.avatar_url;
  avatar.alt = '';
  avatar.loading = 'lazy';
  const name = document.createElement('span');
  name.textContent = data.user.name || data.user.login;
  user.append(avatar, name);
  const stars = document.createElement('div');
  stars.className = 'stars-total';
  stars.textContent = data.stars.toLocaleString();
  const caption = document.createElement('small');
  caption.textContent = `Total stars · ${data.repositories.length} public repositories`;
  card.append(label, user, stars, caption);
  return card;
}

export function initBattleMode() {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const first = inputOne.value.trim();
    const second = inputTwo.value.trim();
    if (!first || !second) return;
    if (first.toLowerCase() === second.toLowerCase()) {
      status.textContent = 'Enter two different GitHub usernames to compare.';
      return;
    }
    button.disabled = true;
    results.classList.add('hidden');
    results.replaceChildren();
    status.textContent = 'Fetching both profiles and repository lists in parallel…';
    try {
      const [userOne, userTwo] = await Promise.all([getUser(first), getUser(second)]);
      const [reposOne, reposTwo] = await Promise.all([
        getRepositories(userOne.repos_url),
        getRepositories(userTwo.repos_url)
      ]);
      const entries = [
        { user: userOne, repositories: reposOne, stars: totalStars(reposOne) },
        { user: userTwo, repositories: reposTwo, stars: totalStars(reposTwo) }
      ];
      const tie = entries[0].stars === entries[1].stars;
      entries.forEach((entry, index) => {
        results.append(createBattleCard(entry, tie || entry.stars > entries[1 - index].stars, tie));
      });
      status.textContent = tie
        ? 'It’s a tie — both developers have the same total stars.'
        : `${entries[0].stars > entries[1].stars ? userOne.login : userTwo.login} leads by ${Math.abs(entries[0].stars - entries[1].stars).toLocaleString()} stars.`;
      results.classList.remove('hidden');
    } catch (error) {
      status.textContent = error.status === 404
        ? 'One of those usernames could not be found. Check both names and retry.'
        : error.rateLimited
          ? 'GitHub rate limit reached. Wait before trying again.'
          : error.message || 'Comparison failed. Please try again.';
    } finally {
      button.disabled = false;
    }
  });
}