document.documentElement.classList.add("js-reveal");

document.addEventListener("DOMContentLoaded", () => {
  const navigationMenu = document.querySelector(".navbar-collapse");
  const navigationLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navigationMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navigationMenu).hide();
      }
    });
  });

  const sections = document.querySelectorAll("main section");

  sections.forEach((section) => {
    section.classList.add("scroll-reveal");

    section
      .querySelectorAll(
        ".section-heading, .coffee-card, .feature-box, .story-image, .testimonial-card, .gallery-grid img, .contact-card"
      )
      .forEach((item) => item.classList.add("reveal-item"));

    const sideColumns = section.querySelectorAll(".story-section .col-lg-6");
    sideColumns.forEach((item) => item.classList.add("reveal-item"));
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    sections.forEach((section) => revealObserver.observe(section));
  } else {
    sections.forEach((section) => section.classList.add("is-visible"));
  }
});
