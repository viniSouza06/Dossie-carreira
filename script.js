const PROJECT_NAME = "Licitações para MEIs";
const PERSONAL_EMAIL = "macedovinicius670@gmail.com";
const CURRICULUM_URL = "https://docs.google.com/document/d/1Ets95qO_7xFjlXx0yDrSinnm1w2spblSUygAdJTybeo/edit?usp=sharing";
const FIGMA_URL = "https://www.figma.com/proto/ZrRvp8weh4ASUKoE4zaqAz/projeto-5---grupo-7?node-id=46-3843&p=f&t=2y3GeqYfpzHrTBFP-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=46%3A3698";

const PROJECT_REPOSITORIES = {
  frontend: "https://github.com/henryzera/front-projeto-integrador.git",
  data: "https://github.com/hailtonneto/CESAR-Engenharia-de-Dados"
};

document.querySelectorAll("[data-project-name]").forEach((element) => {
  element.textContent = PROJECT_NAME;
});

document.querySelectorAll("[data-repo-link]").forEach((link) => {
  const repoKey = link.dataset.repoLink;

  if (PROJECT_REPOSITORIES[repoKey]) {
    link.href = PROJECT_REPOSITORIES[repoKey];
  }
});

document.querySelectorAll("[data-personal-email]").forEach((element) => {
  element.textContent = PERSONAL_EMAIL;

  if (element.tagName === "A") {
    element.href = `mailto:${PERSONAL_EMAIL}`;
  }
});

document.querySelectorAll("[data-curriculum-link]").forEach((link) => {
  link.href = CURRICULUM_URL;
});

document.querySelectorAll("[data-figma-link]").forEach((link) => {
  link.href = FIGMA_URL;
});

document.querySelectorAll("[data-copy-email]").forEach((link) => {
  link.addEventListener("click", async (event) => {
    if (!navigator.clipboard) {
      return;
    }

    event.preventDefault();

    try {
      await navigator.clipboard.writeText(PERSONAL_EMAIL);
      const originalText = link.textContent;
      link.textContent = "E-mail copiado";

      setTimeout(() => {
        link.textContent = originalText;
      }, 1800);
    } catch {
      window.location.href = `mailto:${PERSONAL_EMAIL}`;
    }
  });
});

document.querySelectorAll('[aria-disabled="true"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const backToTop = document.querySelector(".back-to-top");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 520);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
