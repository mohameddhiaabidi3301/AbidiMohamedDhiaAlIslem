// Three.js 3D background particle field and hero floating particles (reduced-motion aware).
(function (App) {
    'use strict';

    function initThreeBackground(reducedMotion) {
        const canvas = document.getElementById('background-canvas');
        if (!canvas || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 1500;
        const posArray = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 10;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.005,
            color: new THREE.Color(0x0066cc),
            transparent: true,
            opacity: 0.6
        });

        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);
        camera.position.z = 2;

        function animate() {
            if (reducedMotion) {
                renderer.render(scene, camera);
                return;
            }
            requestAnimationFrame(animate);
            particlesMesh.rotation.x += 0.0003;
            particlesMesh.rotation.y += 0.0005;
            renderer.render(scene, camera);
        }

        animate();

        window.addEventListener('resize', function () {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            if (reducedMotion) {
                renderer.render(scene, camera);
            }
        });
    }

    function initBodyParticles(reducedMotion) {
        if (reducedMotion) return;
        const particlesContainer = document.getElementById('body-particles');
        if (!particlesContainer) return;

        const particlesCount = 15;
        for (let i = 0; i < particlesCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('body-particle');

            const angle = Math.random() * Math.PI * 2;
            const distance = 120 + Math.random() * 80;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            particle.style.left = `calc(50% + ${x}px)`;
            particle.style.top = `calc(50% + ${y}px)`;
            particle.style.animationDelay = `${Math.random() * 5}s`;
            particle.style.animationDuration = `${8 + Math.random() * 4}s`;

            particlesContainer.appendChild(particle);
        }
    }

    App.initBackground = function () {
        const reducedMotion = App.prefersReducedMotion();
        initThreeBackground(reducedMotion);
        initBodyParticles(reducedMotion);
    };
})(window.App = window.App || {});

