# Ranveer Singh Maurya — Portfolio

My personal developer portfolio — built with plain HTML, CSS, and JavaScript, and deployed on GitHub Pages.

**Live Site:** https://ranveersinghmaurya.github.io/ranveer-portfolio/

---

## About

I'm an undergraduate B.Tech student in Data Science and Analytics at IIIT Sonepat, interested in software development, AI/ML, and building practical projects. This portfolio showcases my background, skills, and projects.

---

## Built With

- **HTML5** — semantic structure
- **CSS3** — custom properties (CSS variables) for theming, Flexbox/Grid layouts, animations
- **Vanilla JavaScript** — no frameworks, no build tools
- [Font Awesome](https://fontawesome.com/) — icons (via CDN)
- [Google Fonts](https://fonts.google.com/) — Poppins & Inter

No Node.js, no bundler, no dependencies to install. Just open `index.html` in a browser.

---

## Features

- Responsive design (desktop, tablet, mobile)
- Light / dark theme toggle with `localStorage` persistence
- Animated typing role text in the hero section
- Scroll-reveal animations (Intersection Observer)
- Animated counters for stats and achievements
- Interactive project cards with hover effects
- Mobile hamburger navigation
- Copy-to-clipboard email button
- Back-to-top button
- Contact form via `mailto:` (no backend required)

---

## Project Structure

```
ranveer-portfolio/
│
├── index.html              # Main page — all sections
├── README.md
├── favicon.svg
│
├── css/
│   └── style.css           # All styling, theme variables, animations
│
├── js/
│   └── script.js           # All interactivity
│
└── assets/
    ├── images/
    │   └── profile.jpg     # Profile photo (add your own)
    │
    └── documents/
        └── resume.pdf      # Resume (add your own)
```

---

## Running Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/ranveersinghmaurya/ranveer-portfolio.git
   ```
2. Open `index.html` directly in a browser — no server or build step needed.

---

## Personalizing This Portfolio

| What to change | Where |
|---|---|
| Profile photo | Add image to `assets/images/`, update the `<img>` tag in the hero section of `index.html` |
| Resume | Add `resume.pdf` to `assets/documents/` |
| Personal details (name, email, phone, links) | Search and replace in `index.html` |
| Projects | Duplicate a `.project-card` block in the Projects section of `index.html` |
| Coding profile links | Update the `href="#"` placeholders in the Achievements section |
| Colors / theme | Edit the CSS variables at the top of `css/style.css` (`:root` and `[data-theme="dark"]`) |

---

## Contact Form Note

The contact form currently opens the visitor's email client with a pre-filled message via `mailto:` — no backend or message storage is involved. To connect a real backend instead, consider a form service like [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/), which can receive form submissions without you writing any server code.

---

## Deployment

This site is deployed via **GitHub Pages**, serving directly from the `main` branch root. Any push to `main` redeploys automatically within about a minute.

```bash
git add .
git commit -m "Update portfolio"
git push
```

---

## Contact

- **Email:** ranveer.kushwah117@gmail.com
- **GitHub:** [github.com/ranveersinghmaurya](https://github.com/ranveersinghmaurya)
- **LinkedIn:** [linkedin.com/in/ranveer-maurya-28402434a](https://linkedin.com/in/ranveer-maurya-28402434a/)

---

## License

This project is open for reference, but please don't copy the content (name, bio, projects) as your own. Feel free to use the structure/code as a learning resource.