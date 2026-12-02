// Dark/light theme toggle with localStorage persistence and icon synchronization.
(function (App) {
    'use strict';

    App.initTheme = function () {
        const themeToggle = document.getElementById('theme-toggle');
        if (!themeToggle) return;

        const themeIcon = themeToggle.querySelector('i');
        const storageKey = App.config.storageKeys.theme;

        function applyTheme(theme) {
            const isLight = theme === 'light';
            document.body.classList.toggle('light-theme', isLight);
            if (themeIcon) {
                themeIcon.classList.toggle('fa-sun', isLight);
                themeIcon.classList.toggle('fa-moon', !isLight);
            }
            themeToggle.setAttribute('aria-pressed', String(isLight));
        }

        const savedTheme = localStorage.getItem(storageKey);
        applyTheme(savedTheme === 'light' ? 'light' : 'dark');

        themeToggle.addEventListener('click', function () {
            const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
            applyTheme(nextTheme);
            localStorage.setItem(storageKey, nextTheme);
        });
    };
})(window.App = window.App || {});

