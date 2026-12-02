const menuButton = document.querySelector(".menu-toggle");
const navigationMenu = document.querySelector("#navigation-menu");
const closeButton = document.querySelector(".drawer-close");

if (menuButton && navigationMenu && closeButton) {
  menuButton.addEventListener("click", () => {
    navigationMenu.showModal();
    menuButton.setAttribute("aria-expanded", "true");
  });

  closeButton.addEventListener("click", () => {
    navigationMenu.close();
  });

  navigationMenu.addEventListener("click", (event) => {
    if (event.target === navigationMenu) {
      navigationMenu.close();
    }
  });

  navigationMenu.querySelectorAll(".drawer-nav a").forEach((link) => {
    link.addEventListener("click", () => navigationMenu.close());
  });

  navigationMenu.addEventListener("close", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigationMenu.open) {
      navigationMenu.close();
    }
  });
}
