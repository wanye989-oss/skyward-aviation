/* ==========================================================================
   Skyward Aviation — External Shared Script (script.js)
   Vanilla JS with cross-page guard clauses & mobile navigation toggle
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNavigation();
  initFleetFilter();
  initFaqAccordion();
  initBookingForm();
});

/**
 * Mobile Navigation Toggle (Shared across all pages)
 */
function initMobileNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (!navToggle || !siteNav) {
    return;
  }

  const closeMenu = () => {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    const nextState = !isExpanded;
    navToggle.setAttribute("aria-expanded", String(nextState));
    siteNav.classList.toggle("is-open", nextState);
  });

  siteNav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && siteNav.classList.contains("is-open")) {
      closeMenu();
    }
  });
}

/**
 * Fleet Category Filter (Guard: fleet.html only)
 */
function initFleetFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const aircraftCards = document.querySelectorAll(".aircraft-card[data-category]");

  if (filterButtons.length === 0 || aircraftCards.length === 0) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      aircraftCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
        card.classList.toggle("is-hidden", !shouldShow);
        card.hidden = !shouldShow;
      });
    });
  });
}

/**
 * FAQ Accordion (Guard: contact.html only)
 */
function initFaqAccordion() {
  const triggers = document.querySelectorAll(".faq-trigger");

  if (triggers.length === 0) {
    return;
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });
}

/**
 * Booking Form Feedback (Guard: contact.html only)
 */
function initBookingForm() {
  const form = document.querySelector(".booking-form");
  const feedback = document.querySelector(".booking-feedback");

  if (!form || !feedback) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const visitorName = String(formData.get("visitorName") || "").trim();
    const visitDate = String(formData.get("visitDate") || "").trim();

    feedback.hidden = false;
    feedback.textContent = `已收到 ${visitorName} 於 ${visitDate} 的導覽預約申請，館方將於 1 個工作天內寄出確認信。`;
    form.reset();
  });
}