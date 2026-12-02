# Mohamed Dhia Al Islem Abidi — AI & Cybersecurity Portfolio

Personal portfolio website built for the Web Development Intern challenge, showcasing projects, experience, and technical skills across Generative AI, cybersecurity, agentic systems, MLOps, and network engineering.

## Live Demo

- **Live Website:** [https://mohameddhiaabidi3301.github.io/AbidiMohamedDhiaAlIslem/](https://mohameddhiaabidi3301.github.io/AbidiMohamedDhiaAlIslem/)

## Technologies Used

- **HTML5** — Semantic markup and accessible landmarks
- **CSS3** — Modular stylesheets for dark/light themes, responsive Grid/Flexbox layouts, animations, and `prefers-reduced-motion` support
- **JavaScript (ES6+)** — Modular vanilla JS with DOM rendering via `createElement`/`textContent`, interactive tabs, skills modal, terminal widget, theme persistence, form validation, and async API fetching
- **Three.js** — Interactive 3D particle background
- **GSAP & ScrollTrigger** — Scroll-triggered section and card reveal animations
- **EmailJS** — Client-side contact form delivery with validation and status feedback
- **GitHub REST API** — Dynamic "Latest on GitHub" non-fork repository showcase

## Features

- Responsive layout across mobile (`375px`), tablet (`768px`), and desktop (`1280px`) viewports
- Dark mode (default) and Light mode toggle with `localStorage` persistence
- Interactive project category filter tabs (`All Projects`, `AI & Security`, `Web & Apps`, `Tools`) showcasing 7 featured projects (`llm-network-anomaly-detection`, `security-analysis-agent`, `pitch-deck-evaluator`, `weather-app`, `sakan-tn-app`, `JavaChess`, `YEGen`)
- Dynamic **Latest on GitHub** repository feed (skipping forks and already-featured projects) with loading and error states
- Dedicated **Experience & Activities** section highlighting internships (2023–2025) and UniThink Club leadership (2021–2023)
- Interactive **Technical Skills** modal and **Terminal** widget (`about`, `projects`, `skills`, `experience`, `contact`, `clear`)
- Contact form with client-side validation, EmailJS integration, and success/error feedback
- Accessibility support including keyboard focus indicators, descriptive `alt` attributes, ARIA attributes, and `prefers-reduced-motion` handling

## Project Structure

```text
/
├── index.html
├── README.md
├── .gitignore
├── assets/
│   └── images/
│       └── profile.png
├── css/
│   ├── base.css
│   ├── themes.css
│   ├── components.css
│   ├── sections.css
│   └── responsive.css
└── js/
    ├── config.js
    ├── data.js
    ├── loader.js
    ├── theme.js
    ├── background.js
    ├── animations.js
    ├── navigation.js
    ├── skills-modal.js
    ├── projects.js
    ├── github.js
    ├── terminal.js
    ├── contact.js
    └── main.js
```

## Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/mohameddhiaabidi3301/AbidiMohamedDhiaAlIslem.git
   cd AbidiMohamedDhiaAlIslem
   ```
2. Open `index.html` directly in your browser, or serve the directory locally:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8000
   ```

## Screenshots

<!-- Add desktop and mobile screenshots here once captured -->
*Screenshots coming soon (desktop dark/light mode and mobile responsive views).*

## Author

**Mohamed Dhia Al Islem Abidi**
- GitHub: [mohameddhiaabidi3301](https://github.com/mohameddhiaabidi3301)
- LinkedIn: [mohamed-dhia-abidi](https://www.linkedin.com/in/mohamed-dhia-abidi/)
