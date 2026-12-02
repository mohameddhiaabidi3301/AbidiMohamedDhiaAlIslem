// GSAP scroll reveal animations and animated statistics counters with suffix support.
(function (App) {
    'use strict';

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
            gsap.registerPlugin(ScrollTrigger);

            if (reducedMotion) {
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
        } else {
            animateStats();
        }
    };
})(window.App = window.App || {});

