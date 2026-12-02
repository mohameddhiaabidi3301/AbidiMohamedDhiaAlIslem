// Interactive portfolio terminal widget (auto-opens on desktop >= 768px only).
(function (App) {
    'use strict';

    App.initTerminal = function () {
        const terminalContainer = document.querySelector('.terminal-container');
        const terminalClose = document.querySelector('.terminal-close');
        const terminalInput = document.querySelector('.terminal-input');
        const terminalOutput = document.querySelector('.terminal-output');
        const navToggle = document.querySelector('.nav-toggle');

        if (!terminalContainer || !terminalClose || !terminalInput || !terminalOutput) return;

        if (window.innerWidth >= App.config.breakpoints.desktopMin) {
            setTimeout(function () {
                terminalContainer.style.display = 'flex';
            }, 3000);
        }

        terminalClose.addEventListener('click', function () {
            terminalContainer.style.display = 'none';
        });

        function processCommand(command) {
            const key = command.toLowerCase();
            if (key === 'clear') {
                terminalOutput.textContent = '';
                return;
            }

            const responses = App.data.terminalResponses;
            const output = Object.prototype.hasOwnProperty.call(responses, key)
                ? responses[key]
                : `Command not found: ${command}. Type 'help' for available commands.`;

            const outputElement = document.createElement('p');
            outputElement.textContent = output;
            terminalOutput.appendChild(outputElement);
        }

        terminalInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                const command = terminalInput.value.trim();
                terminalInput.value = '';

                const commandElement = document.createElement('p');
                commandElement.textContent = `> ${command}`;
                terminalOutput.appendChild(commandElement);

                processCommand(command);
                terminalOutput.parentElement.scrollTop = terminalOutput.parentElement.scrollHeight;
            }
        });

        document.addEventListener('click', function (e) {
            if (window.innerWidth <= App.config.breakpoints.mobileMax &&
                !terminalContainer.contains(e.target) &&
                e.target !== navToggle) {
                terminalContainer.style.display = 'none';
            }
        });
    };
})(window.App = window.App || {});

