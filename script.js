(() => {
  const cfg = window.NIVARA_SITE || {};
  const qsa = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const qs = (selector, context = document) => context.querySelector(selector);

  const linkMap = {
    repo: cfg.repoUrl,
    releases: cfg.releasesUrl,
    download: cfg.downloadUrl || cfg.releasesUrl,
    sha256: cfg.sha256Url || cfg.releasesUrl,
    issues: cfg.issuesUrl,
    site: cfg.siteUrl,
    license: cfg.licenseUrl,
    donate: cfg.donateUrl
  };

  qsa("[data-link]").forEach((el) => {
    const url = linkMap[el.dataset.link];
    if (url) {
      el.setAttribute("href", url);
    }
    if (el.dataset.link === "download") {
      el.setAttribute("download", "");
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    }
  });

  qsa("[data-license]").forEach((el) => {
    if (cfg.licenseLabel) {
      el.textContent = cfg.licenseLabel;
    }
  });

  qsa("[data-donation-wallet]").forEach((el) => {
    if (cfg.donation && cfg.donation.wallet) {
      el.textContent = cfg.donation.wallet;
    }
  });

  const header = qs(".site-header");
  const menuToggle = qs("#menu-toggle");
  const mobileMenu = qs("#mobile-menu");

  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  };

  const closeMenu = (restoreFocus = false) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    mobileMenu.hidden = true;
    document.body.classList.remove("menu-open");
    if (header) header.classList.remove("is-menu-open");
    if (restoreFocus) menuToggle.focus();
  };

  const openMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Cerrar menú");
    mobileMenu.hidden = false;
    document.body.classList.add("menu-open");
    if (header) header.classList.add("is-menu-open", "is-scrolled");
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    qsa("a[href^='#']", mobileMenu).forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080) {
        closeMenu();
      }
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu(true);
      }
    });
  }

  const backToTop = qs("#back-to-top");
  const syncBackToTop = () => {
    if (!backToTop) return;
    backToTop.classList.toggle("is-visible", window.scrollY > 700);
  };

  syncHeader();
  syncBackToTop();
  window.addEventListener("scroll", () => {
    syncHeader();
    syncBackToTop();
  }, { passive: true });

  const copyButtons = qsa("[data-copy-target]");
  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "absolute";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      try {
        await copyText(target.textContent.trim());
        btn.classList.remove("is-error");
        btn.classList.add("is-copied");
        window.clearTimeout(btn._copyTimer);
        btn._copyTimer = window.setTimeout(() => btn.classList.remove("is-copied"), 1600);
      } catch (_) {
        btn.classList.add("is-error");
        window.clearTimeout(btn._copyTimer);
        btn._copyTimer = window.setTimeout(() => btn.classList.remove("is-error"), 1600);
      }
    });
  });


  const sections = qsa("main section[id]");
  const navLinks = qsa(".nav-desktop a[href^='#']");
  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    }, { rootMargin: "-20% 0px -60% 0px", threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }

  const lightbox = qs("#lightbox");
  const lightboxImage = qs("#lightbox-image");
  const lightboxTitle = qs("#lightbox-title");
  const lightboxCaption = qs("#lightbox-caption");
  const lightboxCount = qs("#lightbox-count");
  const closeButton = qs("#lightbox-close");
  const prevButton = qs("#lightbox-prev");
  const nextButton = qs("#lightbox-next");
  const items = qsa("[data-lightbox]");
  let currentIndex = 0;
  let lastTrigger = null;

  const renderLightbox = (index) => {
    const item = items[index];
    if (!item) return;
    const image = qs("img", item);
    currentIndex = index;
    lightboxImage.src = image.getAttribute("src");
    lightboxImage.alt = image.getAttribute("alt") || "";
    lightboxTitle.textContent = item.dataset.title || "";
    lightboxCaption.textContent = item.dataset.caption || "";
    lightboxCount.textContent = `${index + 1} / ${items.length}`;
  };

  const openLightbox = (index, trigger) => {
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    lastTrigger = trigger || null;
    renderLightbox(index);
    lightbox.showModal();
    document.body.classList.add("modal-open");
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.open) return;
    lightbox.close();
  };

  const moveLightbox = (step) => {
    if (!items.length) return;
    const nextIndex = (currentIndex + step + items.length) % items.length;
    renderLightbox(nextIndex);
  };

  items.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index, item));
  });

  if (closeButton) closeButton.addEventListener("click", closeLightbox);
  if (prevButton) prevButton.addEventListener("click", () => moveLightbox(-1));
  if (nextButton) nextButton.addEventListener("click", () => moveLightbox(1));

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    lightbox.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      if (lastTrigger) {
        lastTrigger.focus();
      }
    });

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveLightbox(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveLightbox(1);
      }
    });
  }
})();
