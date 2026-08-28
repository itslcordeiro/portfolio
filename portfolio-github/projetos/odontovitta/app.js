(function () {
  "use strict";

  var clinic = {
    whatsapp: "5511999990000",
    whatsappDisplay: "+55 (11) 99999-0000",
    message: "Olá! Gostaria de agendar uma avaliação na OdontoVitta.",
    phone: "+55 (11) 3333-0910",
    email: "contato@odontovitta.com.br",
    address: "Av. Paulista, 000 — São Paulo, SP",
  };

  function whatsappLink(message) {
    return "https://wa.me/" + clinic.whatsapp + "?text=" + encodeURIComponent(message || clinic.message);
  }

  var $ = function (selector) { return document.querySelector(selector); };

  document.querySelectorAll("[data-whatsapp]").forEach(function (link) {
    link.href = whatsappLink(link.dataset.whatsapp || clinic.message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  var phoneEl = $("#phone");
  var emailEl = $("#email");
  var addressEl = $("#address");
  if (phoneEl) phoneEl.textContent = clinic.whatsappDisplay;
  if (emailEl) emailEl.textContent = clinic.email;
  if (addressEl) addressEl.textContent = clinic.address;

  var menuButton = $(".menu-button");
  var menu = $(".nav-links");
  if (menuButton && menu) {
    menuButton.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      document.body.classList.toggle("menu-open", open);
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
        document.body.classList.remove("menu-open");
      });
    });
  }

  var header = $(".site-header");
  if (header) {
    addEventListener("scroll", function () {
      header.classList.toggle("scrolled", scrollY > 16);
    }, { passive: true });
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
  }
})();
