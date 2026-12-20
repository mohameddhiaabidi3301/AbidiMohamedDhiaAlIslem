// Contact form validation and EmailJS delivery handler.
(function (App) {
    'use strict';

    App.initContact = function () {
        const form = document.getElementById('contact-form');
        const status = document.getElementById('status');
        const button = document.getElementById('send-btn');
        if (!form || !status || !button) return;

        const cfg = App.config.emailjs;
        if (typeof emailjs !== 'undefined') {
            emailjs.init(cfg.publicKey);
        }

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const nameField = form.name;
            const emailField = form.email;
            const messageField = form.message;
            const name = nameField.value.trim();
            const email = emailField.value.trim();
            const message = messageField.value.trim();

            if (!name || !email || !message) {
                status.textContent = 'Please fill in all fields (Name, Email, and Message).';
                status.className = 'form-message error';
                if (!name) {
                    nameField.focus();
                } else if (!email) {
                    emailField.focus();
                } else {
                    messageField.focus();
                }
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                status.textContent = 'Please enter a valid email address.';
                status.className = 'form-message error';
                emailField.focus();
                return;
            }

            if (typeof emailjs === 'undefined') {
                status.textContent = 'Failed to send message. Please try again or contact me directly at mohameddhiaislamabidi@gmail.com';
                status.className = 'form-message error';
                return;
            }

            status.textContent = 'Sending...';
            status.className = 'form-message';
            status.style.display = 'block';
            button.disabled = true;

            emailjs.send(cfg.serviceId, cfg.templateId, {
                from_name: name,
                from_email: email,
                message: message,
                time: new Date().toLocaleString()
            }, cfg.publicKey)
                .then(function () {
                    status.textContent = 'Message sent successfully! Thank you for reaching out.';
                    status.className = 'form-message success';
                    button.disabled = false;
                    form.reset();
                    alert('Message sent successfully! Thank you for reaching out.');
                })
                .catch(function (error) {
                    status.textContent = 'Failed to send message. Please try again or contact me directly at mohameddhiaislamabidi@gmail.com';
                    status.className = 'form-message error';
                    button.disabled = false;
                    console.log('EmailJS Error:', error);
                });
        });
    };
})(window.App = window.App || {});

