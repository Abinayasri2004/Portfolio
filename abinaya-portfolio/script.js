/* ==========================================================================
   Abinaya Sri G — Portfolio Interactive Script
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  setFooterYear();
  initPreloader();
  initTheme();
  initTypingEffect(prefersReducedMotion);
  initNavigation();
  initScrollReveal(prefersReducedMotion);
  initCustomCursor(prefersReducedMotion);
  initSkillsFilter();
  initTimelineTabs();
  initModals();
  initLinksAndDownloads();
  initContactForm();
  initBackToTop();
  initCopyEmail();
});

/* ---------- Footer Year ---------- */
function setFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ---------- Toast Helper ---------- */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

/* ---------- Preloader ---------- */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  const hidePreloader = () => {
    preloader.classList.add("is-hidden");
  };

  window.addEventListener("load", () => {
    setTimeout(hidePreloader, 350);
  });

  // Safety fallback in case a slow external asset delays load
  setTimeout(hidePreloader, 1800);
}

/* ---------- Dark / Light Theme ---------- */
function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const iconEl = document.getElementById("theme-icon");

  const savedTheme = localStorage.getItem("portfolio-theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");

  applyTheme(initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (iconEl) {
      iconEl.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
  }
}

/* ---------- Hero Typing Effect ---------- */
function initTypingEffect(prefersReducedMotion) {
  const typedEl = document.getElementById("typed-role");
  if (!typedEl) return;

  const roles = [
    "Aspiring Software Developer",
    "Frontend Developer",
    "UI/UX Designer in Figma",
    "React.js & Java Learner"
  ];

  if (prefersReducedMotion) {
    typedEl.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      typedEl.textContent = currentRole.slice(0, charIndex);
    } else {
      charIndex += 1;
      typedEl.textContent = currentRole.slice(0, charIndex);
    }

    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1650;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 320;
    }

    setTimeout(tick, delay);
  }

  tick();
}

/* ---------- Sticky Navigation, Active Highlight & Mobile Drawer ---------- */
function initNavigation() {
  const header = document.getElementById("header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-nav-link"));
  const indicator = document.getElementById("nav-indicator");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function moveIndicator(activeLink) {
    if (!indicator || !activeLink || window.innerWidth <= 920) return;
    indicator.style.width = `${activeLink.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
    indicator.style.opacity = "1";
  }

  function setActiveSection(sectionId) {
    let activeDesktopLink = null;

    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === sectionId;
      link.classList.toggle("active", isMatch);
      if (isMatch) activeDesktopLink = link;
    });

    mobileLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === sectionId);
    });

    if (activeDesktopLink) {
      moveIndicator(activeDesktopLink);
    }
  }

  // Initial placement
  requestAnimationFrame(() => {
    const initialActive = document.querySelector(".nav-link.active") || navLinks[0];
    moveIndicator(initialActive);
  });

  window.addEventListener("resize", () => {
    const currentActive = document.querySelector(".nav-link.active");
    moveIndicator(currentActive);
    if (window.innerWidth > 920 && mobileDrawer?.classList.contains("open")) {
      closeMobileDrawer();
    }
  });

  // Scroll spy
  function updateOnScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 18);
    }

    const scrollPosition = window.scrollY + 140;
    let currentSectionId = sections[0]?.id || "home";

    for (const section of sections) {
      if (scrollPosition >= section.offsetTop) {
        currentSectionId = section.id;
      }
    }

    // Ensure last section activates when scrolled to bottom
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      currentSectionId = sections[sections.length - 1]?.id || currentSectionId;
    }

    setActiveSection(currentSectionId);
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  // Mobile drawer controls
  function openMobileDrawer() {
    if (!mobileBtn || !mobileDrawer) return;
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    mobileBtn.setAttribute("aria-expanded", "true");
  }

  function closeMobileDrawer() {
    if (!mobileBtn || !mobileDrawer) return;
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileBtn.setAttribute("aria-expanded", "false");
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("open");
      if (isOpen) {
        closeMobileDrawer();
      } else {
        openMobileDrawer();
      }
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", closeMobileDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileDrawer.classList.contains("open")) {
        closeMobileDrawer();
      }
    });
  }
}

/* ---------- Scroll Reveal Animations ---------- */
function initScrollReveal(prefersReducedMotion) {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add("revealed");
        }, delay);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ---------- Subtle Custom Cursor (Desktop Pointer Only) ---------- */
function initCustomCursor(prefersReducedMotion) {
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (prefersReducedMotion || !isFinePointer) return;

  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (!dot || !ring) return;

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;
  let isVisible = false;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;

    if (!isVisible) {
      isVisible = true;
      ringX = mouseX;
      ringY = mouseY;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    }
  });

  document.addEventListener("mouseleave", () => {
    isVisible = false;
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  const interactiveSelector = "a, button, input, textarea, .skill-card, .project-card";
  document.addEventListener("mouseover", (event) => {
    if (event.target.closest(interactiveSelector)) {
      ring.classList.add("is-active");
    }
  });

  document.addEventListener("mouseout", (event) => {
    if (event.target.closest(interactiveSelector)) {
      ring.classList.remove("is-active");
    }
  });

  function renderRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(renderRing);
  }

  requestAnimationFrame(renderRing);
}

/* ---------- Skills Category Filter ---------- */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll(".skill-card");
  if (!filterBtns.length || !skillCards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.skillFilter;

      filterBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const categories = (card.dataset.skillCat || "").split(" ");
        const shouldShow = category === "all" || categories.includes(category);
        card.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) {
          card.classList.add("revealed");
        }
      });
    });
  });
}

/* ---------- Resume Timeline Tabs ---------- */
function initTimelineTabs() {
  const tabs = document.querySelectorAll(".timeline-tab");
  const panels = document.querySelectorAll(".timeline-panel");
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = `panel-${tab.dataset.tab}`;

      tabs.forEach((item) => {
        const isSelected = item === tab;
        item.classList.toggle("active", isSelected);
        item.setAttribute("aria-selected", String(isSelected));
      });

      panels.forEach((panel) => {
        const isMatch = panel.id === targetId;
        panel.classList.toggle("active", isMatch);
        panel.hidden = !isMatch;
      });
    });
  });
}

/* ---------- Project & Resume Preview Modals ---------- */
function initModals() {
  const modal = document.getElementById("info-modal");
  const modalBody = document.getElementById("modal-body");
  const closeBtn = document.getElementById("modal-close");
  const resumePreviewBtn = document.getElementById("open-resume-preview");

  if (!modal || !modalBody || !closeBtn) return;

  const projectDetails = {
    agrilink: {
      kicker: "Agriculture Marketplace Platform",
      title: "AgriLink",
      summary:
        "A farmer-to-dealer connecting platform designed to enable direct agricultural trade with responsive web workflows.",
      highlights: [
        "Developed interactive user interfaces using HTML5, CSS3, and JavaScript.",
        "Implemented real-time messaging interfaces, dynamic search filters, and verification dashboard workflows.",
        "Connected frontend components to backend Django APIs for seamless data rendering and live order tracking."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Django API"]
    },
    teabench: {
      kicker: "Website Redesign & Frontend",
      title: "TeaBench",
      summary:
        "A modern web-based frontend project and UI/UX redesign focused on clear product discovery and smooth ordering.",
      highlights: [
        "Designed clean, user-friendly UI layouts and wireframes in Figma for seamless navigation.",
        "Prototyped interactive product showcases and streamlined ordering flows to enhance user experience.",
        "Translated visual concepts into responsive frontend layouts."
      ],
      tags: ["Figma", "HTML5", "CSS3", "JavaScript"]
    },
    foodloop: {
      kicker: "8-Hour AI-Cloning Hackathon",
      title: "FoodLoop",
      summary:
        "A responsive food-ordering website clone built under hackathon time constraints with dynamic menu browsing.",
      highlights: [
        "Built a responsive food-ordering web frontend during an 8-hour AI-cloning hackathon.",
        "Developed interactive menu layouts and dynamic UI components using HTML, CSS, and JavaScript."
      ],
      tags: ["HTML5", "CSS3", "JavaScript"]
    },
    todo: {
      kicker: "Interactive Web Utility",
      title: "To-Do List Application",
      summary:
        "A clean task-management frontend application focused on intuitive daily task organization.",
      highlights: [
        "Supports creating, marking as complete, and deleting tasks directly in the browser.",
        "Built with semantic HTML5, responsive CSS3 styling, and vanilla JavaScript DOM updates."
      ],
      tags: ["HTML5", "CSS3", "JavaScript"]
    },
    calculator: {
      kicker: "Interactive Web Utility",
      title: "Calculator Application",
      summary:
        "A responsive arithmetic calculator with clean visual hierarchy and straightforward button interactions.",
      highlights: [
        "Performs standard arithmetic operations with immediate display updates.",
        "Styled using CSS Grid for an evenly aligned, mobile-friendly keypad."
      ],
      tags: ["HTML5", "CSS3", "JavaScript"]
    }
  };

  function openModal(html) {
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = projectDetails[btn.dataset.project];
      if (!data) return;

      const tagsHtml = data.tags.map((tag) => `<li>${tag}</li>`).join("");
      const highlightsHtml = data.highlights.map((item) => `<li>${item}</li>`).join("");

      openModal(`
        <span class="modal-kicker">${data.kicker}</span>
        <h3 class="modal-title" id="modal-title">${data.title}</h3>
        <p class="modal-text">${data.summary}</p>
        <ul class="modal-list">${highlightsHtml}</ul>
        <ul class="project-tags">${tagsHtml}</ul>
      `);
    });
  });

  if (resumePreviewBtn) {
    resumePreviewBtn.addEventListener("click", () => {
      openModal(`
        <span class="modal-kicker">Resume Summary</span>
        <h3 class="modal-title" id="modal-title">Abinaya Sri G</h3>
        <p class="modal-text">
          Aspiring Software Developer | Frontend Developer • Karaikudi, Tamil Nadu, India<br />
          Email: abi492004sri@gmail.com • Phone: +91 6379606471
        </p>
        <ul class="modal-list">
          <li><strong>Education:</strong> B.E. Computer Science &amp; Engineering (2022–2026), ACGCET Karaikudi — CGPA: 7.758</li>
          <li><strong>HSC:</strong> Government Girls Higher Secondary School, Karaikudi (2021–2022) — 90.3%</li>
          <li><strong>Internship:</strong> Front-End Development Intern at NSIC (June 2025, 1-month certified program)</li>
          <li><strong>Technical Skills:</strong> HTML5, CSS3, JavaScript, React.js, Bootstrap, Java, Figma, Git &amp; GitHub</li>
          <li><strong>Certification:</strong> Junior Grade Typewriting English (30 WPM), First Class with Distinction</li>
        </ul>
        <a href="assets/resume/Abinaya_Sri_G_Resume.pdf" download="Abinaya_Sri_G_Resume.pdf" class="btn btn-primary" data-resume-download>
          <i class="fa-solid fa-file-arrow-down"></i>
          <span>Download PDF Resume</span>
        </a>
      `);
    });
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* ---------- Placeholder Project Links & Resume Download Feedback ---------- */
function initLinksAndDownloads() {
  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        const label = link.dataset.placeholderLink || "Project link";
        showToast(`${label} placeholder — add your live or GitHub URL in index.html.`);
      }
    });
  });

  document.addEventListener("click", async (event) => {
    const resumeLink = event.target.closest("[data-resume-download]");
    if (!resumeLink) return;

    // On http/https servers, check whether the PDF exists before triggering download
    if (window.location.protocol.startsWith("http")) {
      try {
        const res = await fetch(resumeLink.getAttribute("href"), { method: "HEAD" });
        if (!res.ok) {
          event.preventDefault();
          showToast("Place your PDF at assets/resume/Abinaya_Sri_G_Resume.pdf to enable download.");
        }
      } catch {
        // Ignore network errors and allow browser default behavior
      }
    }
  });
}

/* ---------- Contact Form Validation & Submission ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const messageInput = document.getElementById("contact-message");
  const countEl = document.getElementById("message-count");
  const statusEl = document.getElementById("form-status");

  // Optional: Add your Formspree endpoint URL (e.g. "https://formspree.io/f/your_id")
  // When empty, the form opens the visitor's email client pre-addressed to abi492004sri@gmail.com.
  const FORMSPREE_ENDPOINT = "";
  const RECIPIENT_EMAIL = "abi492004sri@gmail.com";

  if (messageInput && countEl) {
    messageInput.addEventListener("input", () => {
      const length = messageInput.value.length;
      if (length > 500) {
        messageInput.value = messageInput.value.slice(0, 500);
      }
      countEl.textContent = `${messageInput.value.length} / 500`;
    });
  }

  function setError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (input) input.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
    return !message;
  }

  function validateForm() {
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const subjectVal = subjectInput.value.trim();
    const messageVal = messageInput.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const isNameValid = setError(
      nameInput,
      "error-name",
      nameVal.length >= 2 ? "" : "Please enter your name (at least 2 characters)."
    );
    const isEmailValid = setError(
      emailInput,
      "error-email",
      emailRegex.test(emailVal) ? "" : "Please enter a valid email address."
    );
    const isSubjectValid = setError(
      subjectInput,
      "error-subject",
      subjectVal.length >= 3 ? "" : "Please enter a subject."
    );
    const isMessageValid = setError(
      messageInput,
      "error-message",
      messageVal.length >= 10 ? "" : "Please enter a message (at least 10 characters)."
    );

    return isNameValid && isEmailValid && isSubjectValid && isMessageValid;
  }

  [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
    input?.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) {
        validateForm();
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusEl.className = "form-status";
    statusEl.textContent = "";

    if (!validateForm()) {
      statusEl.className = "form-status is-error";
      statusEl.textContent = "Please fix the highlighted fields before sending.";
      return;
    }

    const payload = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      subject: subjectInput.value.trim(),
      message: messageInput.value.trim()
    };

    if (FORMSPREE_ENDPOINT) {
      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error("Submission failed");

        statusEl.className = "form-status is-success";
        statusEl.textContent = "Thank you! Your message has been sent successfully.";
        form.reset();
        if (countEl) countEl.textContent = "0 / 500";
      } catch {
        statusEl.className = "form-status is-error";
        statusEl.textContent =
          "Could not submit via form endpoint. Please email abi492004sri@gmail.com directly.";
      }
      return;
    }

    // Functional mailto fallback
    const mailSubject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
    const mailBody = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`
    );

    window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
    statusEl.className = "form-status is-success";
    statusEl.textContent =
      "Opening your default email app with your message pre-filled to abi492004sri@gmail.com.";
    form.reset();
    if (countEl) countEl.textContent = "0 / 500";
  });
}

/* ---------- Copy Email ---------- */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const text = copyBtn.dataset.copy || "";
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${text} to clipboard!`);
    } catch {
      showToast(`Email: ${text}`);
    }
  });
}

/* ---------- Back-to-Top with Circular Scroll Progress ---------- */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  const circle = document.getElementById("scroll-progress-circle");
  if (!btn) return;

  const circumference = 2 * Math.PI * 19;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    btn.classList.toggle("visible", scrollTop > 320);

    if (circle) {
      circle.style.strokeDashoffset = String(circumference * (1 - progress));
    }
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
