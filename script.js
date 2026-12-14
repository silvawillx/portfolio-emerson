document.documentElement.classList.remove("no-js");

// Menu no celular
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");

toggle.addEventListener("click", () => {
  const aberto = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(aberto));
  toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    if (menu.classList.contains("is-open")) toggle.click();
  })
);

// Borda da barra ao rolar
const nav = document.querySelector(".nav");
const marcarRolagem = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", marcarRolagem, { passive: true });
marcarRolagem();

// Seções aparecem ao rolar
const revelar = new IntersectionObserver(
  (entradas) =>
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        revelar.unobserve(e.target);
      }
    }),
  { threshold: 0.08 }
);
document.querySelectorAll(".reveal").forEach((el) => revelar.observe(el));

// Item do menu ativo conforme a seção visível
const linksMenu = [...menu.querySelectorAll('a[href^="#"]')];
const ativo = new IntersectionObserver(
  (entradas) =>
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      linksMenu.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`));
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("main section[id]").forEach((s) => ativo.observe(s));

// Ano do rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
