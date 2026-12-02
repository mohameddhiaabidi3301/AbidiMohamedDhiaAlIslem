// Application entry point: renders experience cards, wires image fallback, and initializes modules.
(function (App) {
    'use strict';

    function initHeroImageFallback() {
        const heroImg = document.getElementById('hero-profile-img');
        if (!heroImg) return;

        function applyFallback() {
            if (heroImg.dataset.fallbackApplied === 'true') return;
            heroImg.dataset.fallbackApplied = 'true';
            heroImg.src = App.config.heroFallbackSvg;
        }

        heroImg.addEventListener('error', applyFallback);
        if (heroImg.complete && heroImg.naturalWidth === 0) {
            applyFallback();
        }
    }

    function renderExperience() {
        const gridEl = document.getElementById('experience-grid');
        if (!gridEl || !App.data || !Array.isArray(App.data.experience)) return;

        gridEl.textContent = '';

        App.data.experience.forEach(function (entry) {
            const card = document.createElement('div');
            card.className = 'experience-card';

            const header = document.createElement('div');
            header.className = 'experience-header';

            const role = document.createElement('h3');
            role.className = 'experience-role';
            role.textContent = entry.role;
            header.appendChild(role);

            const period = document.createElement('span');
            period.className = 'experience-period';
            period.textContent = entry.period;
            header.appendChild(period);

            card.appendChild(header);

            const company = document.createElement('div');
            company.className = 'experience-company';
            company.textContent = entry.company;
            card.appendChild(company);

            if (Array.isArray(entry.bullets) && entry.bullets.length > 0) {
                const list = document.createElement('ul');
                list.className = 'experience-details';
                entry.bullets.forEach(function (bullet) {
                    const li = document.createElement('li');
                    li.textContent = bullet;
                    list.appendChild(li);
                });
                card.appendChild(list);
            }

            gridEl.appendChild(card);
        });
    }

    function init() {
        initHeroImageFallback();
        App.initTheme();
        App.initLoader();
        App.initBackground();
        App.initNavigation();
        App.initSkillsModal();
        App.initProjects();
        renderExperience();
        App.initGitHub();
        App.initTerminal();
        App.initContact();
        App.initAnimations();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})(window.App = window.App || {});

