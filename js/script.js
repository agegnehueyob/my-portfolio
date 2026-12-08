// ---------- Helpers ----------
const $ = (id) => document.getElementById(id);
const $$ = (selector) => document.querySelectorAll(selector);

// ---------- Projects data ----------
const projects = [
    {
        title: "TaskFlow Management Portal",
        category: "Full Stack Web Application",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=700&q=80",
        description:
            "Enterprise project tracking suite with Kanban boards, priority filters, user roles, and live updates.",
        fullDescription:
            "TaskFlow enables software engineering teams to manage sprint backlogs, track tickets through custom pipelines, and assign tasks with deadline notifications.",
        tags: ["React", "Node.js", "Express", "MySQL", "Bootstrap 5"],
        demoUrl: "",
        codeUrl: "https://github.com/agegnehueyob",
    },
    {
        title: "EcoStore E-Commerce Platform",
        category: "Responsive E-Commerce",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=700&q=80",
        description:
            "Fast, mobile-first storefront featuring category filtering, live search queries, and instant cart sync.",
        fullDescription:
            "EcoStore delivers a frictionless shopping experience across mobile and desktop devices with real-time cart state syncing, price calculations, and responsive checkouts.",
        tags: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
        demoUrl: "",
        codeUrl: "https://github.com/agegnehueyob",
    },
    {
        title: "Apple Landing Page & Showcase Clone",
        category: "Frontend Showcase",
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=700&q=80",
        description:
            "Pixel-perfect clone of Apple's product showcase with fluid transitions and responsive layouts.",
        fullDescription:
            "Interactive Apple landing page clone capturing the precision aesthetic of Apple's web design, featuring responsive viewports, clean component structure, and modern typography.",
        tags: ["React", "HTML5", "CSS3", "JavaScript"],
        demoUrl: "",
        codeUrl: "https://github.com/agegnehueyob",
    },
    {
        title: "WeatherPulse Real-Time Forecast App",
        category: "Interactive Web App",
        image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=700&q=80",
        description:
            "Clean, responsive weather dashboard providing live city search, 5-day forecasts, and atmospheric metrics.",
        fullDescription:
            "A responsive weather application delivering instant temperature reports, humidity, wind velocity, and multi-day forecast charts with responsive styling and smooth animations.",
        tags: ["JavaScript", "HTML5", "CSS3", "REST API", "Bootstrap 5"],
        demoUrl: "",
        codeUrl: "https://github.com/agegnehueyob",
    },
    {
        title: "Scalable RESTful API Gateway",
        category: "Backend Architecture",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=700&q=80",
        description:
            "Secure backend microservice architecture with JWT token authentication and relational database connections.",
        fullDescription:
            "Engineered to serve as the unified API core for web and mobile frontends. Features centralized auth verification, structured JSON responses, error logging, and MySQL connection pooling.",
        tags: ["Node.js", "Express", "JWT", "MySQL", "Postman"],
        demoUrl: "",
        codeUrl: "https://github.com/agegnehueyob",
    },
    {
        title: "Smart Assistant Workflow Portal",
        category: "AI-Powered System",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=700&q=80",
        description:
            "Productivity application integrating generative AI endpoints to synthesize technical notes and answers.",
        fullDescription:
            "A developer productivity interface connected to LLM endpoints to auto-summarize code, explain error traces, and generate documentation templates on demand.",
        tags: ["AI API", "Full-Stack", "Node.js", "Bootstrap 5"],
        demoUrl: "",
        codeUrl: "https://github.com/agegnehueyob",
    },
];

// Each card's "Live Demo" button opens the project's demoUrl (set it in the array above).
// Until a project has a demoUrl, the button opens its GitHub page instead.
$$(".portfolio-item").forEach((card, i) => {
    const link = card.querySelector(".project-demo-link");
    const project = projects[i];
    if (!link || !project) return;

    link.href = project.demoUrl || project.codeUrl || "#";
});

// ---------- 1. Scroll: header, back-to-top button, nav highlight ----------
const header = document.querySelector("header");
const footer = document.querySelector("footer");
const scrollTopBtn = document.querySelector(".scroll-top");

function onScroll() {
    const y = window.scrollY;
    const nearFooter =
        footer && footer.getBoundingClientRect().top < window.innerHeight;

    header?.classList.toggle("scrolled", y > 30);
    scrollTopBtn?.classList.toggle("active", y > 380 && !nearFooter);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Highlight the nav link of the section in the middle of the screen
const navLinks = $$(".navmenu a[href^='#'], .mobile-nav-drawer a[href^='#']");
const sections = [...$$("section[id]")];
const navIds = new Set(
    [...navLinks].map((link) => link.getAttribute("href").slice(1)),
);

// A section with no nav link of its own (like #services) counts as part of the
// closest section above it that has one, so "About" stays lit until "Skills".
function navIdFor(section) {
    for (let i = sections.indexOf(section); i >= 0; i--) {
        if (navIds.has(sections[i].id)) return sections[i].id;
    }
}

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeId = navIdFor(entry.target);
            navLinks.forEach((link) => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + activeId,
                );
            });
        });
    },
    { rootMargin: "-50% 0px -50% 0px" },
);
sections.forEach((section) => observer.observe(section));

// Scroll to top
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

function setDrawer(open) {
    drawer?.classList.toggle("active", open);
    overlay?.classList.toggle("active", open);
    document.body.style.overflow = open ? "hidden" : "";
}

document.querySelector(".mobile-nav-toggle")?.addEventListener("click", (e) => {
    e.preventDefault();
    setDrawer(true);
});
[
    document.querySelector(".mobile-drawer-close-btn"),
    overlay,
    ...$$(".mobile-nav-drawer a"),
].forEach((el) => el?.addEventListener("click", () => setDrawer(false)));

// ---------- 3. Hero typewriter ----------
const typedTarget = document.querySelector(".hero-typed");

if (typedTarget) {
    const roles = [
        "Full Stack Developer",
        "Computer Engineer",
        "Problem Solver",
    ];
    let roleIndex = 0;
    let chars = roles[0].length;
    let deleting = true;

    function type() {
        const role = roles[roleIndex];
        chars += deleting ? -1 : 1;
        typedTarget.textContent = role.slice(0, chars);

        let delay = deleting ? 40 : 85;
        if (!deleting && chars === role.length) {
            deleting = true;
            delay = 2200; // pause when the word is complete
        } else if (deleting && chars === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 400; // pause before the next word
        }
        setTimeout(type, delay);
    }
    setTimeout(type, 1500);
}

// ---------- 4. Resume tabs ----------
const tabs = $$(".resume-tab-btn");
const panes = ["experience", "education", "soft-skills", "languages"].map(
    (name) => $("resume-pane-" + name),
);

tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
        tabs.forEach((t, j) => t.classList.toggle("active", j === i));
        panes.forEach((pane, j) => pane?.classList.toggle("d-none", j !== i));
    });
});

// ---------- 5. Project modal ----------
const modal = document.createElement("div");
modal.id = "project-modal";
modal.className = "modal"; // hidden by default (Bootstrap's .modal is display: none)
modal.innerHTML = `
    <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content rounded-4 border-0 overflow-hidden">
            <div class="position-relative">
                <img id="modal-img" class="w-100" alt="">
                <button class="modal-close modal-x-btn btn btn-dark rounded-circle position-absolute top-0 end-0 m-3" aria-label="Close">
                    <i class="bi bi-x-lg"></i>
                </button>
                <span id="modal-badge" class="badge bg-primary position-absolute bottom-0 start-0 m-3"></span>
            </div>
            <div class="modal-body p-4">
                <h3 id="modal-title" class="fw-bold mb-3"></h3>
                <p id="modal-desc" class="text-secondary mb-4"></p>
                <div id="modal-tags" class="d-flex flex-wrap gap-2 mb-4"></div>
                <div class="d-flex gap-2 pt-2 border-top">
                    <a id="modal-demo" target="_blank" rel="noreferrer" class="btn btn-primary rounded-pill px-4">
                        <i class="bi bi-box-arrow-up-right"></i> Live Demo
                    </a>
                    <div class="d-flex gap-2 pt-2 border-top">
    <a id="modal-demo" target="_blank" rel="noreferrer" class="btn btn-primary rounded-pill px-4">
        <i class="bi bi-box-arrow-up-right"></i> Live Demo
    </a>
    <a id="modal-code" target="_blank" rel="noreferrer" class="btn btn-outline-secondary rounded-pill px-4">
        <i class="bi bi-github"></i> GitHub Code
    </a>
    <button class="modal-close btn btn-outline-danger rounded-pill px-4">Close</button>
</div>
                    
                   
                    </a>
                </div>
            </div>
        </div>
    </div>`;
document.body.appendChild(modal);

function setModal(open) {
    modal.style.display = open ? "block" : "none";
    document.body.style.overflow = open ? "hidden" : "";
}

function openProjectModal(project) {
    $("modal-img").src = project.image;
    $("modal-img").alt = project.title;
    $("modal-badge").textContent = project.category;
    $("modal-title").textContent = project.title;
    $("modal-desc").textContent =
        project.fullDescription || project.description;
    $("modal-code").href = project.codeUrl || "#";

    $("modal-demo").href = project.demoUrl;
    $("modal-demo").classList.toggle("d-none", !project.demoUrl); // hide if no demo

    $("modal-tags").innerHTML = project.tags
        .map(
            (tag) =>
                `<span class="badge bg-secondary bg-opacity-25 text-body font-monospace">${tag}</span>`,
        )
        .join("");

    setModal(true);
}

modal
    .querySelectorAll(".modal-close")
    .forEach((btn) => btn.addEventListener("click", () => setModal(false)));
modal.addEventListener("click", (e) => {
    if (e.target === modal) setModal(false); // click on the dark backdrop
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setModal(false);
});

// Open the modal when a card's button or image is clicked
// document.addEventListener("click", (e) => {
//     const trigger = e.target.closest(
//         ".portfolio-item button, .portfolio-item .portfolio-image-container",
//     );
//     if (!trigger) return;

//     const cards = [...$$(".portfolio-item")];
//     const project = projects[cards.indexOf(trigger.closest(".portfolio-item"))];

//     if (project) {
//         e.preventDefault();
//         openProjectModal(project);
//     }
// });

// ---------- 6. Print button ----------
document
    .querySelector('button[title="Print or Save as PDF"]')
    ?.addEventListener("click", () => window.print());

// ---------- 7. Contact form (simulated) ----------
const form = document.querySelector("#contact form");

form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    const originalHtml = button.innerHTML;
    button.disabled = true;
    button.innerHTML =
        '<span class="spinner-border spinner-border-sm me-2"></span>Sending Message...';

    setTimeout(() => {
        button.disabled = false;
        button.innerHTML = originalHtml;
        form.reset();

        const alertBox = document.createElement("div");
        alertBox.className = "alert alert-success mt-4 text-center rounded-4";
        alertBox.innerHTML = `
            <h5 class="fw-bold mb-1">Thank You for Reaching Out!</h5>
            <p class="mb-0 small">Your message has been received, and I will reply to your email promptly.</p>`;
        form.parentElement.appendChild(alertBox);

        setTimeout(() => alertBox.remove(), 6000);
    }, 1000);
});
