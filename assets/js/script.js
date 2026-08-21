const sections = document.querySelectorAll("main > section, main > footer");
const links = document.querySelectorAll("nav a");

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting);
    if (!visible) return;

    links.forEach((link) => {
      link.classList.toggle("is-active", link.hash === `#${visible.target.id}`);
    });
  },
  { threshold: 0.55 },
);

sections.forEach((section) => observer.observe(section));

const visualSections = document.querySelectorAll(".about, .services");

document.body.classList.add("has-visual-motion");

const visualObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const visuals = entry.target.querySelectorAll(".page-visual");
      visuals.forEach((visual) => {
        visual.classList.toggle("is-visible", entry.isIntersecting);
      });
    });
  },
  { threshold: 0.35 },
);

visualSections.forEach((section) => visualObserver.observe(section));

const mobileViewport = window.matchMedia("(max-width: 720px)");

document.querySelectorAll(".sticker").forEach((sticker) => {
  sticker.addEventListener("click", () => {
    if (mobileViewport.matches) return;

    sticker.classList.remove("is-moving");
    void sticker.offsetWidth;
    sticker.classList.add("is-moving");
  });

  sticker.addEventListener("animationend", () => {
    sticker.classList.remove("is-moving");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
