(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector("#nav-menu");
  const navLinks = document.querySelectorAll(".nav__link");
  const revealElements = document.querySelectorAll("[data-reveal]");

  // Mobile navigation
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("nav__menu--open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      document.body.classList.toggle("nav-open", isOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("nav__menu--open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        document.body.classList.remove("nav-open");
      });
    });
  }

  // Header shadow on scroll
  if (header) {
    var onScroll = function () {
      header.classList.toggle("site-header--scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Smooth scroll for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", id);
    });
  });

  // Scroll reveal
  if (revealElements.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.1 }
    );
    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Active nav link highlighting
  var sections = document.querySelectorAll("section[id]");
  if (sections.length && navLinks.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            var href = link.getAttribute("href");
            link.classList.toggle("nav__link--active", href === "#" + id);
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  // Contact form: build mailto body
  var form = document.querySelector(".contact__form");
  if (form) {
    form.addEventListener("submit", function (e) {
      var name = document.getElementById("name");
      var phone = document.getElementById("phone");
      var message = document.getElementById("message");
      if (!name || !phone || !message) return;

      var body = [
        "Name: " + name.value,
        "Phone: " + phone.value,
        "",
        message.value
      ].join("\n");

      var subject = encodeURIComponent("Fountain Service Inquiry from " + name.value);
      var encodedBody = encodeURIComponent(body);

      e.preventDefault();
      window.location.href =
        "mailto:?subject=" + subject + "&body=" + encodedBody;
    });
  }

  // Re-process Instagram embeds when iframe loads sibling script
  if (window.instgrm && window.instgrm.Embeds) {
    window.instgrm.Embeds.process();
  }
})();
