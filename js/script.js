// ---------- Easy-to-Edit Site Configuration ----------
const SITE_CONFIG = {
  // Direct email delivery via FormSubmit AJAX (first submission triggers one-time verification link to your Gmail)
  directEmailEndpoint: "https://formsubmit.co/ajax/agegnehueyob@gmail.com",
  contactEmail: "agegnehueyob@gmail.com",
  themeStorageKey: "portfolio_theme",
  resumeFilename: "Agegnehu_Eyob_Resume.pdf",
  typedRoles: ["Full Stack Developer", "Solution Designer", "Computer Engineer"],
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
      icon.className = isLight ? "bi bi-moon-stars-fill" : "bi bi-sun-fill";
    }
    if (label) {
      if (btn.hasAttribute("data-drawer-theme")) {
        label.textContent = isLight ? "Switch to Dark Mode" : "Switch to Light Mode";
      } else {
        label.textContent = isLight ? "Dark" : "Light";
      }
    }
    btn.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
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
    codeUrl: "https://github.com/agegnehueyob?tab=repositories",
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
  if (project?.demoUrl && actions && githubBtn && !actions.querySelector(".project-card-demo-link")) {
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
    if (!card || card.classList.contains("d-none") || el.clientWidth === 0) return;

    if (!el.dataset.fullText) {
      el.dataset.fullText = el.textContent.trim().replace(/\s+/g, " ");
    }
    const fullText = el.dataset.fullText;

    const style = window.getComputedStyle(el);
    const fontSize = parseFloat(style.fontSize) || 16;
    const rawLineHeight = parseFloat(style.lineHeight);
    const lineHeight = Number.isFinite(rawLineHeight) ? rawLineHeight : fontSize * 1.6;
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

    const cleanPrefix = words.slice(0, best).join(" ").replace(/[.,;:!?—-]+$/, "");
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
const scrollSectionIds = ["hero", "about", "services", "skills", "projects", "resume", "standards", "contact"];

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
    link.classList.toggle("active", link.getAttribute("href") === "#" + activeId);
  });
}

function onScroll() {
  const y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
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
  el.addEventListener("click", scrollToTop)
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
    const title = card?.querySelector("h4.fw-bold")?.textContent || "Project";
    const meta = card?.querySelector(".project-meta-line")?.textContent || "";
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
  (name) => $("resume-pane-" + name)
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
    { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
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
  $("modal-code").href = project.codeUrl || "#";

  const hasDemo = Boolean(project.demoUrl);
  $("modal-demo").href = project.demoUrl || "#";
  $("modal-demo").classList.toggle("d-none", !hasDemo);
  $("modal-demo-pending").classList.toggle("d-none", hasDemo);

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
    ".portfolio-item button.btn-demo, .portfolio-item .portfolio-image-container, .portfolio-item .project-read-more-btn"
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
    copyEmailBtn.innerHTML = '<i class="bi bi-check2-circle"></i><span>Copied</span>';
    setTimeout(() => {
      copyEmailBtn.classList.remove("copied");
      copyEmailBtn.innerHTML = '<i class="bi bi-copy"></i><span>Copy</span>';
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
  return String(str).replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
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
      payload
    );
    return;
  }

  if (navigator.onLine === false) {
    showFormNotice(
      "Could Not Reach Mail Relay",
      `You appear to be offline right now. Copy your message below or <a href="${mailtoHref}">open your email app</a>.`,
      payload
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
    if (!res.ok || (result && result.success !== true && result.success !== "true")) {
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

      const alertEl = feedbackContainer.querySelector(".contact-feedback-alert");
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
          payload
        );
      });
    }
  } catch (err) {
    showFormNotice(
      "Could Not Reach Mail Relay",
      `${getReason(err)} Copy your message below or <a href="${mailtoHref}">open your email app</a>.`,
      payload
    );
  } finally {
    if (quickDispatchTimer) clearTimeout(quickDispatchTimer);
    button.disabled = false;
    button.innerHTML = originalHtml;
  }
});

// ---------- 9. Verified Resume PDF Download ----------
const RESUME_PDF_BASE64 = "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QWdlZ25laHUgRXlvYiAtIEZ1bGwtU3RhY2sgRGV2ZWxvcGVyIFJlc3VtZSkKZW5kb2JqCjE1IDAgb2JqCihBZ2VnbmVodSBFeW9iKQplbmRvYmoKMTYgMCBvYmoKKEZ1bGwtU3RhY2sgV2ViIERldmVsb3BlciwgU29sdXRpb24gRGVzaWduZXIgJiBDb21wdXRlciBFbmdpbmVlciBDVikKZW5kb2JqCjEwIDAgb2JqCjw8Ci9Qcm9kdWNlciAxMSAwIFIKL0NyZWF0b3IgMTIgMCBSCi9DcmVhdGlvbkRhdGUgMTMgMCBSCi9UaXRsZSAxNCAwIFIKL0F1dGhvciAxNSAwIFIKL1N1YmplY3QgMTYgMCBSCj4+CmVuZG9iago5IDAgb2JqCjw8Ci9UeXBlIC9Gb250Ci9CYXNlRm9udCAvSGVsdmV0aWNhCi9TdWJ0eXBlIC9UeXBlMQovRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZwo+PgplbmRvYmoKOCAwIG9iago8PAovVHlwZSAvRm9udAovQmFzZUZvbnQgL0hlbHZldGljYS1Cb2xkCi9TdWJ0eXBlIC9UeXBlMQovRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZwo+PgplbmRvYmoKNCAwIG9iago8PAo+PgplbmRvYmoKMyAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMSAwIFIKL05hbWVzIDIgMCBSCj4+CmVuZG9iagoxIDAgb2JqCjw8Ci9UeXBlIC9QYWdlcwovQ291bnQgMQovS2lkcyBbNyAwIFJdCj4+CmVuZG9iagoyIDAgb2JqCjw8Ci9EZXN0cyA8PAogIC9OYW1lcyBbCl0KPj4KPj4KZW5kb2JqCnhyZWYKMCAxNwowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDQxNzIgMDAwMDAgbiAKMDAwMDAwNDIyOSAwMDAwMCBuIAowMDAwMDA0MTEwIDAwMDAwIG4gCjAwMDAwMDQwODkgMDAwMDAgbiAKMDAwMDAwMDI1NCAwMDAwMCBuIAowMDAwMDAwMTM3IDAwMDAwIG4gCjAwMDAwMDAwMTUgMDAwMDAgbiAKMDAwMDAwMzk4NyAwMDAwMCBuIAowMDAwMDAzODkwIDAwMDAwIG4gCjAwMDAwMDM3NjkgMDAwMDAgbiAKMDAwMDAwMzUwNCAwMDAwMCBuIAowMDAwMDAzNTI5IDAwMDAwIG4gCjAwMDAwMDM1NTQgMDAwMDAgbiAKMDAwMDAwMzU5MCAwMDAwMCBuIAowMDAwMDAzNjUyIDAwMDAwIG4gCjAwMDAwMDM2ODQgMDAwMDAgbiAKdHJhaWxlcgo8PAovU2l6ZSAxNwovUm9vdCAzIDAgUgovSW5mbyAxMCAwIFIKL0lEIFs8NDNhNjQ3OTRjYzdmZDk1M2M2NGIzN2NhZmM0ZmU3ZGM+IDw0M2E2NDc5NGNjN2ZkOTUzYzY0YjM3Y2FmYzRmZTdkYz5dCj4+CnN0YXJ0eHJlZgo0Mjc2CiUlRU9GCg==";

$$('a[href$="resume.pdf"]').forEach((link) => {
  link.addEventListener("click", async (e) => {
    e.preventDefault();
    const triggerBlobDownload = (blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = SITE_CONFIG.resumeFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    };

    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch(link.getAttribute("href") || "./resume.pdf", {
          cache: "no-store",
        });
        if (res.ok) {
          const buf = await res.arrayBuffer();
          const hdr = new TextDecoder("ascii").decode(buf.slice(0, 5));
          if (hdr === "%PDF-") {
            triggerBlobDownload(new Blob([buf], { type: "application/pdf" }));
            return;
          }
        }
      } catch {
        // Fallback to embedded verified PDF binary
      }
    }

    const raw = atob(RESUME_PDF_BASE64);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) {
      bytes[i] = raw.charCodeAt(i);
    }
    triggerBlobDownload(new Blob([bytes], { type: "application/pdf" }));
  });
});
