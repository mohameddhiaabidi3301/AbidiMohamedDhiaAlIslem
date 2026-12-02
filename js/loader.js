// Loading screen progress bar controller (~1s duration, respects reduced motion).
(function (App) {
    'use strict';

    App.initLoader = function () {
        const loadingScreen = document.getElementById('loading-screen');
        const loadingProgress = document.getElementById('loading-progress');
        if (!loadingScreen || !loadingProgress) return;

        if (App.prefersReducedMotion()) {
            loadingProgress.style.width = '100%';
            loadingScreen.style.display = 'none';
            return;
        }

        let progress = 0;
        const interval = setInterval(function () {
            progress += 25;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(function () {
                    loadingScreen.style.opacity = '0';
                    setTimeout(function () {
                        loadingScreen.style.display = 'none';
                    }, 300);
                }, 150);
            }
            loadingProgress.style.width = `${progress}%`;
        }, 140);
    };
})(window.App = window.App || {});

