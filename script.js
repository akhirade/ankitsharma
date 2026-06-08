const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  },
);

revealElements.forEach((el) => revealObserver.observe(el));

const testimonials = document.querySelectorAll(".testimonial");
const prevButton = document.querySelector(".slider-btn.prev");
const nextButton = document.querySelector(".slider-btn.next");
let activeIndex = 0;
let autoSlide;

function renderTestimonial(index) {
  testimonials.forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });
}

function moveSlide(direction = 1) {
  activeIndex =
    (activeIndex + direction + testimonials.length) % testimonials.length;
  renderTestimonial(activeIndex);
}

function startAutoSlide() {
  stopAutoSlide();
  autoSlide = setInterval(() => moveSlide(1), 4800);
}

function stopAutoSlide() {
  if (autoSlide) {
    clearInterval(autoSlide);
  }
}

if (testimonials.length > 1) {
  prevButton?.addEventListener("click", () => {
    moveSlide(-1);
    startAutoSlide();
  });

  nextButton?.addEventListener("click", () => {
    moveSlide(1);
    startAutoSlide();
  });

  startAutoSlide();
}

const contactForm = document.querySelector(".contact-form");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.querySelector('input[name="name"]').value.trim();
  const email = contactForm.querySelector('input[name="email"]').value.trim();
  const brand = contactForm.querySelector('input[name="brand"]').value.trim();
  const details = contactForm
    .querySelector('textarea[name="details"]')
    .value.trim();

  const subject = encodeURIComponent(`Campaign Inquiry from ${brand}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nBrand: ${brand}\n\nCampaign Details:\n${details}`,
  );

  window.location.href = `mailto:ankitcreator@email.com?subject=${subject}&body=${body}`;
});
