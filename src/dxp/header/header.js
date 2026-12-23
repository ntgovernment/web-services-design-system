(function () {
  function getRoot(element) {
    return element.closest("[data-header-root]");
  }

  function setPanelState(root, kind, open) {
    const panel = root.querySelector(`[data-header-${kind}-panel]`);
    const toggles = root.querySelectorAll(`[data-header-${kind}-toggle]`);

    if (panel) {
      panel.hidden = !open;
    }

    toggles.forEach((toggle) => {
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function closeSearch(root) {
    setPanelState(root, "search", false);
  }

  function closeMenu(root) {
    setPanelState(root, "menu", false);
  }

  function toggleSearch(root) {
    const panel = root.querySelector("[data-header-search-panel]");
    const willOpen = panel ? panel.hidden : true;
    closeMenu(root);
    setPanelState(root, "search", willOpen);
  }

  function toggleMenu(root) {
    const panel = root.querySelector("[data-header-menu-panel]");
    const willOpen = panel ? panel.hidden : true;
    closeSearch(root);
    setPanelState(root, "menu", willOpen);
  }

  document.querySelectorAll("[data-header-root]").forEach((root) => {
    closeSearch(root);
    closeMenu(root);
  });

  document.addEventListener("click", (event) => {
    const searchToggle = event.target.closest("[data-header-search-toggle]");
    if (searchToggle) {
      event.preventDefault();
      toggleSearch(getRoot(searchToggle));
      return;
    }

    const searchClose = event.target.closest("[data-header-search-close]");
    if (searchClose) {
      event.preventDefault();
      closeSearch(getRoot(searchClose));
      return;
    }

    const menuToggle = event.target.closest("[data-header-menu-toggle]");
    if (menuToggle) {
      event.preventDefault();
      toggleMenu(getRoot(menuToggle));
      return;
    }

    const menuClose = event.target.closest("[data-header-menu-close]");
    if (menuClose) {
      event.preventDefault();
      closeMenu(getRoot(menuClose));
      return;
    }

    const menuLink = event.target.closest(".ntg-header__menu-link");
    if (menuLink) {
      closeMenu(getRoot(menuLink));
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    document.querySelectorAll("[data-header-root]").forEach((root) => {
      closeSearch(root);
      closeMenu(root);
    });
  });
})();
