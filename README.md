# Agegnehu Eyob — Pure HTML5, CSS3 (Bootstrap 5) & JS Portfolio

Pure vanilla web edition of **Agegnehu Eyob's Full-Stack Developer & Solution Designer Portfolio**:

* **Zero build tools:** No React, Vite, Tailwind CSS, or Node.js runtime required to run
* **Light & Dark Theme Toggle:** Defaults to a crisp Porcelain Slate & Royal Cobalt Light Mode (`[data-bs-theme="light"]`) with a persistent Light/Dark toggle saved in `localStorage` (`[data-bs-theme="dark"]`)
* **Interactive Case Studies:** Filterable 6-project showcase covering solo builds and group projects with rich case-study modals and conditional Live Demo buttons
* **1-Page ATS Resume PDF:** Ready-to-download `resume.pdf` (including LXD Academy Ethiopia Solution Designer coursework) linked directly in the Hero and Closing Callout
* **Real Contact Flows:** 1-click Copy Email plus Formspree HTTP endpoint support and `mailto:` pre-filled launcher with message copy fallback
* **Responsive Mobile Scaling:** Tablet & mobile About card balancing, clean mobile background framing (`@media (max-width: 768px)`), and compact scroll-top button behavior near footer

---

## Folder Structure

```text
pure-html-css-portfolio/
├── index.html               <- Pure semantic HTML5 entry point
├── style.css                <- Root stylesheet mirror
├── script.js                <- Root JS mirror
├── resume.pdf               <- 1-page ATS-friendly PDF resume
├── hero_bg.jpg              <- Hero background photo
├── profile_photo.jpg        <- Profile portrait
├── favicon.png / .svg       <- Site icons
├── README.md                <- Quick-start overview (this file)
├── CUSTOMIZATION_GUIDE.md   <- Step-by-step manual covering every file & token
├── css/
│   └── style.css            <- Active CSS3 + Bootstrap 5 light/dark styles
├── js/
│   └── script.js            <- Theme toggle, case-study modal, filters, typewriter, resume tabs & contact logic
└── images/
    ├── hero_bg.jpg
    ├── profile_photo.jpg
    ├── project-chatgpt.jpg
    ├── project-ai-forum.jpg
    ├── project-hsezia.jpg
    ├── project-netflix.jpg
    ├── project-puppy.jpg
    ├── project-apple.jpg
    └── favicon.png / .svg
```

---

## Quick Start

* **Double-click `index.html`** to launch immediately in any browser, or
* **VS Code Live Server:** Right-click `index.html` -> **Open with Live Server**, or
* **Python Server:** Run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.

For full customization instructions (changing Light/Dark palette tokens, editing any of the 6 case studies, adding Live Demo links, setting Formspree delivery, or swapping `resume.pdf`), read **[`CUSTOMIZATION_GUIDE.md`](CUSTOMIZATION_GUIDE.md)**.
