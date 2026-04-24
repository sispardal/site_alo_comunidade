const dadosProjetos = [
  {
    icon: "fa-book",
    title: "Educação",
    text: "Reforço escolar e cursos para jovens.",
  },
  {
    icon: "fa-music",
    title: "Cultura",
    text: "Parceria com a Rádio Web Super Crystal.",
  },
  {
    icon: "fa-futbol",
    title: "Esporte",
    text: "Escolinhas gratuitas na comunidade.",
  },
  {
    icon: "fa-heart",
    title: "Saúde",
    text: "Parceria com Consultório Popular.",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  renderProjetos();
  initReveal();
  initMenuMobile();
  initHeaderScroll();
  loadParticles();
});

/* =========================
   1. PROJETOS
========================= */
function renderProjetos() {
  const container = document.getElementById("grid-projetos");
  if (!container) return;

  container.innerHTML = dadosProjetos
    .map(
      (p) => `
        <div class="card reveal">
          <i class="fas ${p.icon}" style="font-size: 2rem; color: var(--primary); margin-bottom: 15px;"></i>
          <h3>${p.title}</h3>
          <p>${p.text}</p>
        </div>
      `
    )
    .join("");
}

/* =========================
   2. ANIMAÇÃO (REVEAL)
========================= */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target); // performance
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* =========================
   3. MENU MOBILE
========================= */
function initMenuMobile() {
  const menuToggle = document.getElementById("mobile-menu");
  const navLinks = document.querySelector(".nav-links");

  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
  });
}

/* =========================
   4. HEADER SCROLL (OTIMIZADO)
========================= */
function initHeaderScroll() {
  const header = document.getElementById("main-header");
  const logo = document.getElementById("logo-img");

  if (!header || !logo) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
      logo.style.height = "45px";
    } else {
      header.classList.remove("scrolled");
      logo.style.height = "70px";
    }
  });
}

/* =========================
   5. PARTICLES (CARREGAMENTO INTELIGENTE)
========================= */
function loadParticles() {
  const hero = document.getElementById("particles-js");
  if (!hero) return;

  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js";

  script.onload = () => {
    particlesJS("particles-js", {
      particles: {
        number: { value: 50 },
        color: { value: "#ffffff" },
        opacity: { value: 0.2 },
        size: { value: 3 },
        line_linked: { enable: true, opacity: 0.1 },
        move: { enable: true, speed: 1.5 },
      },
    });
  };

  document.head.appendChild(script);
}

/* =========================
   6. MODAL
========================= */
function abrirModalDoacao() {
  document.getElementById("modal-doacao").style.display = "block";
}

function fecharModalDoacao() {
  document.getElementById("modal-doacao").style.display = "none";
}

function processarDoacao(valor) {
  alert(`Obrigado! Redirecionando para pagamento de R$ ${valor},00...`);
  fecharModalDoacao();
}

/* =========================
   7. FECHAR MODAL AO CLICAR FORA
========================= */
window.addEventListener("click", (e) => {
  const modal = document.getElementById("modal-doacao");
  if (e.target === modal) {
    fecharModalDoacao();
  }
});