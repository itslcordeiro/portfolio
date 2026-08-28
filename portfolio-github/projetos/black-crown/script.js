(() => {
  const whatsappNumber = "5511999999999";
  const openWhatsApp = (service) => {
    const msg = `Olá! Gostaria de agendar ${service || "um horário"} na Black Crown Barber.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };
  document.querySelectorAll("[data-book]").forEach(el => {
    el.addEventListener("click", e => { e.preventDefault(); openWhatsApp(el.dataset.book); });
  });
  const menu = document.querySelector(".menu"), mobile = document.querySelector(".mobile-nav");
  menu.addEventListener("click", () => {
    const open = mobile.hasAttribute("hidden");
    if (open) mobile.removeAttribute("hidden"); else mobile.setAttribute("hidden","");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  mobile.querySelectorAll("a:not([data-book])").forEach(a => a.addEventListener("click", () => mobile.setAttribute("hidden","")));
})();