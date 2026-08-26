// =========================
// ALDIMAC HOLDING
// Main JavaScript
// =========================

const root = document.getElementById("mcwise-site");

// Mobile navigation
const nav = document.getElementById("navLinks");
const menu = document.getElementById("menuBtn");

menu.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menu.setAttribute("aria-expanded", String(isOpen));
  menu.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "☰";
  });
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// Detail modal
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");
const modalContact = document.getElementById("modalContact");

let lastFocusedButton = null;

function closeDetailModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");

  if (lastFocusedButton) {
    lastFocusedButton.focus();
  }
}

document.querySelectorAll("[data-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    const parts = button.dataset.detail.split("|");

    lastFocusedButton = button;

    modalTitle.textContent = parts[0] || "ALDIMAC";
    modalText.textContent = parts[1] || "";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    closeModal.focus();
  });
});

closeModal.addEventListener("click", closeDetailModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeDetailModal();
  }
});

modalContact.addEventListener("click", closeDetailModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeDetailModal();
  }
});

// Project filters
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const projects = [...document.querySelectorAll(".project[data-category]")];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    projects.forEach((project) => {
      const shouldShow =
        selectedFilter === "all" ||
        project.dataset.category === selectedFilter;

      project.style.display = shouldShow ? "block" : "none";
    });
  });
});

// Testimonials
const testimonials = [
  {
    quote: "Aldimac Holding brings together distinct businesses under a common strategic direction, creating a platform for diversified growth across multiple sectors.",
    name: "Aldimac Holding",
    role: "Group profile · Demonstration content"
  },
  {
    quote: "Each subsidiary can build its own operational identity while benefiting from the wider structure, oversight and long-term vision of the group.",
    name: "Group Structure",
    role: "Corporate positioning · Demonstration content"
  },
  {
    quote: "The group model creates room for new ventures, partnerships and acquisitions while maintaining a clear parent-company identity.",
    name: "Growth Strategy",
    role: "Corporate positioning · Demonstration content"
  }
];

let testimonialIndex = 0;

const quoteText = document.getElementById("quoteText");
const quoteName = document.getElementById("quoteName");
const quoteRole = document.getElementById("quoteRole");
const testIndex = document.getElementById("testIndex");

function renderTestimonial() {
  const testimonial = testimonials[testimonialIndex];

  quoteText.textContent = testimonial.quote;
  quoteName.textContent = testimonial.name;
  quoteRole.textContent = testimonial.role;

  testIndex.textContent =
    String(testimonialIndex + 1).padStart(2, "0") +
    " / " +
    String(testimonials.length).padStart(2, "0");
}

document.getElementById("prevTest").addEventListener("click", () => {
  testimonialIndex =
    (testimonialIndex - 1 + testimonials.length) %
    testimonials.length;

  renderTestimonial();
});

document.getElementById("nextTest").addEventListener("click", () => {
  testimonialIndex =
    (testimonialIndex + 1) %
    testimonials.length;

  renderTestimonial();
});

// FAQ accordion
document.querySelectorAll(".faq-q").forEach((question) => {
  question.addEventListener("click", () => {
    const item = question.closest(".faq-item");
    const isOpen = item.classList.toggle("open");

    question.setAttribute("aria-expanded", String(isOpen));
  });
});

// Contact form demo validation
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);

  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (
    name.length < 2 ||
    !email.includes("@") ||
    message.length < 10
  ) {
    formStatus.style.color = "#9d4f3a";
    formStatus.textContent =
      "Please provide your name, a valid email and a short message (at least 10 characters).";
    return;
  }

  formStatus.style.color = "#42694e";
  formStatus.textContent =
    "Demo enquiry received. On the live website, this would be sent securely to ALDIMAC.";

  form.reset();
});

// Animated statistics
const stats = [...document.querySelectorAll("[data-count]")];
let statsAnimated = false;

function animateStats() {
  if (statsAnimated || stats.length === 0) {
    return;
  }

  const firstStat = stats[0].getBoundingClientRect();

  if (firstStat.top > window.innerHeight) {
    return;
  }

  statsAnimated = true;

  stats.forEach((element) => {
    const maximum = Math.max(
      0,
      Math.min(999, Number(element.dataset.count) || 0)
    );

    const reduceMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      element.textContent = maximum + "+";
      return;
    }

    let step = 0;

    function tick() {
      step += 1;

      element.textContent =
        Math.round(maximum * (step / 24)) + "+";

      if (step < 24) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  });
}

// Back-to-top button
const backTop = document.getElementById("backTop");

function handleScroll() {
  animateStats();

  if (window.scrollY > 500) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
}

window.addEventListener("scroll", handleScroll, {
  passive: true
});

backTop.addEventListener("click", () => {
  document.getElementById("home").scrollIntoView({
    behavior: "smooth"
  });
});

animateStats();
