// Application configuration: EmailJS credentials, GitHub feed settings, and shared constants.
(function (App) {
    'use strict';

    App.config = {
        emailjs: {
            serviceId: 'service_h0ci5ph',
            templateId: 'template_14pbe6z',
            publicKey: 'i3dKA_Pt424zz0YME',
            fallbackEmail: 'mohameddhiaislamabidi@gmail.com'
        },
        github: {
            username: 'mohameddhiaabidi3301',
            perPage: 12,
            excludedRepos: [
                'llm-network-anomaly-detection',
                'security-analysis-agent',
                'pitch-deck-evaluator',
                'weather-app',
                'sakan-tn-app',
                'javachess',
                'yegen'
            ]
        },
        storageKeys: {
            theme: 'portfolio-theme'
        },
        breakpoints: {
            desktopMin: 768,
            mobileMax: 767
        },
        heroFallbackSvg:
            'data:image/svg+xml;utf8,' +
            encodeURIComponent(
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">' +
                '<defs><radialGradient id="g" cx="50%" cy="50%" r="50%">' +
                '<stop offset="0%" stop-color="#0099ff" stop-opacity="0.35"/>' +
                '<stop offset="100%" stop-color="#003366" stop-opacity="0.05"/>' +
                '</radialGradient></defs>' +
                '<circle cx="120" cy="120" r="110" fill="url(#g)" stroke="#0099ff" stroke-width="2"/>' +
                '<text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" ' +
                'fill="#66ccff" font-family="sans-serif" font-size="52" font-weight="bold">MDA</text>' +
                '</svg>'
            )
    };

    App.prefersReducedMotion = function () {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    };
})(window.App = window.App || {});

