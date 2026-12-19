// ---------- Easy-to-Edit Site Configuration ----------
const SITE_CONFIG = {
    // Direct email delivery via FormSubmit AJAX (first submission triggers one-time verification link to your Gmail)
    directEmailEndpoint: "https://formsubmit.co/ajax/agegnehueyob@gmail.com",
    contactEmail: "agegnehueyob@gmail.com",
    themeStorageKey: "portfolio_theme",
    resumeFilename: "Agegnehu_Eyob_Resume.pdf",
    typedRoles: [
        "Full Stack Developer",
        "Solution Designer",
        "Computer Engineer",
    ],
};

const DIRECT_EMAIL_ENDPOINT = SITE_CONFIG.directEmailEndpoint;
const CONTACT_EMAIL = SITE_CONFIG.contactEmail;
const THEME_KEY = SITE_CONFIG.themeStorageKey;

// ---------- Helpers ----------
const $ = (id) => document.getElementById(id);
const $$ = (selector) => document.querySelectorAll(selector);

// ---------- 0. Light / Dark Theme Toggle ----------
function applyTheme(theme) {
    const activeTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-bs-theme", activeTheme);
    try {
        window.localStorage.setItem(THEME_KEY, activeTheme);
    } catch {
        // Storage unavailable
    }

    const isLight = activeTheme === "light";
    $$(".theme-toggle-btn").forEach((btn) => {
        const icon = btn.querySelector("i");
        const label = btn.querySelector("span");
        if (icon) {
            icon.className = isLight
                ? "bi bi-moon-stars-fill"
                : "bi bi-sun-fill";
        }
        if (label) {
            if (btn.hasAttribute("data-drawer-theme")) {
                label.textContent = isLight
                    ? "Switch to Dark Mode"
                    : "Switch to Light Mode";
            } else {
                label.textContent = isLight ? "Dark" : "Light";
            }
        }
        btn.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme",
        );
    });
}

const initialTheme = (() => {
    try {
        const saved = window.localStorage.getItem(THEME_KEY);
        if (saved === "light" || saved === "dark") return saved;
    } catch {
        // Storage unavailable
    }
    return "light";
})();
applyTheme(initialTheme);

$$(".theme-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-bs-theme");
        applyTheme(current === "light" ? "dark" : "light");
    });
});

// ---------- Projects Case-Study Data ----------
const projects = [
    {
        id: "ai-forum",
        title: "AI-Powered Evangadi Forum",
        category: "Full-Stack AI",
        filterGroup: "fullstack",
        roleType: "Group Project",
        status: "Completed",
        image: "./images/project-ai-forum.jpg",
        description:
            "An intelligent full-stack discussion platform built for the Evangadi Tech Cohort, combining structured developer Q&A threads with Google Gemini automated vector embeddings, semantic search, an AI question draft coach, and an answer relevance evaluator.",
        architecture:
            "React frontend paired with Express REST APIs, MySQL persistence, Google Gemini vector embeddings, Course RAG PDF document streaming, and Multer avatar storage.",
        contribution:
            "Built the Gemini AI Question Draft Coach, secure Course RAG PDF streaming with inline preview, and user profile controls with password updates and cropped avatar uploads.",
        tags: ["React", "Node.js", "Express", "MySQL", "Gemini AI / RAG"],
        demoUrl: "https://ai-powered-evangadi-forum-app.netlify.app/",
        codeUrl: "https://github.com/Sunny-sunny37/Group_Evangadi_Forum",
    },
    {
        id: "chatgpt-clone",
        title: "ChatGPT Clone",
        category: "Full-Stack AI",
        filterGroup: "fullstack",
        roleType: "Solo Build",
        status: "Completed",
        image: "./images/project-chatgpt.jpg",
        description:
            "A full-stack AI-powered chatbot application inspired by ChatGPT, allowing users to chat with an AI assistant, start new conversations, and access their chat history without creating an account.",
        architecture:
            "React conversational workspace backed by Node.js/Express AI endpoints and account-free session persistence for instant multi-turn chat history.",
        contribution:
            "Sole developer building the chat workspace UI, account-free session history sidebar, markdown rendering, and backend AI API proxy.",
        tags: ["React", "Node.js", "Express", "AI API", "CSS3"],
        demoUrl: "https://chatgpt-clone-project-demo.vercel.app/",
        codeUrl: "https://github.com/agegnehueyob/chatgpt-clone",
    },
    {
        id: "hsezia-website",
        title: "HSEZIA Recruitment & Allocation System",
        category: "Full-Stack Web",
        filterGroup: "fullstack",
        roleType: "Solo Build",
        status: "In Progress",
        image: "./images/project-hsezia.jpg",
        description:
            "Solo full-stack recruitment, allocation, and post-allocation tracking system connecting job seekers with the HSEZIA grading center and its member companies, secured with Better Auth and Fayda API verification.",
        architecture:
            "Responsive React and Node.js/MySQL platform featuring Better Auth (RBAC and session control), Fayda API identity integration, job-seeker accounts, a CV builder, vacancy applications, and allocation tracking.",
        contribution:
            "Sole developer implementing Better Auth (RBAC, session management), Fayda API verification, candidate onboarding, the CV builder, vacancy workflows, and live allocation tracking APIs.",
        tags: ["React", "Node.js", "MySQL", "Better Auth", "Fayda API"],
        demoUrl: "",
        codeUrl: "",
    },
    {
        id: "netflix-clone",
        title: "Netflix Clone",
        category: "Frontend",
        filterGroup: "frontend",
        roleType: "Group Project",
        status: "Completed",
        image: "./images/project-netflix.jpg",
        description:
            "Netflix-inspired streaming UI built with React. Fetches trending, popular, and top-rated movies and shows from the TMDB API, with a hero banner, category rows, and trailers.",
        architecture:
            "React component architecture consuming TMDB API endpoints to render a dynamic hero banner, categorized movie and show rows, and trailer modal playback.",
        contribution:
            "Implemented Hero Banner data fetching (Task T-10) to retrieve Netflix Originals from the TMDB API on component mount, randomly select a featured title, and manage showcase state.",
        tags: ["React", "JS", "CSS3", "TMDB API"],
        demoUrl: "https://netflix-clone-project-demo.vercel.app/",
        codeUrl: "https://github.com/selamkebu/netflix-clone-project",
    },
    {
        id: "apple-landing-clone",
        title: "Classic Apple Landing Page Clone",
        category: "Frontend",
        filterGroup: "frontend",
        roleType: "Solo Build",
        status: "Completed",
        image: "./images/project-apple.jpg",
        description:
            "Clean recreation of Apple’s classic product landing showcase focused on layout precision, responsive navigation, and typographic rhythm.",
        architecture:
            "Built with semantic HTML5, modular CSS3 sections, and Bootstrap 5 responsive breakpoints to mirror desktop and mobile product bands.",
        contribution:
            "Designed and coded the complete responsive layout, navigation structure, and section typography from scratch.",
        tags: ["HTML5", "CSS3", "Bootstrap 5"],
        demoUrl: "https://apple-landing-page-clone-three.vercel.app/",
        codeUrl: "https://github.com/agegnehueyob/apple-landing-page-clone",
    },
    {
        id: "puppy-lovers",
        title: "Puppy Lovers Page",
        category: "Frontend",
        filterGroup: "frontend",
        roleType: "Solo Build",
        status: "Completed",
        image: "./images/project-puppy.jpg",
        description:
            "Responsive multi-section puppy showcase page featuring a full-width hero banner, balanced photo gallery cards, and clean CSS layout structure.",
        architecture:
            "Built with semantic HTML5 and modular CSS3 media queries using responsive flexbox and grid layouts across desktop, tablet, and mobile viewports.",
        contribution:
            "Sole developer designing and coding the header banner, hero visual framing, responsive puppy gallery rows, and footer styling from scratch.",
        tags: ["HTML5", "CSS3"],
        demoUrl: "https://puppy-lovers-page-9h3t.netlify.app/",
        codeUrl: "https://github.com/agegnehueyob/puppy-lovers",
    },
];

// Inject "Demo" button on project cards automatically whenever demoUrl is populated
$$(".portfolio-item").forEach((card) => {
    const id = card.getAttribute("data-id");
    const project = projects.find((p) => p.id === id);
    const actions = card.querySelector(".project-action-links");
    const githubBtn = actions?.querySelector("a.btn-code");
    if (
        project?.demoUrl &&
        actions &&
        githubBtn &&
        !actions.querySelector(".project-card-demo-link")
    ) {
        const demoLink = document.createElement("a");
        demoLink.href = project.demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noreferrer";
        demoLink.className =
            "btn-code rounded-pill d-inline-flex align-items-center justify-content-center gap-1 project-card-demo-link";
        demoLink.innerHTML = '<i class="bi bi-box-arrow-up-right"></i> Demo';
        actions.insertBefore(demoLink, githubBtn);
    }
});

// Clamp overflowing project card descriptions to 3 lines with inline "... Read More"
function fitProjectCardDescriptions() {
    $$(".portfolio-card-desc").forEach((el) => {
        const card = el.closest(".portfolio-item");
        if (!card || card.classList.contains("d-none") || el.clientWidth === 0)
            return;

        if (!el.dataset.fullText) {
            el.dataset.fullText = el.textContent.trim().replace(/\s+/g, " ");
        }
        const fullText = el.dataset.fullText;

        const style = window.getComputedStyle(el);
        const fontSize = parseFloat(style.fontSize) || 16;
        const rawLineHeight = parseFloat(style.lineHeight);
        const lineHeight = Number.isFinite(rawLineHeight)
            ? rawLineHeight
            : fontSize * 1.6;
        const maxHeight = Math.round(lineHeight * 3 + 3);

        el.style.minHeight = "0";
        el.textContent = fullText;
        if (el.scrollHeight <= maxHeight) {
            el.style.minHeight = "";
            return;
        }

        const words = fullText.split(/\s+/);
        const readMoreLabel = document.createElement("button");
        readMoreLabel.type = "button";
        readMoreLabel.className = "project-read-more-btn";
        readMoreLabel.setAttribute("aria-label", "Read full project overview");
        readMoreLabel.textContent = "Read More";

        let lo = 1;
        let hi = words.length;
        let best = 1;

        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            el.textContent = `${words.slice(0, mid).join(" ")}... `;
            el.appendChild(readMoreLabel);
            if (el.scrollHeight <= maxHeight) {
                best = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }

        const cleanPrefix = words
            .slice(0, best)
            .join(" ")
            .replace(/[.,;:!?—-]+$/, "");
        el.textContent = `${cleanPrefix}... `;
        el.appendChild(readMoreLabel);
        el.style.minHeight = "";
    });
}

fitProjectCardDescriptions();
if (document.fonts?.ready) {
    document.fonts.ready.then(() => fitProjectCardDescriptions());
}
let cardResizeTimer = null;
window.addEventListener("resize", () => {
    if (cardResizeTimer) clearTimeout(cardResizeTimer);
    cardResizeTimer = setTimeout(fitProjectCardDescriptions, 80);
});

// ---------- 1. Scroll: header, back-to-top button, deterministic nav highlight ----------
const header = document.querySelector("header");
const footer = document.querySelector("footer");
const scrollTopBtn = document.querySelector(".scroll-top");
const navLinks = $$(".navmenu a[href^='#'], .mobile-nav-drawer a[href^='#']");
const scrollSectionIds = [
    "hero",
    "about",
    "services",
    "skills",
    "projects",
    "resume",
    "standards",
    "contact",
];

function updateActiveNav(scrollY) {
    let activeId = "hero";
    for (const id of scrollSectionIds) {
        const el = $(id);
        if (el && scrollY >= el.offsetTop - 130) {
            if (id === "services") activeId = "about";
            else if (id === "standards") activeId = "resume";
            else activeId = id;
        }
    }
    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + activeId,
        );
    });
}

function onScroll() {
    const y =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        0;
    const nearFooter =
        footer && footer.getBoundingClientRect().top < window.innerHeight - 60;

    header?.classList.toggle("scrolled", y > 30);
    scrollTopBtn?.classList.toggle("active", y > 220 && !nearFooter);
    updateActiveNav(y);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function scrollToTop(e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
}
scrollTopBtn?.addEventListener("click", scrollToTop);
$$(".footer-back-to-top").forEach((el) =>
    el.addEventListener("click", scrollToTop),
);

// ---------- 2. Mobile drawer ----------
const drawer = document.querySelector(".mobile-nav-drawer");
const overlay = document.querySelector(".mobile-nav-overlay");
const mobileToggleBtn = document.querySelector(".mobile-nav-toggle");

function setDrawer(open) {
    const isOpen = Boolean(open);
    drawer?.classList.toggle("active", isOpen);
    overlay?.classList.toggle("active", isOpen);
    drawer?.setAttribute("aria-hidden", String(!isOpen));
    mobileToggleBtn?.classList.toggle("is-open", isOpen);
    mobileToggleBtn?.setAttribute("aria-expanded", String(isOpen));
    mobileToggleBtn?.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    if (mobileToggleBtn) {
        mobileToggleBtn.classList.toggle("bi-list", !isOpen);
        mobileToggleBtn.classList.toggle("bi-x-lg", isOpen);
    }
    document.body.style.overflow = isOpen ? "hidden" : "";
}

mobileToggleBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    const isCurrentlyOpen = drawer?.classList.contains("active");
    setDrawer(!isCurrentlyOpen);
});

[
    document.querySelector(".mobile-drawer-close-btn"),
    overlay,
    ...$$(".mobile-nav-drawer a"),
].forEach((el) => el?.addEventListener("click", () => setDrawer(false)));

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("active")) {
        setDrawer(false);
    }
});

// ---------- 3. Hero typewriter ----------
const typedTarget = document.querySelector(".hero-typed");

if (typedTarget) {
    const roles = SITE_CONFIG.typedRoles;
    let roleIndex = 0;
    let chars = roles[0].length;
    let deleting = true;

    function type() {
        const role = roles[roleIndex];
        chars += deleting ? -1 : 1;
        typedTarget.textContent = role.slice(0, chars);

        let delay = deleting ? 45 : 85;
        if (!deleting && chars === role.length) {
            deleting = true;
            delay = 2200;
        } else if (deleting && chars === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 400;
        }
        setTimeout(type, delay);
    }
    setTimeout(type, 1800);
}

// ---------- 4. Project category filter tabs ----------
const filterButtons = $$(".portfolio-filter-btn");
const projectCards = $$(".portfolio-item");
const projectGrid = $("portfolio-cards-grid");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";
        filterButtons.forEach((b) => {
            const isActive = b === btn;
            b.classList.toggle("filter-active", isActive);
            b.setAttribute("aria-selected", String(isActive));
        });

        projectCards.forEach((card) => {
            const group = card.getAttribute("data-group");
            const visible = filter === "all" || group === filter;
            card.classList.toggle("d-none", !visible);
        });

        if (projectGrid) {
            projectGrid.classList.remove("tab-panel-animate");
            void projectGrid.offsetWidth;
            projectGrid.classList.add("tab-panel-animate");
        }
        requestAnimationFrame(fitProjectCardDescriptions);
    });
});

// Resilient image fallback on project cards
$$(".portfolio-image-container img").forEach((img) => {
    img.addEventListener("error", () => {
        const container = img.closest(".portfolio-image-container");
        const card = img.closest(".portfolio-item");
        const title =
            card?.querySelector("h4.fw-bold")?.textContent || "Project";
        const meta =
            card?.querySelector(".project-meta-line")?.textContent || "";
        if (!container) return;
        img.remove();
        const fallback = document.createElement("div");
        fallback.className = "portfolio-fallback-surface";
        fallback.innerHTML = `
      <i class="bi bi-code-square fs-2 text-primary"></i>
      <span class="fw-bold">${title}</span>
      <small class="text-secondary">${meta}</small>`;
        container.prepend(fallback);
    });
});

// ---------- 5. Resume tabs ----------
const tabs = $$(".resume-tab-btn");
const panes = ["experience", "education", "soft-skills", "languages"].map(
    (name) => $("resume-pane-" + name),
);

tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
        tabs.forEach((t, j) => t.classList.toggle("active", j === i));
        panes.forEach((pane, j) => {
            if (!pane) return;
            const isTarget = j === i;
            pane.classList.toggle("d-none", !isTarget);
            if (isTarget) {
                pane.classList.remove("tab-panel-animate");
                void pane.offsetWidth;
                pane.classList.add("tab-panel-animate");
            }
        });
    });
});

// ---------- 5b. Smooth Scroll-Triggered Reveal Motion ----------
const revealEls = [...$$(".reveal-on-scroll")];
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: "0px 0px -36px 0px" },
    );
    revealEls.forEach((el) => revealObserver.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
}

// ---------- 6. Case-Study Modal ----------
const modal = document.createElement("div");
modal.id = "project-modal";
modal.className = "modal case-study-modal";
modal.setAttribute("role", "dialog");
modal.setAttribute("aria-modal", "true");
modal.innerHTML = `
  <div class="modal-dialog modal-dialog-centered case-study-dialog">
    <div class="modal-content case-study-content rounded-4 overflow-hidden position-relative shadow-lg">
      <button type="button" class="modal-close btn btn-dark btn-sm rounded-circle position-absolute top-0 end-0 m-2 shadow-sm d-flex align-items-center justify-content-center" style="width:32px;height:32px;z-index:20;border:1px solid rgba(255,255,255,0.2)" aria-label="Close project details modal">
        <i class="bi bi-x-lg text-white" style="font-size:0.8rem"></i>
      </button>
      <div class="position-relative case-study-hero" style="background:var(--bg-secondary);">
        <img id="modal-img" alt="">
      </div>
      <div class="modal-body case-study-body">
        <div id="modal-meta" class="project-meta-line mb-1"></div>
        <h4 id="modal-title" class="fw-bold mb-2 case-study-title" style="color:var(--text-primary);"></h4>
        <div class="mb-3">
          <div class="modal-section-label">Overview</div>
          <p id="modal-desc" class="case-study-note-text mb-0"></p>
        </div>
        <div class="row g-3 mb-3 pt-3 border-top" style="border-color: var(--border-subtle)">
          <div class="col-md-6">
            <div class="modal-section-label">Architecture</div>
            <p id="modal-arch" class="case-study-note-text mb-0"></p>
          </div>
          <div class="col-md-6">
            <div class="modal-section-label">My Contribution</div>
            <p id="modal-contrib" class="case-study-note-text mb-0"></p>
          </div>
        </div>
        <div class="mb-3 pt-2 border-top" style="border-color: var(--border-subtle)">
          <div class="modal-section-label">Stack</div>
          <div id="modal-tags" class="project-stack-line"></div>
        </div>
        <div class="modal-footer-actions pt-2 border-top">
          <a id="modal-demo" target="_blank" rel="noreferrer" class="btn-accent py-2 px-3 text-decoration-none" style="font-size:0.82rem;">
            <i class="bi bi-box-arrow-up-right"></i> Live Demo
          </a>
          <span id="modal-demo-pending" class="small text-muted me-1" style="font-family:var(--font-mono);font-size:0.72rem;">
            Live demo pending deployment
          </span>
          <a id="modal-code" target="_blank" rel="noreferrer" class="btn-outline-custom py-2 px-3 text-decoration-none" style="font-size:0.82rem;">
            <i class="bi bi-github"></i> GitHub
          </a>
          <span id="modal-code-pending" class="small text-muted me-1 d-none" style="font-family:var(--font-mono);font-size:0.72rem;">
            Private repository
          </span>
          <button type="button" class="modal-close btn btn-outline-secondary rounded-pill px-3 py-1 modal-close-action" style="font-size:0.82rem;">Close</button>
        </div>
      </div>
    </div>
  </div>`;
document.body.appendChild(modal);

function setModal(open) {
    modal.classList.toggle("is-open", open);
    modal.style.display = open ? "flex" : "none";
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
        modal.scrollTop = 0;
        const body = modal.querySelector(".case-study-body");
        if (body) body.scrollTop = 0;
    }
}

function openProjectModal(project) {
    $("modal-img").src = project.image;
    $("modal-img").alt = project.title;

    const statusHtml =
        project.status === "In Progress"
            ? `<span>·</span><span class="project-meta-status">In Progress</span>`
            : "";
    $("modal-meta").innerHTML = `
    <span>${project.roleType}</span>
    <span>·</span>
    <span>${project.category}</span>
    ${statusHtml}`;

    $("modal-title").textContent = project.title;
    $("modal-desc").textContent = project.description;
    $("modal-arch").textContent = project.architecture;
    $("modal-contrib").textContent = project.contribution;
    $("modal-tags").textContent = project.tags.join(" · ");
    const hasDemo = Boolean(project.demoUrl);
    const hasCode = Boolean(project.codeUrl);

    $("modal-demo").href = project.demoUrl || "#";
    $("modal-demo").classList.toggle("d-none", !hasDemo);

    $("modal-code").href = project.codeUrl || "#";
    $("modal-code").classList.toggle("d-none", !hasCode);

    const demoPending = $("modal-demo-pending");
    const codePending = $("modal-code-pending");
    if (!hasDemo && !hasCode) {
        demoPending.textContent = "Live demo pending · Private repository";
        demoPending.classList.remove("d-none");
        codePending.classList.add("d-none");
    } else {
        demoPending.textContent = "Live demo pending deployment";
        demoPending.classList.toggle("d-none", hasDemo);
        codePending.classList.toggle("d-none", hasCode);
    }

    setModal(true);
}

modal
    .querySelectorAll(".modal-close")
    .forEach((btn) => btn.addEventListener("click", () => setModal(false)));
modal.addEventListener("click", (e) => {
    if (e.target === modal) setModal(false);
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        setModal(false);
        setDrawer(false);
    }
});

document.addEventListener("click", (e) => {
    const trigger = e.target.closest(
        ".portfolio-item button.btn-demo, .portfolio-item .portfolio-image-container, .portfolio-item .project-read-more-btn",
    );
    if (!trigger) return;

    const card = trigger.closest(".portfolio-item");
    const projectId = card?.getAttribute("data-id");
    const project =
        projects.find((p) => p.id === projectId) ||
        projects[[...projectCards].indexOf(card)];

    if (project) {
        e.preventDefault();
        openProjectModal(project);
    }
});

// ---------- 7. Copy Email Button ----------
const copyEmailBtn = $("copy-email-btn");
copyEmailBtn?.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        copyEmailBtn.classList.add("copied");
        copyEmailBtn.innerHTML =
            '<i class="bi bi-check2-circle"></i><span>Copied</span>';
        setTimeout(() => {
            copyEmailBtn.classList.remove("copied");
            copyEmailBtn.innerHTML =
                '<i class="bi bi-copy"></i><span>Copy</span>';
        }, 2500);
    } catch {
        // Clipboard unavailable
    }
});

// ---------- 8. Working Contact Form (Direct FormSubmit AJAX + Auto-Dismiss + Fallback) ----------
const form = document.querySelector("#contact form");
const feedbackContainer = $("contact-form-feedback");
let feedbackFadeTimer = null;
let feedbackHideTimer = null;

let quickDispatchTimer = null;

function clearFeedbackTimers() {
    if (feedbackFadeTimer) clearTimeout(feedbackFadeTimer);
    if (feedbackHideTimer) clearTimeout(feedbackHideTimer);
    if (quickDispatchTimer) clearTimeout(quickDispatchTimer);
}

function escapeHtml(str) {
    return String(str).replace(
        /[&<>"']/g,
        (ch) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[ch],
    );
}

function showFormNotice(heading, bodyText, payload) {
    if (!feedbackContainer) return;
    feedbackContainer.innerHTML = `
    <div class="alert alert-warning mt-4 p-3 rounded-4 contact-feedback-alert" role="alert">
      <div class="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-2">
        <div>
          <h6 class="fw-bold mb-1">${escapeHtml(heading)}</h6>
          <p class="mb-0 small text-secondary">${bodyText}</p>
        </div>
        ${
            payload
                ? '<button type="button" id="copy-last-msg-btn" class="copy-email-btn flex-shrink-0">Copy Message</button>'
                : ""
        }
      </div>
    </div>`;

    if (payload) {
        $("copy-last-msg-btn")?.addEventListener("click", async (ev) => {
            const btn = ev.currentTarget;
            const text = `From: ${payload.name} (${payload.email})\n\n${payload.message}`;
            try {
                await navigator.clipboard.writeText(text);
                btn.classList.add("copied");
                btn.textContent = "Copied!";
                setTimeout(() => {
                    btn.classList.remove("copied");
                    btn.textContent = "Copy Message";
                }, 2500);
            } catch {
                // Clipboard unavailable
            }
        });
    }
}

form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = $("contact-name")?.value.trim() || "";
    const email = $("contact-email")?.value.trim() || "";
    const message = $("contact-message")?.value.trim() || "";
    if (!name || !email || !message) return;

    clearFeedbackTimers();
    const payload = { name, email, message };
    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Portfolio Message from ${name}`)}&body=${encodeURIComponent(message)}`;

    if (window.location.protocol === "file:") {
        showFormNotice(
            "Could Not Reach Mail Relay",
            `Direct mail relay requires opening the site on http:// or https:// rather than a local file. Copy your message below or <a href="${mailtoHref}">open your email app</a>.`,
            payload,
        );
        return;
    }

    if (navigator.onLine === false) {
        showFormNotice(
            "Could Not Reach Mail Relay",
            `You appear to be offline right now. Copy your message below or <a href="${mailtoHref}">open your email app</a>.`,
            payload,
        );
        return;
    }

    const button = form.querySelector('button[type="submit"]');
    const originalHtml = button.innerHTML;

    button.disabled = true;
    button.innerHTML =
        '<span class="spinner-border spinner-border-sm me-2"></span>Sending Message...';
    if (feedbackContainer) feedbackContainer.innerHTML = "";

    const params = new URLSearchParams({
        name,
        email,
        message,
        _subject: `Portfolio Message from ${name}`,
        _replyto: email,
        _captcha: "false",
        _template: "table",
    });

    const getReason = (err) =>
        err instanceof Error && err.message && err.message !== "Failed to fetch"
            ? escapeHtml(err.message)
            : "The mail relay was unreachable or blocked by browser settings.";

    const sendPromise = fetch(DIRECT_EMAIL_ENDPOINT, {
        method: "POST",
        keepalive: true,
        referrerPolicy: "origin",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
            Accept: "application/json",
        },
        body: params.toString(),
    }).then(async (res) => {
        const result = await res.json().catch(() => null);
        if (
            !res.ok ||
            (result && result.success !== true && result.success !== "true")
        ) {
            throw new Error(result?.message || "Direct email request failed");
        }
        return result;
    });

    try {
        const outcome = await Promise.race([
            sendPromise.then(() => "delivered"),
            new Promise((resolve) => {
                quickDispatchTimer = setTimeout(() => resolve("queued"), 1200);
            }),
        ]);

        form.reset();
        if (feedbackContainer) {
            feedbackContainer.innerHTML = `
        <div class="alert alert-success mt-4 text-center p-3 rounded-4 contact-feedback-alert" role="alert">
          <i class="bi bi-check-circle-fill fs-3 d-block mb-1 text-success"></i>
          <h5 class="alert-heading fw-bold mb-1">Message Sent!</h5>
          <p class="mb-0 small text-secondary">Thank you, ${escapeHtml(name)} for reaching out. I have received your message and will respond to you shortly.</p>
        </div>`;

            const alertEl = feedbackContainer.querySelector(
                ".contact-feedback-alert",
            );
            feedbackFadeTimer = setTimeout(() => {
                alertEl?.classList.add("is-fading");
            }, 7500);
            feedbackHideTimer = setTimeout(() => {
                if (feedbackContainer) feedbackContainer.innerHTML = "";
            }, 8000);
        }

        if (outcome === "queued") {
            sendPromise.catch((bgErr) => {
                clearFeedbackTimers();
                showFormNotice(
                    "Could Not Reach Mail Relay",
                    `${getReason(bgErr)} Copy your message below or <a href="${mailtoHref}">open your email app</a>.`,
                    payload,
                );
            });
        }
    } catch (err) {
        showFormNotice(
            "Could Not Reach Mail Relay",
            `${getReason(err)} Copy your message below or <a href="${mailtoHref}">open your email app</a>.`,
            payload,
        );
    } finally {
        if (quickDispatchTimer) clearTimeout(quickDispatchTimer);
        button.disabled = false;
        button.innerHTML = originalHtml;
    }
});

// ---------- 9. Resume PDF Download (always serves actual ./resume.pdf file) ----------
$$('a[href$="resume.pdf"]').forEach((link) => {
    link.addEventListener("click", async (e) => {
        const href = link.getAttribute("href") || "./resume.pdf";

        // On file:// or cross-origin, let the browser's native download attribute
        // download the actual resume.pdf sitting in the project root folder.
        if (window.location.protocol === "file:") {
            return;
        }

        e.preventDefault();
        try {
            const res = await fetch(href, { cache: "no-store" });
            if (res.ok) {
                const buf = await res.arrayBuffer();
                const hdr = new TextDecoder("ascii").decode(buf.slice(0, 5));
                if (hdr === "%PDF-") {
                    const url = URL.createObjectURL(
                        new Blob([buf], { type: "application/pdf" }),
                    );
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = SITE_CONFIG.resumeFilename;
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    setTimeout(() => URL.revokeObjectURL(url), 4000);
                    return;
                }
            }
        } catch {
            // Fall through to native anchor download of ./resume.pdf
        }

        const a = document.createElement("a");
        a.href = href;
        a.download = SITE_CONFIG.resumeFilename;
        document.body.appendChild(a);
        a.click();
        a.remove();
    });
});
