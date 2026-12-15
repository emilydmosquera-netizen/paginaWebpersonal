document.addEventListener("DOMContentLoaded", () => {
  const sectionTriggers = document.querySelectorAll("[data-section]");
  const sections = document.querySelectorAll(".fase-seccion");

  function showSection(sectionId) {
    const target = document.getElementById(`sec-${sectionId}`);
    if (!target) return;

    sections.forEach((sec) => sec.classList.remove("active"));
    target.classList.add("active");

    sectionTriggers.forEach((el) => {
      el.classList.toggle("is-active", el.dataset.section === sectionId);
    });
  }

  sectionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const targetId = trigger.dataset.section;
      if (!targetId) return;

      event.preventDefault();
      showSection(targetId);
    });
  });

  // Respaldo por si Bootstrap JS no carga (ej. sin conexión a internet)
  if (typeof window.bootstrap === "undefined") {
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

    dropdownToggles.forEach((toggle) => {
      toggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const menu = toggle.nextElementSibling;
        if (!menu) return;

        document.querySelectorAll(".dropdown-menu.show").forEach((openMenu) => {
          if (openMenu !== menu) openMenu.classList.remove("show");
        });
        menu.classList.toggle("show");
      });
    });

    document.addEventListener("click", () => {
      document.querySelectorAll(".dropdown-menu.show").forEach((openMenu) => {
        openMenu.classList.remove("show");
      });
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const sectionTriggers = document.querySelectorAll("[data-section]");
  const sections = document.querySelectorAll(".fase-seccion");

  function showSection(sectionId) {
    const target = document.getElementById(`sec-${sectionId}`);
    if (!target) return;

    sections.forEach((sec) => sec.classList.remove("active"));
    target.classList.add("active");

    sectionTriggers.forEach((el) => {
      el.classList.toggle("is-active", el.dataset.section === sectionId);
    });
  }

  sectionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const targetId = trigger.dataset.section;
      if (!targetId) return;

      event.preventDefault();
      showSection(targetId);
    });
  });

  // Respaldo por si Bootstrap JS no carga (ej. sin conexión a internet)
  if (typeof window.bootstrap === "undefined") {
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

    dropdownToggles.forEach((toggle) => {
      toggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const menu = toggle.nextElementSibling;
        if (!menu) return;

        document.querySelectorAll(".dropdown-menu.show").forEach((openMenu) => {
          if (openMenu !== menu) openMenu.classList.remove("show");
        });
        menu.classList.toggle("show");
      });
    });

    document.addEventListener("click", () => {
      document.querySelectorAll(".dropdown-menu.show").forEach((openMenu) => {
        openMenu.classList.remove("show");
      });
    });
  }
});

