// GSAP scroll reveal animations and animated statistics counters with suffix support.
(function (App) {
    'use strict';

    function clearInlineAnimationStyles(elements) {
        if (!elements || !elements.length) return;

        if (typeof gsap !== 'undefined') {
            try {
                gsap.set(elements, { clearProps: 'opacity,transform,visibility' });
            } catch (err) {
                // Fall through to manual style reset below.
            }
        }

        elements.forEach(function (el) {
            el.style.opacity = '';
            el.style.transform = '';
            el.style.visibility = '';
        });
    }

    App.ensureProjectCardsVisible = function () {
        const cards = Array.from(document.querySelectorAll('#featured-projects-grid .project-card'));
        clearInlineAnimationStyles(cards);
    };

    function ensureAllAnimatedElementsVisible() {
        const elements = Array.from(
            document.querySelectorAll('section, #featured-projects-grid .project-card, .experience-card, .skill-item')
        );
        clearInlineAnimationStyles(elements);
    }

    App.refreshScrollTrigger = function () {
        if (typeof ScrollTrigger !== 'undefined' && typeof ScrollTrigger.refresh === 'function') {
            try {
                ScrollTrigger.refresh();
            } catch (err) {
                ensureAllAnimatedElementsVisible();
            }
        }
    };

    App.initAnimations = function () {
        const reducedMotion = App.prefersReducedMotion();
        const statNumbers = document.querySelectorAll('.stat-number');
        let statsAnimated = false;

        function animateStats() {
            if (statsAnimated) return;
            statsAnimated = true;

            statNumbers.forEach(function (stat) {
                const target = parseInt(stat.getAttribute('data-target'), 10);
                const suffix = stat.getAttribute('data-suffix') || '';

                if (reducedMotion) {
                    stat.textContent = `${target}${suffix}`;
                    return;
                }

                const increment = Math.max(target / 50, 0.2);
                let current = 0;

                const timer = setInterval(function () {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    stat.textContent = `${Math.floor(current)}${suffix}`;
                }, 20);
            });
        }

        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            try {
                gsap.registerPlugin(ScrollTrigger);

                if (reducedMotion) {
                    ensureAllAnimatedElementsVisible();
                    animateStats();
                    return;
                }

                gsap.utils.toArray('section').forEach(function (section) {
                    gsap.from(section, {
                        opacity: 0,
                        y: 50,
                        duration: 1,
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 80%',
                            end: 'bottom 20%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                });

                gsap.utils.toArray('#featured-projects-grid .project-card').forEach(function (card) {
                    gsap.from(card, {
                        opacity: 0,
                        y: 30,
                        duration: 0.8,
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                });

                gsap.utils.toArray('.experience-card').forEach(function (card) {
                    gsap.from(card, {
                        opacity: 0,
                        y: 30,
                        duration: 0.8,
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                });

                gsap.utils.toArray('.skill-item').forEach(function (skill) {
                    gsap.from(skill, {
                        opacity: 0,
                        scale: 0.8,
                        duration: 0.6,
                        scrollTrigger: {
                            trigger: skill,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse'
                        }
                    });
                });

                ScrollTrigger.create({
                    trigger: '#about',
                    start: 'top 70%',
                    onEnter: animateStats
                });

                if (document.readyState === 'complete') {
                    App.refreshScrollTrigger();
                } else {
                    window.addEventListener('load', App.refreshScrollTrigger);
                }
            } catch (err) {
                ensureAllAnimatedElementsVisible();
                animateStats();
            }
        } else {
            ensureAllAnimatedElementsVisible();
            animateStats();
        }
    };
})(window.App = window.App || {});

