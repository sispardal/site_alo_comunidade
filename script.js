// 1. DADOS DOS PROJETOS (Centralizado aqui para evitar repetição no HTML)
const dadosProjetos = [
  {
    icon: "fa-book",
    title: "Educação",
    text: "Reforço escolar e cursos para jovens da região.",
  },
  {
    icon: "fa-gavel",
    title: "Cidadania",
    text: "Assistência social e orientação jurídica básica.",
  },
  {
    icon: "fa-futbol",
    title: "Esporte",
    text: "Escolinha de futebol e artes marciais gratuitas.",
  },
  {
    icon: "fa-heart",
    title: "Saúde",
    text: "Palestras preventivas e apoio psicológico comunitário.",
  },
];

// 2. FUNÇÃO PARA CRIAR CARDS AUTOMATICAMENTE
function renderizarProjetos() {
  const container = document.getElementById("grid-projetos");
  if (!container) return;

  container.innerHTML = dadosProjetos
    .map(
      (proj) => `
        <div class="card reveal">
            <i class="fas ${proj.icon}" style="font-size: 2rem; color: var(--primary); margin-bottom: 15px;"></i>
            <h3>${proj.title}</h3>
            <p>${proj.text}</p>
        </div>
    `,
    )
    .join("");
}

// 3. ANIMAÇÃO DE SCROLL (REVEAL)
function handleScroll() {
  const elements = document.querySelectorAll(".reveal");
  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add("active");
    }
  });
}

// 4. INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", () => {
  renderizarProjetos();
  handleScroll(); // Checa se algum item já deve aparecer

  window.addEventListener("scroll", () => {
    handleScroll();
    // Efeito no Header
    const header = document.getElementById("main-header");
    header.style.padding = window.scrollY > 50 ? "0.5rem 0" : "1rem 0";
    header.style.background =
      window.scrollY > 50 ? "rgba(0,45,90,0.95)" : "var(--secondary)";
  });

  // Carregamento de Partículas Externas
  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js";
  script.onload = () => {
    particlesJS("particles-js", {
      particles: {
        number: { value: 60 },
        color: { value: "#ffffff" },
        opacity: { value: 0.2 },
        size: { value: 3 },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#ffffff",
          opacity: 0.1,
        },
        move: { enable: true, speed: 2 },
      },
    });
  };
  document.head.appendChild(script);
});
// Funções do Modal
function abrirModalDoacao() {
  document.getElementById("modal-doacao").style.display = "block";
}

function fecharModalDoacao() {
  document.getElementById("modal-doacao").style.display = "none";
}

// Simulação de Integração com API de Pagamento
async function processarDoacao(valor) {
  const btn = event.target;
  btn.innerText = "Processando...";
  btn.disabled = true;

  console.log(`Iniciando checkout para o valor de R$ ${valor},00...`);

  // Simulando uma chamada de rede (Micro serviço)
  setTimeout(() => {
    alert(
      `Obrigado! Você será redirecionado para o ambiente seguro para completar sua doação de R$ ${valor}.`,
    );

    // Exemplo de redirecionamento real:
    // window.location.href = "https://link-de-pagamento.com/isjc-" + valor;

    fecharModalDoacao();
    btn.innerText = `R$ ${valor}`;
    btn.disabled = false;
  }, 1500);
}

// Fechar modal se clicar fora dele
window.onclick = function (event) {
  const modal = document.getElementById("modal-doacao");
  if (event.target == modal) {
    fecharModalDoacao();
  }
};
window.addEventListener("scroll", () => {
  const logoImg = document.getElementById("logo-img");
  if (window.scrollY > 50) {
    logoImg.style.height = "40px"; // Diminui levemente a logo ao rolar
  } else {
    logoImg.style.height = "50px"; // Tamanho normal
  }
});
