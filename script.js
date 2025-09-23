// Script para animações e funcionalidades básicas
document.addEventListener('DOMContentLoaded', function() {
  // Animação de fade-in para elementos ao rolar a página
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.1 });
  
  fadeElements.forEach(element => {
    fadeInObserver.observe(element);
  });
  
  // Alternar spoilers
  const toggleSpoilerBtn = document.getElementById('toggleSpoiler');
  const spoilerContent = document.getElementById('spoiler');
  
  if (toggleSpoilerBtn && spoilerContent) {
    toggleSpoilerBtn.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      spoilerContent.setAttribute('aria-hidden', isExpanded);
      
      // Alterar texto do botão
      if (isExpanded) {
        this.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Mostrar spoilers';
      } else {
        this.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Ocultar spoilers';
      }
    });
  }
  
  // Alternar tema de alto contraste
  const toggleThemeBtn = document.getElementById('toggleTheme');
  if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      document.body.classList.toggle('high-contrast');
      
      // Alterar texto do link
      if (document.body.classList.contains('high-contrast')) {
        this.textContent = 'Reduzir contraste';
      } else {
        this.textContent = 'Aumentar contraste';
      }
    });
  }
  
  // Modal de trailer (simulação)
  const trailerBtn = document.getElementById('btnTrailer');
  const modalVideo = document.getElementById('modalVideo');
  
  if (trailerBtn && modalVideo) {
    trailerBtn.addEventListener('click', function() {
      // Simulando a abertura de um modal com trailer
      modalVideo.showModal();
      document.getElementById('ytFrame').src = "https://www.youtube.com/embed/WxjeV10H1F0"; // Trailer oficial
    });
  }
  
  // Fechar modal ao clicar no botão de fechar
  const closeModalBtn = document.querySelector('.close-btn');
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', function() {
      document.getElementById('ytFrame').src = "";
      modalVideo.close();
    });
  }
  
  // Galeria de imagens com lightbox
  const galleryImages = document.querySelectorAll('#gallery img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('img');
  
  galleryImages.forEach(img => {
    img.addEventListener('click', function() {
      lightboxImg.src = this.src;
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });
  
  // Fechar lightbox ao clicar fora da imagem
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
  
  // Funcionalidade das abas
  const setupTabs = () => {
    document.querySelectorAll('[role="tablist"]').forEach(tablist => {
      const tabs = tablist.querySelectorAll('[role="tab"]');
      const tabPanels = tablist.parentElement.querySelectorAll('[role="tabpanel"]');
      
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          // Atualizar estado das abas
          tabs.forEach(t => t.setAttribute('aria-selected', 'false'));
          tab.setAttribute('aria-selected', 'true');
          
          // Mostrar painel correspondente
          const panelId = tab.getAttribute('aria-controls');
          tabPanels.forEach(panel => {
            panel.setAttribute('aria-hidden', panel.id !== panelId);
          });
        });
      });
    });
  };
  
  setupTabs();
});

document.addEventListener('DOMContentLoaded', function() {
  // Configuração dos tabs
  const setupTabs = (card) => {
      const tabList = card.querySelector('[role="tablist"]');
      const tabs = card.querySelectorAll('[role="tab"]');
      const tabPanels = card.querySelectorAll('[role="tabpanel"]');
      
      tabs.forEach((tab, index) => {
          tab.addEventListener('click', () => {
              // Atualizar estado dos tabs
              tabs.forEach(t => t.setAttribute('aria-selected', 'false'));
              tab.setAttribute('aria-selected', 'true');
              
              // Mostrar painel correspondente
              tabPanels.forEach(panel => panel.setAttribute('aria-hidden', 'true'));
              const panelId = tab.getAttribute('aria-controls');
              const panel = card.querySelector(`#${panelId}`);
              panel.setAttribute('aria-hidden', 'false');
          });
      });
  };
  
  // Configuração dos GIFs individuais
  const setupGifs = () => {
      const imageContainers = document.querySelectorAll('.image-container');
      
      imageContainers.forEach(container => {
          let isPlaying = false;
          const staticImg = container.getAttribute('data-static');
          const gifSrc = container.getAttribute('data-gif');
          const img = container.querySelector('img');
          const playIcon = container.querySelector('.play-icon');
          
          container.addEventListener('click', function() {
              if (isPlaying) {
                  // Voltar para imagem estática
                  img.src = staticImg;
                  container.classList.remove('playing');
              } else {
                  // Iniciar GIF
                  img.src = gifSrc;
                  container.classList.add('playing');
              }
              isPlaying = !isPlaying;
          });
      });
  };
  

  document.querySelectorAll('.card').forEach(setupTabs);
  setupGifs();
});

const canvas = document.getElementById("sporesCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Criar partículas
class Spore {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + Math.random() * 80;
    this.size = Math.random() * 1 + 1;
    this.speed = Math.random() * 0.2 + 0.2;
    this.alpha = Math.random() * 0.6 + 0.2;
  }

  update() {
    this.y -= this.speed;
    if (this.y < -10) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = `rgba(180,255,150,${this.alpha})`;
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

const spores = Array.from({ length: 40 }, () => new Spore());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  spores.forEach(spore => {
    spore.update();
    spore.draw();
  });
  requestAnimationFrame(animate);
}
animate();
