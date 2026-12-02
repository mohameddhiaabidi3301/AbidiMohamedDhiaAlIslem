// Technical Skills modal: renders skills from App.data.skills and handles open/close interactions.
(function (App) {
    'use strict';

    function renderSkillsGrid(gridEl) {
        if (!gridEl || !App.data || !Array.isArray(App.data.skills)) return;
        gridEl.textContent = '';

        App.data.skills.forEach(function (skill) {
            const item = document.createElement('div');
            item.className = 'skill-item-simple';

            const icon = document.createElement('i');
            icon.className = `${skill.icon} skill-icon-simple`;
            icon.setAttribute('aria-hidden', 'true');
            item.appendChild(icon);

            const name = document.createElement('div');
            name.className = 'skill-name-simple';
            name.textContent = skill.name;
            item.appendChild(name);

            const category = document.createElement('div');
            category.className = 'skill-level-simple';
            category.textContent = skill.category;
            item.appendChild(category);

            gridEl.appendChild(item);
        });
    }

    App.initSkillsModal = function () {
        const skillsModal = document.getElementById('skills-modal');
        const skillsNavLink = document.getElementById('skills-nav-link');
        const skillsModalClose = document.getElementById('skills-modal-close');
        const skillsGrid = document.getElementById('skills-grid');

        if (!skillsModal || !skillsNavLink || !skillsModalClose) return;

        renderSkillsGrid(skillsGrid);

        function openModal(e) {
            if (e) e.preventDefault();
            skillsModal.classList.add('active');
            skillsModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            skillsModalClose.focus();
        }

        function closeModal() {
            skillsModal.classList.remove('active');
            skillsModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = 'auto';
        }

        skillsNavLink.addEventListener('click', openModal);
        skillsModalClose.addEventListener('click', closeModal);

        skillsModal.addEventListener('click', function (e) {
            if (e.target === skillsModal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && skillsModal.classList.contains('active')) {
                closeModal();
            }
        });
    };
})(window.App = window.App || {});

