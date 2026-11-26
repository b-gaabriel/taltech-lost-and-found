document.querySelectorAll(".navbar-collapse .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = link.closest(".navbar-collapse");
    if (!menu) {
      return;
    }

    const toggler = menu.closest(".navbar")?.querySelector(".navbar-toggler");
    if (!toggler || toggler.getClientRects().length === 0) {
      return;
    }

    const collapse = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
    if (menu.classList.contains("show")) {
      collapse.hide();
    } else if (menu.classList.contains("collapsing")
      && toggler.getAttribute("aria-expanded") === "true") {
      menu.addEventListener("shown.bs.collapse", () => collapse.hide(), { once: true });
    }
  });
});
