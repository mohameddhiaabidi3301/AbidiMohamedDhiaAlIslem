// Navigation bar scroll state, mobile drawer toggle, smooth anchor scrolling, and back-to-top button.
(function (App) {
    'use strict';

    App.initNavigation = function () {
        const navbar = document.getElementById('navbar');
        const navToggle = document.querySelector('.nav-toggle');
        const navLinksContainer = document.querySelector('.nav-links');
        const navLinks = document.querySelectorAll('.nav-link');
        const backToTopButton = document.getElementById('back-to-top');

        if (navToggle && navLinksContainer) {
            navToggle.addEventListener('click', function () {
                const isOpen = navLinksContainer.classList.toggle('active');
                navToggle.setAttribute('aria-expanded', String(isOpen));
            });
        }

        navLinks.forEach(function (link) {
            link.addEventListener('click', function (e) {
                if (navLinksContainer && navToggle) {
                    navLinksContainer.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                }

                const href = link.getAttribute('href');
                if (href && href.startsWith('#') && href !== '#skills' && href.length > 1) {
                    const targetEl = document.querySelector(href);
                    if (targetEl) {
                        e.preventDefault();
                        targetEl.scrollIntoView({
                            behavior: App.prefersReducedMotion() ? 'auto' : 'smooth'
                        });
                    }
                }
            });
        });

        window.addEventListener('scroll', function () {
            if (navbar) {
                navbar.classList.toggle('scrolled', window.pageYOffset > 50);
            }
            if (backToTopButton) {
                backToTopButton.classList.toggle('visible', window.pageYOffset > 300);
            }
        });

        if (backToTopButton) {
            backToTopButton.addEventListener('click', function () {
                window.scrollTo({
                    top: 0,
                    behavior: App.prefersReducedMotion() ? 'auto' : 'smooth'
                });
            });
        }
    };
})(window.App = window.App || {});

