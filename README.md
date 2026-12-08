# Agegnehu Eyob - Pure HTML5, CSS3 & JavaScript Portfolio

Welcome to the pure vanilla web edition of **Agegnehu Eyob's Full-Stack Developer & Software Engineer Portfolio**.

This version is completely decoupled from React, Node.js, and build pipelines:
* **Zero build tools:** No `npm`, `vite`, `webpack`, or Node.js runtime required
* **Zero Tailwind CSS:** Powered by pure modern CSS3 and Bootstrap 5
* **Immediate offline execution:** Double-click `index.html` on any device to open instantly
* **Human-readable code:** Clean 2-space indentation with distinct section comment dividers

---

## 📁 File & Folder Structure

```text
pure-html-css-portfolio/
│
├── index.html               <- Pure semantic HTML5 markup (cleanly structured & indented)
├── style.css                <- Pure CSS3 stylesheet (variables, responsive design, animations)
├── script.js                <- Vanilla JavaScript (typewriter, counter, resume tabs, modal)
├── standalone.html          <- All-in-one single HTML file with inline CSS/JS for instant sharing
├── profile_photo.jpg        <- Profile photo asset
├── favicon.svg              <- Vector website favicon
├── favicon.png              <- Standard fallback icon
├── README.md                <- Quick-start guide (this file)
├── CUSTOMIZATION_GUIDE.md   <- Master step-by-step customization manual
├── css/
│   └── style.css            <- CSS mirror in subfolder
├── js/
│   └── script.js            <- JS mirror in subfolder
└── assets/
    └── profile_photo.jpg    <- Image mirror in subfolder
```

---

## 🚀 How to Run Locally

### Method 1: Double-Click (Zero Setup Required)
Open this folder in your file explorer and double-click `index.html`. It will launch immediately in your preferred web browser (Chrome, Edge, Safari, Firefox).

### Method 2: VS Code Live Server
1. Open this folder in **VS Code**.
2. Right-click `index.html` and click **"Open with Live Server"**.
3. Your browser will open `http://127.0.0.1:5500/index.html` with instant live reload as you make edits.

### Method 3: Python Local Server
Run in your terminal:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

---

## 🛠️ Complete Customization Manual

For exhaustive, section-by-section instructions covering **every single component, title, color variable, and JavaScript animation**, open:

👉 **[`CUSTOMIZATION_GUIDE.md`](CUSTOMIZATION_GUIDE.md)**

### Quick Reference:
1. **Change Colors:** Modify `--accent-color` and `--accent-hover` at the top of `style.css`.
2. **Change Personal Info & Bio:** Edit your name, titles, and paragraphs in `index.html`.
3. **Change Typewriter Titles:** Edit the `roles` array in `script.js` (around line 125).
4. **Change "My Journey" Numbers:** Update `data-target="15"` in `index.html` (the count-up animation reads this attribute automatically).
5. **Change Profile Photo:** Replace `profile_photo.jpg` with your own picture.
6. **Switch Resume Tabs:** The 4 panes (`Experience`, `Education`, `Soft Skills`, `Languages`) are fully interactive and styled in `index.html` and `script.js`.
7. **Projects & Modal:** Update the project markup in `index.html` and the metadata in the `projects` array at the top of `script.js`.

---

## 🌐 Free 1-Click Web Hosting

You can publish this entire website for free in under 60 seconds:

* **GitHub Pages:** Create a repository at [GitHub](https://github.com), upload this folder's contents, and enable GitHub Pages under **Settings -> Pages**.
* **Netlify Drop:** Drag and drop this folder directly into [app.netlify.com/drop](https://app.netlify.com/drop) for instant deployment with a free HTTPS URL.
* **Vercel:** Import your GitHub repo or run `npx vercel` inside this folder.
# my-portfolio
