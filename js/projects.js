// Featured Projects renderer and category tab filter (hides empty category tabs).
(function (App) {
    'use strict';

    function createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-category', project.category);

        const imageWrap = document.createElement('div');
        imageWrap.className = 'project-image';
        const heroIcon = document.createElement('i');
        heroIcon.className = project.icon;
        heroIcon.setAttribute('aria-hidden', 'true');
        imageWrap.appendChild(heroIcon);
        card.appendChild(imageWrap);

        const content = document.createElement('div');
        content.className = 'project-content';

        const status = document.createElement('span');
        status.className = 'project-status status-completed';
        status.textContent = project.status;
        content.appendChild(status);

        const title = document.createElement('h3');
        title.className = 'project-title';
        title.textContent = project.title;
        content.appendChild(title);

        const description = document.createElement('p');
        description.className = 'project-description';
        description.textContent = project.description;
        content.appendChild(description);

        const techWrap = document.createElement('div');
        techWrap.className = 'project-tech';
        project.tech.forEach(function (techName) {
            const tag = document.createElement('span');
            tag.className = 'tech-tag';
            tag.textContent = techName;
            techWrap.appendChild(tag);
        });
        content.appendChild(techWrap);

        if (Array.isArray(project.features) && project.features.length > 0) {
            const featuresWrap = document.createElement('div');
            featuresWrap.className = 'project-features';

            const heading = document.createElement('h4');
            heading.textContent = 'Key Features:';
            featuresWrap.appendChild(heading);

            const list = document.createElement('ul');
            list.className = 'feature-list';
            project.features.forEach(function (feat) {
                const li = document.createElement('li');
                li.textContent = feat;
                list.appendChild(li);
            });
            featuresWrap.appendChild(list);
            content.appendChild(featuresWrap);
        }

        const linksWrap = document.createElement('div');
        linksWrap.className = 'project-links';

        const githubLink = document.createElement('a');
        githubLink.href = project.githubUrl;
        githubLink.target = '_blank';
        githubLink.rel = 'noopener noreferrer';
        githubLink.className = 'project-link';
        const ghIcon = document.createElement('i');
        ghIcon.className = 'fab fa-github';
        ghIcon.setAttribute('aria-hidden', 'true');
        githubLink.appendChild(ghIcon);
        githubLink.appendChild(document.createTextNode(' GitHub'));
        linksWrap.appendChild(githubLink);

        if (project.liveDemoUrl) {
            const demoLink = document.createElement('a');
            demoLink.href = project.liveDemoUrl;
            demoLink.target = '_blank';
            demoLink.rel = 'noopener noreferrer';
            demoLink.className = 'project-link';
            const demoIcon = document.createElement('i');
            demoIcon.className = 'fas fa-external-link-alt';
            demoIcon.setAttribute('aria-hidden', 'true');
            demoLink.appendChild(demoIcon);
            demoLink.appendChild(document.createTextNode(' Live Demo'));
            linksWrap.appendChild(demoLink);
        }

        content.appendChild(linksWrap);
        card.appendChild(content);
        return card;
    }

    function resetCardAnimations(cards) {
        if (!cards.length) return;

        if (typeof ScrollTrigger !== 'undefined' && typeof ScrollTrigger.getAll === 'function') {
            try {
                const cardSet = new Set(cards);
                ScrollTrigger.getAll().forEach(function (st) {
                    if (st && cardSet.has(st.trigger)) {
                        st.kill();
                    }
                });
            } catch (err) {
                // Ignore ScrollTrigger cleanup errors and fall back to inline style cleanup.
            }
        }

        if (typeof gsap !== 'undefined') {
            try {
                gsap.killTweensOf(cards);
                gsap.set(cards, { clearProps: 'opacity,transform,visibility' });
            } catch (err) {
                // Fall through to manual style reset below.
            }
        }

        cards.forEach(function (card) {
            card.style.opacity = '';
            card.style.transform = '';
            card.style.visibility = '';
        });
    }

    function showFilteredCards(visibleCards, hiddenCards) {
        resetCardAnimations(hiddenCards);
        hiddenCards.forEach(function (card) {
            card.style.display = 'none';
        });

        resetCardAnimations(visibleCards);
        visibleCards.forEach(function (card) {
            card.style.display = 'block';
        });

        const reducedMotion = typeof App.prefersReducedMotion === 'function' && App.prefersReducedMotion();

        if (!reducedMotion && visibleCards.length > 0 && typeof gsap !== 'undefined') {
            try {
                gsap.fromTo(
                    visibleCards,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        stagger: 0.06,
                        ease: 'power2.out',
                        overwrite: 'auto',
                        onComplete: function () {
                            gsap.set(this.targets(), { opacity: 1, clearProps: 'transform,visibility' });
                        },
                        onInterrupt: function () {
                            gsap.set(this.targets(), { opacity: 1, clearProps: 'transform,visibility' });
                        }
                    }
                );
            } catch (err) {
                visibleCards.forEach(function (card) {
                    card.style.opacity = '';
                    card.style.transform = '';
                    card.style.visibility = '';
                });
            }
        }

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

    App.initProjects = function () {
        const tabsContainer = document.getElementById('project-tabs');
        const gridEl = document.getElementById('featured-projects-grid');
        if (!tabsContainer || !gridEl || !App.data) return;

        gridEl.textContent = '';
        App.data.projects.forEach(function (project) {
            gridEl.appendChild(createProjectCard(project));
        });

        const projectCards = gridEl.querySelectorAll('.project-card');
        tabsContainer.textContent = '';

        App.data.projectTabs.forEach(function (tabInfo) {
            const hasMatch = tabInfo.category === 'all' || Array.from(projectCards).some(function (card) {
                return card.getAttribute('data-category') === tabInfo.category;
            });

            if (!hasMatch) return;

            const button = document.createElement('button');
            button.type = 'button';
            button.className = tabInfo.category === 'all' ? 'project-tab active' : 'project-tab';
            button.setAttribute('data-category', tabInfo.category);
            button.textContent = tabInfo.label;

            button.addEventListener('click', function () {
                const allTabs = tabsContainer.querySelectorAll('.project-tab');
                allTabs.forEach(function (t) {
                    t.classList.remove('active');
                });
                button.classList.add('active');

                const selected = button.getAttribute('data-category');
                const visibleCards = [];
                const hiddenCards = [];

                projectCards.forEach(function (card) {
                    const matches = selected === 'all' || card.getAttribute('data-category') === selected;
                    if (matches) {
                        visibleCards.push(card);
                    } else {
                        hiddenCards.push(card);
                    }
                });

                showFilteredCards(visibleCards, hiddenCards);
            });

            tabsContainer.appendChild(button);
        });
    };
})(window.App = window.App || {});

