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
  // 1. Renderizar Projetos
  const container = document.getElementById("grid-projetos");
  if (container) {
    container.innerHTML = dadosProjetos
      .map(
        (p) => `
            <div class="card reveal">
                <i class="fas ${p.icon}" style="font-size: 2rem; color: var(--primary); margin-bottom: 15px;"></i>
                <h3>${p.title}</h3>
                <p>${p.text}</p>
            </div>
        `,
      )
      .join("");
  }

  // 2. Animação de Scroll (Reveal) usando Intersection Observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // 3. Menu Mobile
  const menuToggle = document.getElementById("mobile-menu");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle) {
    menuToggle.onclick = () => {
      navLinks.classList.toggle("active");
      menuToggle.querySelector("i").classList.toggle("fa-bars");
      menuToggle.querySelector("i").classList.toggle("fa-times");
    };
  }

  // 4. Efeito Header e Logo no Scroll
  window.onscroll = () => {
    const header = document.getElementById("main-header");
    const logo = document.getElementById("logo-img");
    if (window.scrollY > 50) {
      header.style.background = "rgba(0, 45, 90, 0.95)";
      header.style.padding = "5px 0";
      logo.style.height = "40px";
    } else {
      header.style.background = "var(--secondary)";
      header.style.padding = "15px 0";
      logo.style.height = "50px";
    }
  };

  // 5. Partículas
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
});

// Funções do Modal (Globais para o onclick do HTML)
function abrirModalDoacao() {
  document.getElementById("modal-doacao").style.display = "block";
}
function fecharModalDoacao() {
  document.getElementById("modal-doacao").style.display = "none";
}
function processarDoacao(v) {
  alert(`Obrigado! Redirecionando para o pagamento seguro de R$ ${v},00...`);
  fecharModalDoacao();
}
window.onclick = (e) => {
  const m = document.getElementById("modal-doacao");
  if (e.target == m) fecharModalDoacao();
};
