Rana Muhammad Fahad — Portfolio Website

A personal portfolio website for Rana Muhammad Fahad, a Computer Science student (University of Gujrat) and Full Stack / Mobile / AI developer based in Lahore, Pakistan.

Live sections: Home, About, Skills, Education, Projects, Certifications, Services, and Contact.

Folder Structure

portfolio/
├── index.html            Main HTML file (all page markup)
├── css/
│   └── style.css         All styling (layout, colors, animations, responsive rules)
├── js/
│   └── script.js         Nav scroll behavior, typed-role effect, contact form,
│                          scroll reveals, particle background (Three.js)
├── assets/
│   └── profile-photo.jpg Profile photo used in the hero section
└── README.md              This file

Tech Used

HTML5 / CSS3 — semantic markup, CSS custom properties (variables), grid/flexbox layout
Vanilla JavaScript — no framework, no build step
GSAP + ScrollTrigger (via CDN, greensock.com/gsap) — scroll-based fade/slide reveal animations
Three.js (via CDN, threejs.org) — subtle animated particle background
Google Fonts — Space Grotesk (display) + Inter (body)

All third-party libraries are loaded from a CDN (cdnjs.cloudflare.com), so an internet connection is required for the animations/fonts to load.

How to Run Locally

No build tools or server required — it's a static site.

1. Unzip/download the portfolio folder.
2. Open index.html directly in any modern browser (double-click it, or right-click → Open With → your browser).

That's it. All styles and scripts are linked with relative paths (css/style.css, js/script.js, assets/profile-photo.jpg), so the folder structure must stay as-is for things to load correctly.

Deploying

Works on any static hosting provider — just upload the whole portfolio folder (keeping index.html at the root):

Netlify — drag and drop the folder into the Netlify dashboard, or connect a GitHub repo
GitHub Pages — push the folder to a repo and enable Pages on the main branch
Vercel — import the folder as a static project

Editing Content

Want to change text, sections, links — edit index.html
Want to change colors, fonts, spacing, layout — edit css/style.css
Want to change nav behavior, typing effect, form, animations — edit js/script.js
Want to change profile photo — replace assets/profile-photo.jpg (keep the same filename, or update the src in index.html)

Color theme

Colors are defined once as CSS variables at the top of css/style.css:

:root {
  --bg: #06090f;
  --cyan: #37e0f2;
  --blue: #4d7dff;
  --text: #eef3fb;
  --muted: #8993ab;
  ...
}

Change these values to re-theme the whole site.

Notes

The contact form (#contactForm) is front-end only right now — it shows a "message sent" confirmation but doesn't actually send an email. Wire it up to a service like Formspree (formspree.io) or a backend endpoint if you want real submissions.
Project cards currently show "Code available on request" instead of demo links — update the .proj-links block per project in index.html once live demo / GitHub repo links are ready.

Contact

Email: ranafahad00789@gmail.com
Phone: +92 346 6072649
LinkedIn: linkedin.com/in/faharana23
GitHub: github.com/RanaFahad007
