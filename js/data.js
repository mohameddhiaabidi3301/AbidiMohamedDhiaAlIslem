// Portfolio content data: projects, filter tabs, skills, experience cards, and terminal responses.
(function (App) {
    'use strict';

    App.data = {
        projectTabs: [
            { category: 'all', label: 'All Projects' },
            { category: 'ai', label: 'AI & Security' },
            { category: 'web', label: 'Web & Apps' },
            { category: 'tools', label: 'Tools' }
        ],
        projects: [
            {
                title: 'LLM-based Network Anomaly Detection',
                category: 'ai',
                icon: 'fas fa-shield-halved',
                status: 'Completed',
                description: 'Fine-tuned Llama 2 on the CIC-IDS2017 dataset for network threat classification.',
                tech: ['Python', 'PyTorch', 'Llama 2', 'HuggingFace'],
                features: [
                    '92% accuracy, 15% above the baseline',
                    'Data pipeline cutting preprocessing time by 30%',
                    'Scalable LLM pipeline'
                ],
                githubUrl: 'https://github.com/mohameddhiaabidi3301/llm-network-anomaly-detection',
                liveDemoUrl: null
            },
            {
                title: 'Automated Security Analysis Agent',
                category: 'ai',
                icon: 'fas fa-robot',
                status: 'Completed',
                description: 'An agentic system that automates security analysis by combining Shodan and VirusTotal data.',
                tech: ['Python', 'LangChain', 'Shodan API', 'VirusTotal API'],
                features: [
                    '40% less manual analysis time',
                    'Automated threat enrichment',
                    'API integrations'
                ],
                githubUrl: 'https://github.com/mohameddhiaabidi3301/security-analysis-agent',
                liveDemoUrl: null
            },
            {
                title: 'VentureAI \u2014 AI Pitch Deck Evaluator',
                category: 'tools',
                icon: 'fas fa-file-lines',
                status: 'Completed',
                description: 'Client-side AI pitch deck evaluator powered by Google Gemini 1.5 Flash and PDF.js that scores Communication Clarity, Narrative & Storytelling, and Problem-Solution Fit.',
                tech: ['HTML5', 'CSS3', 'JavaScript', 'Gemini 1.5 Flash', 'PDF.js'],
                features: [
                    'PDF upload, text paste, and built-in sample decks (Airbnb, Uber, Buffer)',
                    'Demo mode without an API key and 3-dimensional /10 scoring',
                    'Narrative flow tracker and downloadable HTML report export'
                ],
                githubUrl: 'https://github.com/mohameddhiaabidi3301/pitch-deck-evaluator',
                liveDemoUrl: 'https://mohameddhiaabidi3301.github.io/pitch-deck-evaluator/'
            },
            {
                title: 'Weather App',
                category: 'web',
                icon: 'fas fa-cloud-sun',
                status: 'Completed',
                description: 'Full-stack Next.js and MongoDB weather application integrating OpenWeatherMap forecasts, interactive Leaflet maps, and YouTube Data API v3 location videos.',
                tech: ['Next.js 16', 'Tailwind CSS', 'MongoDB', 'OpenWeatherMap', 'Leaflet'],
                features: [
                    'Search by city, postal code, landmark, or geolocation with 5-day forecast',
                    'MongoDB + Mongoose CRUD weather records with Nominatim validation',
                    'Data export in JSON, CSV, XML, Markdown, and PDF formats'
                ],
                githubUrl: 'https://github.com/mohameddhiaabidi3301/weather-app',
                liveDemoUrl: null
            },
            {
                title: 'Sakan.tn',
                category: 'web',
                icon: 'fas fa-house',
                status: 'Completed',
                description: 'French-language Tunisian housing web app for tenants and landlords featuring verified listings, monthly cost tracking, map pins, and visit scheduling.',
                tech: ['HTML5', 'CSS3', 'JavaScript', 'Leaflet'],
                features: [
                    'Separate tenant and landlord spaces with demo accounts',
                    'Search filters, neighborhood map, favorites, and listing comparison',
                    'Visit scheduling, budget planner, and in-app messaging'
                ],
                githubUrl: 'https://github.com/mohameddhiaabidi3301/sakan-tn-app',
                liveDemoUrl: 'https://mohameddhiaabidi3301.github.io/sakan-tn-app/'
            },
            {
                title: 'JavaChess',
                category: 'tools',
                icon: 'fas fa-chess',
                status: 'Completed',
                description: 'Chess engine and Swing desktop GUI built in Java with magic bitboards, move generation, minimax search, and transposition tables.',
                tech: ['Java', 'Java Swing', 'Magic Bitboards', 'Minimax'],
                features: [
                    'Magic bitboard move generation and board evaluation',
                    'Minimax search with transposition tables and background thread',
                    'Interactive Swing GUI board with promotion handling and CLI options'
                ],
                githubUrl: 'https://github.com/mohameddhiaabidi3301/JavaChess',
                liveDemoUrl: null
            },
            {
                title: 'YE Quote Generator',
                category: 'web',
                icon: 'fas fa-quote-left',
                status: 'Completed',
                description: 'Interactive quote generator delivering random lines with era filtering and a live quote counter in a custom animated web UI.',
                tech: ['HTML5', 'CSS3', 'JavaScript'],
                features: [
                    'Era selector filtering across multiple albums',
                    'Live quote counter and wisdom points tracker',
                    'Responsive static layout hosted on GitHub Pages'
                ],
                githubUrl: 'https://github.com/mohameddhiaabidi3301/YEGen',
                liveDemoUrl: 'https://mohameddhiaabidi3301.github.io/YEGen/'
            }
        ],
        skills: [
            { name: 'PyTorch', category: 'AI & ML', icon: 'fas fa-fire' },
            { name: 'TensorFlow', category: 'AI & ML', icon: 'fas fa-brain' },
            { name: 'Scikit-learn', category: 'AI & ML', icon: 'fas fa-chart-bar' },
            { name: 'HuggingFace', category: 'AI & ML', icon: 'fas fa-robot' },
            { name: 'LangChain', category: 'Agentic & MLOps', icon: 'fas fa-link' },
            { name: 'MLflow', category: 'Agentic & MLOps', icon: 'fas fa-diagram-project' },
            { name: 'Docker', category: 'DevOps & Cloud', icon: 'fab fa-docker' },
            { name: 'Kubernetes', category: 'DevOps & Cloud', icon: 'fas fa-cubes' },
            { name: 'Git & CI/CD', category: 'DevOps & Cloud', icon: 'fab fa-git-alt' },
            { name: 'AWS / GCP', category: 'DevOps & Cloud', icon: 'fas fa-cloud' },
            { name: 'Python', category: 'Development', icon: 'fab fa-python' },
            { name: 'Linux & Bash', category: 'Development', icon: 'fab fa-linux' },
            { name: 'Node.js', category: 'Development', icon: 'fab fa-node-js' },
            { name: 'JavaScript', category: 'Development', icon: 'fab fa-js' },
            { name: 'REST APIs', category: 'Development', icon: 'fas fa-server' },
            { name: 'SQL / NoSQL', category: 'Development', icon: 'fas fa-database' },
            { name: 'Cisco CCNA', category: 'Networks & Security', icon: 'fas fa-network-wired' },
            { name: 'MPLS / BGP', category: 'Networks & Security', icon: 'fas fa-route' },
            { name: 'VPN & Firewalls', category: 'Networks & Security', icon: 'fas fa-shield-halved' },
            { name: 'IDS / IPS', category: 'Networks & Security', icon: 'fas fa-user-shield' }
        ],
        experience: [
            {
                role: 'Software Development Intern',
                period: 'Jul - Aug 2025',
                company: 'Tunisie Telecom',
                bullets: [
                    'Developed AI-integrated applications with +20% API performance improvement',
                    'Designed an MLOps pipeline for model deployment',
                    'Collaborated on scalable infrastructure design'
                ]
            },
            {
                role: 'Networks & Systems Intern',
                period: 'Mar - Jun 2024',
                company: 'Prologic Tunisia',
                bullets: [
                    'Managed Cisco network infrastructure across 3 sites',
                    'Implemented automated monitoring and security solutions, cutting incident response time by 35%'
                ]
            },
            {
                role: 'Network Security Intern',
                period: 'Feb - Mar 2023',
                company: 'CRDA Jendouba',
                bullets: [
                    'Deployed MPLS infrastructure for 4 sites',
                    'Configured 20+ Cisco routers and switches',
                    'Established secure VPN connections for remote branches with 40% network reliability improvement and zero configuration errors'
                ]
            },
            {
                role: 'Communication Manager',
                period: '2021 - 2023',
                company: 'UniThink Club',
                bullets: [
                    'Organized workshops on Generative AI & cybersecurity',
                    'Managed social media for 500+ students',
                    'Facilitated research collaborations between teams',
                    'Increased engagement by 40% through targeted workshops'
                ]
            }
        ],
        terminalResponses: {
            help: 'Available commands: about, projects, skills, experience, contact, clear',
            about: 'ABIDI MOHAMED DHIA AL ISLEM \u2014 Computer engineering student at ENICarthage specializing in Generative AI, cybersecurity, agentic tools, and network engineering. Languages: Arabic (native), English (C1), French (B2).',
            projects: '1. LLM-based Network Anomaly Detection | 2. Automated Security Analysis Agent | 3. VentureAI \u2014 AI Pitch Deck Evaluator | 4. Weather App (Next.js + MongoDB) | 5. Sakan.tn | 6. JavaChess | 7. YE Quote Generator.',
            skills: 'AI & ML: Python, PyTorch, TensorFlow, Scikit-learn, HuggingFace | Agentic & MLOps: LangChain, MLflow | DevOps & Cloud: Docker, Kubernetes, Git & CI/CD, AWS/GCP, Linux & Bash | Development: Node.js, JavaScript, REST APIs, SQL/NoSQL | Networks & Security: Cisco CCNA, MPLS/BGP, VPN & Firewalls, IDS/IPS.',
            experience: 'Software Development Intern @ Tunisie Telecom (Jul-Aug 2025, +20% API performance, MLOps) | Networks & Systems Intern @ Prologic Tunisia (Mar-Jun 2024, Cisco across 3 sites, -35% incident response) | Network Security Intern @ CRDA Jendouba (Feb-Mar 2023, MPLS 4 sites, 20+ Cisco devices, VPN) | Communication Manager @ UniThink Club (2021-2023, AI & cybersecurity workshops, 500+ students).',
            contact: 'Reach me through the contact form or via LinkedIn: https://www.linkedin.com/in/mohamed-dhia-abidi/'
        }
    };
})(window.App = window.App || {});

