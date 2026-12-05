// Latest on GitHub feed: fetches public repos, skips forks and featured repos, renders via textContent.
(function (App) {
    'use strict';

    App.initGitHub = async function () {
        const statusEl = document.getElementById('github-repos-status');
        const gridEl = document.getElementById('github-repos-grid');
        if (!statusEl || !gridEl || !App.config) return;

        const gh = App.config.github;
        const excluded = new Set(gh.excludedRepos.map(function (name) {
            return name.toLowerCase();
        }));
        const apiUrl = `https://api.github.com/users/${gh.username}/repos?sort=updated&per_page=${gh.perPage}`;

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error(`GitHub API returned ${response.status}`);
            }

            const repos = await response.json();
            const ownRepos = Array.isArray(repos)
                ? repos.filter(function (repo) {
                    return !repo.fork && !excluded.has((repo.name || '').toLowerCase());
                })
                : [];

            if (ownRepos.length === 0) {
                statusEl.textContent = 'All public non-fork repositories are featured above.';
                return;
            }

            statusEl.style.display = 'none';
            gridEl.textContent = '';

            ownRepos.forEach(function (repo) {
                const card = document.createElement('div');
                card.className = 'project-card';

                const content = document.createElement('div');
                content.className = 'project-content';

                const title = document.createElement('h3');
                title.className = 'project-title';
                title.textContent = repo.name || 'Untitled Repository';
                content.appendChild(title);

                const description = document.createElement('p');
                description.className = 'project-description';
                description.textContent = repo.description || 'No description provided.';
                content.appendChild(description);

                if (repo.language) {
                    const techWrap = document.createElement('div');
                    techWrap.className = 'project-tech';
                    const langTag = document.createElement('span');
                    langTag.className = 'tech-tag';
                    langTag.textContent = repo.language;
                    techWrap.appendChild(langTag);
                    content.appendChild(techWrap);
                }

                const linksWrap = document.createElement('div');
                linksWrap.className = 'project-links';

                const repoLink = document.createElement('a');
                repoLink.className = 'project-link';
                repoLink.href = repo.html_url;
                repoLink.target = '_blank';
                repoLink.rel = 'noopener noreferrer';

                const icon = document.createElement('i');
                icon.className = 'fab fa-github';
                icon.setAttribute('aria-hidden', 'true');
                repoLink.appendChild(icon);
                repoLink.appendChild(document.createTextNode(' View Repository'));

                linksWrap.appendChild(repoLink);
                content.appendChild(linksWrap);
                card.appendChild(content);
                gridEl.appendChild(card);
            });
        } catch (error) {
            statusEl.className = 'github-repos-status error';
            statusEl.textContent = 'Unable to load GitHub repositories right now. Visit github.com/mohameddhiaabidi3301 to view all repositories.';
        } finally {
            if (typeof App.refreshScrollTrigger === 'function') {
                App.refreshScrollTrigger();
            } else if (typeof ScrollTrigger !== 'undefined' && typeof ScrollTrigger.refresh === 'function') {
                try {
                    ScrollTrigger.refresh();
                } catch (err) {
                    // Ignore ScrollTrigger refresh failure.
                }
            }
        }
    };
})(window.App = window.App || {});

