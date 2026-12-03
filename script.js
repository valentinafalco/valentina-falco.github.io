// EDITAR: reemplazar el marcador de LinkedIn por la URL del perfil antes de publicar.
const SOCIAL_LINKS = {
  linkedin: "[URL DE LINKEDIN]",
  github: "https://github.com/valentina-falco"
};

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

const linkedinLink = document.querySelector('[data-profile-link="linkedin"]');
const githubLink = document.querySelector('[data-profile-link="github"]');

if (linkedinLink && SOCIAL_LINKS.linkedin !== "[URL DE LINKEDIN]") {
  linkedinLink.href = SOCIAL_LINKS.linkedin;
}

if (githubLink) {
  githubLink.href = SOCIAL_LINKS.github;
}

const sectionLinks = Array.from(document.querySelectorAll(".site-nav [data-section]"));
const drawerSectionLinks = Array.from(document.querySelectorAll(".drawer-nav [data-section]"));
const sectionElements = sectionLinks
  .map((link) => document.getElementById(link.dataset.section))
  .filter((section) => section !== null);

function markActiveSection(sectionId) {
  [...sectionLinks, ...drawerSectionLinks].forEach((link) => {
    const active = link.dataset.section === sectionId;
    link.classList.toggle("is-active", active);

    if (active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window && sectionElements.length > 0) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleSections = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);

    if (visibleSections.length > 0) {
      markActiveSection(visibleSections[0].target.id);
    }
  }, {
    rootMargin: "-25% 0px -65% 0px",
    threshold: 0
  });

  sectionElements.forEach((section) => sectionObserver.observe(section));
} else if (sectionElements.length > 0) {
  const updateActiveSection = () => {
    const activeSection = sectionElements
      .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * .35)
      .pop() || sectionElements[0];
    markActiveSection(activeSection.id);
  };

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  updateActiveSection();
}
