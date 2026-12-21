/* ============================================================================
   Praveenkumar — Shared UI Chrome, Theme, and Rendering Helpers
   Zero external dependencies | Accessible | GitHub Pages compatible
   ============================================================================ */

(function () {
  "use strict";

  const ICONS = {
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    sun:
      '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon:
      '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    menu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    chevronUp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
    fileText:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>'
  };

  const NAV_ITEMS = [
    { label: "Home", href: "index.html", page: "home" },
    { label: "Projects", href: "projects.html", page: "projects" },
    { label: "Experience", href: "experience.html", page: "experience" },
    { label: "Education", href: "education.html", page: "education" },
    { label: "Contact", href: "index.html#contact", page: "contact" }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCurrentPage() {
    const attr = document.body.getAttribute("data-page");
    if (attr) return attr;
    const file = window.location.pathname.split("/").pop() || "index.html";
    if (file === "" || file === "index.html") return "home";
    return file.replace(".html", "");
  }

  function getStoredTheme() {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {
      /* ignore storage errors */
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (_) {
      /* ignore storage errors */
    }
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  function injectHeader() {
    const data = window.PORTFOLIO_DATA;
    const page = getCurrentPage();
    const mount = document.getElementById("site-header");
    if (!mount || !data) return;

    const navLinks = NAV_ITEMS.map((item) => {
      const current = item.page === page ? ' aria-current="page"' : "";
      return `<a class="nav__link" href="${item.href}"${current}>${item.label}</a>`;
    }).join("");

    const mobileLinks = NAV_ITEMS.map((item) => {
      const current = item.page === page ? ' aria-current="page"' : "";
      return `<a class="mobile-nav__link" href="${item.href}"${current}>${item.label}</a>`;
    }).join("");

    mount.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header class="site-header">
        <div class="container site-header__inner">
          <a class="brand" href="index.html" aria-label="${escapeHtml(data.profile.name)} Home">
            <span class="brand__mark">${escapeHtml(data.profile.monogram)}</span>
            <span>${escapeHtml(data.profile.name)}</span>
          </a>
          <nav class="nav" aria-label="Primary navigation">
            ${navLinks}
          </nav>
          <div class="header-actions">
            <a class="btn btn--ghost btn--sm header-resume-btn" href="${data.profile.resumeUrl}" download>
              ${ICONS.download}
              <span>Resume</span>
            </a>
            <button type="button" id="theme-toggle" class="icon-btn theme-toggle" aria-label="Toggle color theme" title="Toggle color theme">
              ${ICONS.sun}
              ${ICONS.moon}
            </button>
            <button type="button" id="mobile-menu-btn" class="icon-btn mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>
      <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation">
        ${mobileLinks}
        <a class="btn btn--primary mobile-nav__cta" href="${data.profile.resumeUrl}" download>
          ${ICONS.download}
          <span>Download Resume</span>
        </a>
      </nav>
    `;

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        setTheme(current === "dark" ? "light" : "dark");
      });
    }
    setTheme(document.documentElement.getAttribute("data-theme") || getStoredTheme());

    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      const closeMenu = () => {
        mobileNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");
        menuBtn.innerHTML = ICONS.menu;
        document.body.style.overflow = "";
      };

      menuBtn.addEventListener("click", () => {
        const opening = !mobileNav.classList.contains("is-open");
        if (opening) {
          mobileNav.classList.add("is-open");
          menuBtn.setAttribute("aria-expanded", "true");
          menuBtn.setAttribute("aria-label", "Close navigation menu");
          menuBtn.innerHTML = ICONS.close;
          document.body.style.overflow = "hidden";
        } else {
          closeMenu();
        }
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
          closeMenu();
        }
      });
    }
  }

  function injectFooter() {
    const data = window.PORTFOLIO_DATA;
    const mount = document.getElementById("site-footer");
    if (!mount || !data) return;

    const year = new Date().getFullYear();
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="site-footer__inner">
            <div>
              <strong style="color: var(--text); font-weight: 600;">${escapeHtml(data.profile.name)}</strong>
              <span style="margin: 0 8px; opacity: 0.45;">·</span>
              <span>${escapeHtml(data.profile.role)}</span>
            </div>
            <div class="site-footer__links">
              <a href="${data.profile.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="${data.profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="mailto:${escapeHtml(data.profile.email)}">${escapeHtml(data.profile.email)}</a>
              <a href="${data.profile.resumeUrl}" download>Resume</a>
            </div>
          </div>
          <div class="site-footer__secondary">
            <span>&copy; ${year} ${escapeHtml(data.profile.name)}. Built with semantic HTML, modern CSS, and vanilla JavaScript.</span>
            <div class="site-footer__sublinks">
              <a href="research.html">Notes</a>
              <a href="design.html">Gallery</a>
              <a href="reference.html">References</a>
              <a href="event.html">Events</a>
            </div>
          </div>
        </div>
      </footer>
      <button type="button" id="scroll-top" class="scroll-top" aria-label="Scroll back to top" title="Back to top">
        ${ICONS.chevronUp}
      </button>
    `;

    const scrollBtn = document.getElementById("scroll-top");
    if (scrollBtn) {
      const toggle = () => {
        scrollBtn.classList.toggle("is-visible", window.scrollY > 420);
      };
      window.addEventListener("scroll", toggle, { passive: true });
      toggle();
      scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (
      !("IntersectionObserver" in window) ||
      (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.getAttribute("data-copy");
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
        } catch (_) {
          const input = document.createElement("input");
          input.value = value;
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
        }
        const orig = btn.textContent;
        btn.textContent = "Copied";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("is-copied");
        }, 1800);
      });
    });
  }

  /* Reusable component renderers */
  function renderProjectCard(project, options) {
    const compact = options && options.compact;
    const archFlow = project.architecture
      .map((node, i) => {
        const arrow =
          i < project.architecture.length - 1
            ? '<span class="arch-flow__arrow" aria-hidden="true">→</span>'
            : "";
        return `<span class="arch-flow__node">${escapeHtml(node)}</span>${arrow}`;
      })
      .join("");

    const stackItems = project.stack
      .map((s) => `<span class="stack-item">${escapeHtml(s)}</span>`)
      .join("");

    const repoBtn = project.githubUrl
      ? `<a class="btn btn--secondary btn--sm" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">
           ${ICONS.github}
           <span>Source Code</span>
         </a>`
      : `<span class="btn btn--ghost btn--sm" style="cursor: default;">Private / NDA Work</span>`;

    const detailsHtml = compact
      ? `
        <div class="case-study__grid">
          <div>
            <p class="case-block__label">Business Problem</p>
            <p class="case-block__text">${escapeHtml(project.problem)}</p>
          </div>
          <div>
            <p class="case-block__label">Technical Solution</p>
            <p class="case-block__text">${escapeHtml(project.solution)}</p>
          </div>
          <div>
            <p class="case-block__label">Key Engineering Decisions</p>
            <ul class="case-block__list">
              ${project.decisions.slice(0, 2).map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
            </ul>
          </div>
          <div>
            <p class="case-block__label">Challenges Solved</p>
            <ul class="case-block__list">
              ${project.challenges.slice(0, 2).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
            </ul>
          </div>
        </div>
      `
      : `
        <div class="case-study__grid">
          <div>
            <p class="case-block__label">01 · Problem Statement</p>
            <p class="case-block__text">${escapeHtml(project.problem)}</p>
          </div>
          <div>
            <p class="case-block__label">02 · Role & Ownership</p>
            <p class="case-block__text">${escapeHtml(project.role)}</p>
          </div>
          <div>
            <p class="case-block__label">03 · Technical Solution</p>
            <p class="case-block__text">${escapeHtml(project.solution)}</p>
          </div>
          <div>
            <p class="case-block__label">04 · Key Engineering Decisions</p>
            <ul class="case-block__list">
              ${project.decisions.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
            </ul>
          </div>
          <div style="grid-column: 1 / -1;">
            <p class="case-block__label">05 · Engineering Challenges Addressed</p>
            <ul class="case-block__list">
              ${project.challenges.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
            </ul>
          </div>
        </div>
      `;

    return `
      <article class="case-study reveal" id="project-${escapeHtml(project.id)}" data-category="${escapeHtml(project.category)}">
        <div class="case-study__top">
          <div>
            <div class="case-study__kicker">
              <span>${escapeHtml(project.index)}</span>
              <span class="case-study__status">${escapeHtml(project.status)}</span>
            </div>
            <h3 class="case-study__title">${escapeHtml(project.title)}</h3>
            <p class="case-study__subtitle">${escapeHtml(project.subtitle)}</p>
          </div>
          <div class="case-study__links">
            ${repoBtn}
          </div>
        </div>
        ${detailsHtml}
        <div class="arch-flow" aria-label="Architecture flow">
          ${archFlow}
        </div>
        <div class="case-study__stack">
          <span class="stack-label">Stack</span>
          ${stackItems}
        </div>
      </article>
    `;
  }

  function renderTimelineItem(item) {
    const groupsHtml = item.groups
      .map(
        (g) => `
        <div>
          <h4 class="timeline-group__title">${escapeHtml(g.title)}</h4>
          <ul class="bullet-list">
            ${g.items.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
          </ul>
        </div>
      `
      )
      .join("");

    const stackHtml = item.stack
      .map((s) => `<span class="stack-item">${escapeHtml(s)}</span>`)
      .join("");

    const logoHtml = item.logo
      ? `<img src="${escapeHtml(item.logo)}" alt="${escapeHtml(item.company)} logo" loading="lazy" />`
      : `<span class="company-logo__text">${escapeHtml(item.logoText || item.company)}</span>`;

    const summaryHtml = item.summary
      ? `<p class="timeline-item__summary">${escapeHtml(item.summary)}</p>`
      : "";

    const groupsContainer = item.groups && item.groups.length
      ? `<div class="timeline-groups">${groupsHtml}</div>`
      : "";

    const stackContainer = item.stack && item.stack.length
      ? `<div class="case-study__stack"><span class="stack-label">Technologies</span>${stackHtml}</div>`
      : "";

    const subrolesHtml = item.subroles && item.subroles.length
      ? `<div class="subroles-row" aria-label="Role progression">
           ${item.subroles
             .map(
               (sr) =>
                 `<span class="subrole-pill"><strong>${escapeHtml(sr.title)}</strong> <span class="mono">${escapeHtml(sr.period)}</span></span>`
             )
             .join("")}
         </div>`
      : "";

    return `
      <article class="timeline-item reveal">
        <div class="timeline-item__head">
          <div class="timeline-item__identity">
            <div class="company-logo${item.logo ? "" : " company-logo--text"}">
              ${logoHtml}
            </div>
            <div>
              <h3 class="timeline-item__role">${escapeHtml(item.role)}</h3>
              <p class="timeline-item__company">${escapeHtml(item.company)}</p>
            </div>
          </div>
          <div class="timeline-item__meta">
            <span class="timeline-item__period">${escapeHtml(item.period)}</span>
            <span>${escapeHtml(item.location)}</span>
          </div>
        </div>
        ${subrolesHtml}
        ${summaryHtml}
        ${groupsContainer}
        ${stackContainer}
      </article>
    `;
  }

  function renderCertCard(cert) {
    const logoInner = cert.logo
      ? `<img src="${escapeHtml(cert.logo)}" alt="${escapeHtml(cert.issuer)} logo" loading="lazy" />`
      : `<span class="cert-logo__text">${escapeHtml(cert.logoText || cert.issuer.slice(0, 2))}</span>`;

    const actionHtml = cert.url
      ? `<a class="cert-card__link" href="${escapeHtml(cert.url)}" target="_blank" rel="noopener noreferrer">
           <span>Verify credential</span>
           ${ICONS.external}
         </a>`
      : `<span class="cert-card__meta">Listed on resume / LinkedIn</span>`;

    return `
      <article class="cert-card reveal" data-category="${escapeHtml(cert.category)}">
        <div>
          <div class="cert-card__top">
            <div class="cert-logo${cert.logo ? "" : " cert-logo--text"}">
              ${logoInner}
            </div>
            <span class="cert-category">${escapeHtml(cert.category)}</span>
          </div>
          <h3 class="cert-card__title" style="margin-top: 12px;">${escapeHtml(cert.title)}</h3>
          <p class="cert-card__issuer">${escapeHtml(cert.issuer)}</p>
        </div>
        ${actionHtml}
      </article>
    `;
  }

  window.PORTFOLIO_UI = {
    ICONS,
    escapeHtml,
    initReveal,
    renderProjectCard,
    renderTimelineItem,
    renderCertCard
  };

  document.addEventListener("DOMContentLoaded", () => {
    injectHeader();
    injectFooter();
    initCopyButtons();
    initReveal();
  });
})();
