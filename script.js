// ===== SLIDER DE DEPOIMENTOS =====
let slideAtual = 1;
const totalSlides = 3;

function currentSlide(n) {
  showSlide(slideAtual = n);
}

function showSlide(n) {
  const slides = document.getElementsByClassName("depoimento");
  const dots = document.getElementsByClassName("slider-dot");

  if (n > totalSlides) { slideAtual = 1; }
  if (n < 1) { slideAtual = totalSlides; }

  // Esconder todos os slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("ativo");
  }

  // Remover classe ativo de todos os dots
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("ativo");
  }

  // Mostrar slide atual e ativar dot correspondente
  if (slides[slideAtual - 1]) {
    slides[slideAtual - 1].classList.add("ativo");
  }
  if (dots[slideAtual - 1]) {
    dots[slideAtual - 1].classList.add("ativo");
  }
}

// Auto-play do slider
function autoSlide() {
  slideAtual++;
  if (slideAtual > totalSlides) {
    slideAtual = 1;
  }
  showSlide(slideAtual);
}

// ===== SMOOTH SCROLLING PARA LINKS INTERNOS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== ANIMAÇÃO DE SCROLL REVEAL =====
function revealOnScroll() {
  const reveals = document.querySelectorAll('.beneficio-card, .servico-card, .portfolio-item');
  reveals.forEach(reveal => {
    const windowHeight = window.innerHeight;
    const elementTop = reveal.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      reveal.classList.add('reveal-active');
    }
  });
}

// CSS para animação de reveal
const style = document.createElement('style');
style.textContent = `
.beneficio-card, .servico-card, .portfolio-item {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease;
}
.reveal-active {
  opacity: 1 !important;
  transform: translateY(0) !important;
}
`;
document.head.appendChild(style);

// ===== FORMULÁRIO DE NEWSLETTER =====
document.addEventListener('DOMContentLoaded', function () {
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const email = this.querySelector('input[type="email"]').value;
      const button = this.querySelector('.btn');
      const originalText = button.textContent;

      // Validação básica de email
      if (!email || !email.includes('@')) {
        alert('Por favor, insira um email válido.');
        return;
      }

      // Simular envio
      button.textContent = 'Enviando...';
      button.disabled = true;

      setTimeout(() => {
        button.textContent = 'Inscrito!';
        button.style.background = '#28a745';

        setTimeout(() => {
          button.textContent = originalText;
          button.disabled = false;
          button.style.background = '';
          this.querySelector('input[type="email"]').value = '';
        }, 2000);
      }, 1500);
    });
  }
});

// ===== CONTADOR DE VISITANTES (OPCIONAL) =====
function updateVisitorCounter() {
  let visitors = localStorage.getItem('visitors') || 0;
  visitors = parseInt(visitors) + 1;
  localStorage.setItem('visitors', visitors);
  console.log(`Visitante número: ${visitors}`);
}

// ===== LAZY LOADING PARA IMAGENS =====
function lazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });
  images.forEach(img => imageObserver.observe(img));
}

// ===== FUNÇÃO PARA BOTÕES CTA =====
function setupCTAButtons() {
  const ctaButtons = document.querySelectorAll('.btn');
  ctaButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      // Adicionar efeito de ripple
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

// CSS para efeito ripple
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
.btn {
  position: relative;
  overflow: hidden;
}
.ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: scale(0);
  animation: ripple-animation 0.6s linear;
  pointer-events: none;
}
@keyframes ripple-animation {
  to {
    transform: scale(4);
    opacity: 0;
  }
}
`;
document.head.appendChild(rippleStyle);

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function () {
  updateVisitorCounter();
  lazyLoadImages();
  setupCTAButtons();

  // Iniciar auto-play a cada 5 segundos
  setInterval(autoSlide, 5000);
  showSlide(slideAtual);

  // Executar reveal no carregamento
  revealOnScroll();

  // Classe carregamento concluído
  document.body.classList.add('loaded');
});

// ===== PERFORMANCE MONITORING =====
window.addEventListener('load', function () {
  const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
  console.log(`Página carregada em: ${loadTime}ms`);
});

// ===== PREVENÇÃO DE SPAM NOS FORMULÁRIOS =====
let formSubmissionCount = 0;
const maxSubmissions = 3;
const timeWindow = 300000; // 5 minutos

function checkSpamProtection() {
  const now = Date.now();
  const lastSubmission = localStorage.getItem('lastFormSubmission');

  if (lastSubmission && (now - lastSubmission) > timeWindow) {
    formSubmissionCount = 0;
  }

  if (formSubmissionCount >= maxSubmissions) {
    alert('Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.');
    return false;
  }

  formSubmissionCount++;
  localStorage.setItem('lastFormSubmission', now);
  return true;
}

// ===== DETECÇÃO DE DISPOSITIVO MÓVEL =====
function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

if (isMobile()) {
  document.body.classList.add('mobile-device');
}

// ===== OTIMIZAÇÃO DE SCROLL =====
let ticking = false;

function updateScrollElements() {
  revealOnScroll();
  ticking = false;
}

function requestScrollUpdate() {
  if (!ticking) {
    requestAnimationFrame(updateScrollElements);
    ticking = true;
  }
}

window.addEventListener('scroll', requestScrollUpdate);

// ===== FUNÇÕES AUXILIARES =====
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function simulateFormSubmission() {
  return new Promise((resolve) => setTimeout(resolve, 2000));
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-message">${message}</span>
      <button class="notification-close">&times;</button>
    </div>
  `;

  document.body.appendChild(notification);

  // Mostrar notificação
  setTimeout(() => notification.classList.add('show'), 100);

  // Auto-remover após 5 segundos
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 5000);

  // Remover manualmente
  notification.querySelector('.notification-close').addEventListener('click', () => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  });
}

// ===== ANIMAÇÃO CONTADORES =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    let count = 0;
    const increment = target / 100;

    const updateCount = () => {
      if (count < target) {
        count += increment;
        counter.textContent = Math.ceil(count);
        setTimeout(updateCount, 20);
      } else {
        counter.textContent = target;
      }
    };
    updateCount();
  });
}

// ===== LAZY LOADING =====
function initLazyLoading() {
  const images = document.querySelectorAll('img');
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.classList.add('fade-in');
        observer.unobserve(img);
      }
    });
  });
  images.forEach(img => imageObserver.observe(img));
}

// ===== SCROLL PROGRESS BAR =====
function createScrollProgressBar() {
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    progressBar.style.width = scrollPercentage + '%';
  });
}

// ===== BOTÃO VOLTAR AO TOPO =====
function createBackToTopButton() {
  const backToTop = document.createElement('button');
  backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
  backToTop.className = 'back-to-top';
  backToTop.setAttribute('aria-label', 'Voltar ao topo');
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.getElementById('navbar');
  const mobileMenu = document.getElementById('mobile-menu');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Navbar scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Menu mobile
  mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Contadores
  const statsSection = document.querySelector('.estatisticas');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          statsObserver.unobserve(entry.target);
        }
      });
    });
    statsObserver.observe(statsSection);
  }

  // Modal de contato
  const modal = document.getElementById('contactModal');
  const ctaButtons = document.querySelectorAll('.btn-open-modal'); // classe específica
  const closeModal = document.querySelector('.close');

  ctaButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.style.display = 'block';
      document.body.style.overflow = 'hidden';
    });
  });

  closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  });

  // Formulário
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const submitBtn = this.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const tipoEvento = document.getElementById('tipoEvento').value;
    const mensagem = document.getElementById('mensagem').value.trim();

    if (!nome || !email || !telefone || !tipoEvento || !mensagem) {
      showNotification('Por favor, preencha todos os campos.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showNotification('Por favor, insira um email válido.', 'error');
      return;
    }

    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    try {
      await simulateFormSubmission();
      showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
      contactForm.reset();
      setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }, 2000);
    } catch (error) {
      showNotification('Erro ao enviar mensagem. Tente novamente.', 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  // Extras
  initLazyLoading();
  createScrollProgressBar();
  createBackToTopButton();
});

// ===== CHATBOT SIMPLES =====
function createChatbot() {
  const chatbot = document.createElement('div');

  chatbot.innerHTML = `
    <div class="chatbot-container" id="chatbot" style="display:none;">
      <div class="chatbot-header">
        <h4>💬 Precisa de ajuda?</h4>
        <button class="chatbot-close">&times;</button>
      </div>
      <div class="chatbot-body">
        <div class="chatbot-message bot">
          Olá! Como posso ajudá-la com seu evento? 😊
        </div>
      </div>
      <div class="chatbot-footer">
        <input type="text" placeholder="Digite sua mensagem..." id="chatInput">
        <button id="sendMessage">📤</button>
      </div>
    </div>
    <button class="chatbot-trigger" id="chatTrigger">💬</button>
  `;

  document.body.appendChild(chatbot);

  // Lógica do chatbot
  const trigger = document.getElementById('chatTrigger');
  const container = document.getElementById('chatbot');
  const closeBtn = document.querySelector('.chatbot-close');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendMessage');

  trigger.addEventListener('click', () => {
    container.style.display = 'block';
    trigger.style.display = 'none';
  });

  closeBtn.addEventListener('click', () => {
    container.style.display = 'none';
    trigger.style.display = 'block';
  });

  sendBtn.addEventListener('click', sendMessage);

  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  function sendMessage() {
    const message = input.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    input.value = '';

    setTimeout(() => {
      const response = getBotResponse(message);
      addMessage(response, 'bot');
    }, 1000);
  }

  function addMessage(text, sender) {
    const body = document.querySelector('.chatbot-body');
    const message = document.createElement('div');
    message.className = `chatbot-message ${sender}`;
    message.textContent = text;
    body.appendChild(message);
    body.scrollTop = body.scrollHeight;
  }

  function getBotResponse(message) {
    const responses = {
      'preço': 'Nossos pacotes começam a partir de R$ 500. Gostaria de agendar uma conversa para um orçamento personalizado?',
      'casamento': 'Especializamos em casamentos únicos e personalizados! Que tipo de cerimônia você tem em mente?',
      'contato': 'Você pode me contatar pelo WhatsApp (11) 99999-9999 ou pelo email contato@cerimonialista.com',
      'serviços': 'Oferecemos consultoria, assessoria parcial e assessoria completa. Qual seria ideal para você?'
    };

    const lowMessage = message.toLowerCase();
    for (let key in responses) {
      if (lowMessage.includes(key)) {
        return responses[key];
      }
    }
    return 'Interessante! Para te ajudar melhor, que tal agendar uma conversa? Clique em "Agende uma conversa gratuita" 😊';
  }
}

// ===== INTEGRAÇÃO COM WHATSAPP =====
function createWhatsAppButton() {
  const whatsapp = document.createElement('a');
  whatsapp.href = 'https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre seus serviços de cerimonial.';
  whatsapp.target = '_blank';
  whatsapp.className = 'whatsapp-float';
  whatsapp.innerHTML = '<i class="fab fa-whatsapp"></i>';
  whatsapp.setAttribute('aria-label', 'Conversar no WhatsApp');
  document.body.appendChild(whatsapp);
}

// Inicializar funcionalidades premium
document.addEventListener('DOMContentLoaded', function () {
  createChatbot();
  createWhatsAppButton();
});

// ===== FAQ ACCORDION =====
document.addEventListener('DOMContentLoaded', function() {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const faqAnswer = faqItem.querySelector('.faq-answer');

      // Fechar outros itens
      faqQuestions.forEach(otherQuestion => {
        if (otherQuestion !== question) {
          otherQuestion.classList.remove('active');
          otherQuestion.parentElement.querySelector('.faq-answer').classList.remove('active');
        }
      });

      // Toggle atual
      question.classList.toggle('active');
      faqAnswer.classList.toggle('active');
    });
  });

  // Inicializar otimizações de imagens
  optimizeImages();
});

// ===== ANALYTICS E TRACKING (OPCIONAL) =====
function trackEvent(eventName, eventData = {}) {
  // Integração com Google Analytics ou similar
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, eventData);
  }

  // Log para desenvolvimento (corrigido template string)
  console.log(`Evento: ${eventName}`, eventData);
}

// Rastrear cliques em CTAs
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    trackEvent('cta_click', {
      button_text: btn.textContent.trim(),
      button_location: btn.closest('section')?.className || 'unknown'
    });
  });
});

// ===== OTIMIZAÇÃO DE IMAGENS =====
function optimizeImages() {
  const images = document.querySelectorAll('img');

  images.forEach(img => {
    // Lazy loading nativo
    img.loading = 'lazy';

    // Adicionar placeholder enquanto carrega
    img.addEventListener('load', () => {
      img.classList.add('loaded');
    });

    img.addEventListener('error', () => {
      img.src = 'https://via.placeholder.com/400x300/E8D5C4/8B4A6B?text=Imagem+Indisponível';
    });
  });
}

// ===== PRELOADER =====
document.body.style.overflow = 'hidden'; // Bloquear scroll durante preloader

window.addEventListener('load', function() {
  const preloader = document.getElementById('preloader');

  setTimeout(() => {
    if (preloader) {
      preloader.classList.add('fade-out');

      setTimeout(() => {
        preloader.style.display = 'none';
        document.body.style.overflow = 'auto';
      }, 500);
    }
  }, 2000); // 2 segundos de exibição
});

// ===== SISTEMA DE COOKIES =====
document.addEventListener('DOMContentLoaded', function() {
  const cookieNotice = document.getElementById('cookieNotice');
  const acceptBtn = document.getElementById('acceptCookies');
  const rejectBtn = document.getElementById('rejectCookies');

  if (!localStorage.getItem('cookiesAccepted') && cookieNotice) {
    setTimeout(() => {
      cookieNotice.classList.add('show');
    }, 3000);
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('cookiesAccepted', 'true');
      cookieNotice.classList.remove('show');
      initAnalytics(); // Iniciar tracking
    });
  }

  if (rejectBtn) {
    rejectBtn.addEventListener('click', () => {
      localStorage.setItem('cookiesAccepted', 'false');
      cookieNotice.classList.remove('show');
    });
  }
});

// ===== BLOG CARDS INTERATIVOS =====
document.addEventListener('DOMContentLoaded', function() {
  const blogCards = document.querySelectorAll('.blog-card');

  blogCards.forEach(card => {
    card.addEventListener('click', function() {
      const title = this.querySelector('h3')?.textContent || 'Artigo';
      showNotification(`Artigo "${title}" será disponibilizado em breve!`, 'info');
      trackEvent('blog_click', { article_title: title });
    });
  });
});

// ===== SISTEMA DE ANALYTICS AVANÇADO =====
function initAnalytics() {
  const startTime = Date.now();

  window.addEventListener('beforeunload', () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    trackEvent('page_time', { seconds: timeSpent });
  });

  let maxScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollPercent = Math.round(
      (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
    );
    if (scrollPercent > maxScroll) {
      maxScroll = scrollPercent;
      if (maxScroll >= 25 && !window.scrollTracked25) { trackEvent('scroll_depth', { percent: 25 }); window.scrollTracked25 = true; }
      if (maxScroll >= 50 && !window.scrollTracked50) { trackEvent('scroll_depth', { percent: 50 }); window.scrollTracked50 = true; }
      if (maxScroll >= 75 && !window.scrollTracked75) { trackEvent('scroll_depth', { percent: 75 }); window.scrollTracked75 = true; }
      if (maxScroll >= 90 && !window.scrollTracked90) { trackEvent('scroll_depth', { percent: 90 }); window.scrollTracked90 = true; }
    }
  });
}

// ===== EASTER EGG DIVERTIDO =====
let clickCount = 0;
document.addEventListener('DOMContentLoaded', function() {
  const logo = document.querySelector('.nav-logo h3');
  if (logo) {
    logo.addEventListener('click', () => {
      clickCount++;
      if (clickCount === 5) {
        showNotification('🎉 Você descobriu nosso segredo! Ganhe 10% de desconto com o código: DESCOBRIDOR', 'success');
        document.body.style.animation = 'rainbow 2s ease';
        setTimeout(() => { document.body.style.animation = ''; }, 2000);
      }
    });
  }

  // ===== CSS para efeito rainbow =====
  const rainbowStyle = document.createElement('style');
  rainbowStyle.textContent = `
  @keyframes rainbow {
    0% { filter: hue-rotate(0deg); }
    25% { filter: hue-rotate(90deg); }
    50% { filter: hue-rotate(180deg); }
    75% { filter: hue-rotate(270deg); }
    100% { filter: hue-rotate(360deg); }
  }`;
  document.head.appendChild(rainbowStyle);
});

// ===== SISTEMA DE FEEDBACK RÁPIDO =====
function createFeedbackWidget() {
  const feedback = document.createElement('div');
  feedback.innerHTML = `
  <div class="feedback-widget" id="feedbackWidget">
    <button class="feedback-trigger" id="feedbackTrigger">💬 Feedback</button>
    <div class="feedback-content" id="feedbackContent">
      <h4>Como está sendo sua experiência?</h4>
      <div class="feedback-options">
        <button class="feedback-btn positive" data-feedback="positive">😊 Ótima</button>
        <button class="feedback-btn neutral" data-feedback="neutral">😐 OK</button>
        <button class="feedback-btn negative" data-feedback="negative">😞 Ruim</button>
      </div>
      <textarea placeholder="Deixe um comentário (opcional)" id="feedbackComment"></textarea>
      <button class="btn btn-small" id="submitFeedback">Enviar</button>
    </div>
  </div>`;
  document.body.appendChild(feedback);

  const trigger = document.getElementById('feedbackTrigger');
  const widget = document.getElementById('feedbackWidget');
  const content = document.getElementById('feedbackContent');

  trigger.addEventListener('click', () => widget.classList.toggle('active'));

  document.querySelectorAll('.feedback-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.feedback-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  document.getElementById('submitFeedback').addEventListener('click', () => {
    const selected = document.querySelector('.feedback-btn.selected');
    const comment = document.getElementById('feedbackComment').value;
    if (selected) {
      const feedbackType = selected.getAttribute('data-feedback');
      trackEvent('feedback_submitted', { type: feedbackType, comment });
      showNotification('Obrigada pelo seu feedback! 💖', 'success');
      widget.classList.remove('active');
      selected.classList.remove('selected');
      document.getElementById('feedbackComment').value = '';
    }
  });

  // ===== CSS do widget =====
  const feedbackStyle = document.createElement('style');
  feedbackStyle.textContent = `
  .feedback-widget { position: fixed; left: 20px; top: 50%; transform: translateY(-50%); z-index: 1500; }
  .feedback-trigger { background: var(--cor-secundaria); color: white; border: none; padding: 10px 15px; border-radius: 0 25px 25px 0; cursor: pointer; font-size: 14px; font-weight: 600; writing-mode: vertical-rl; text-orientation: mixed; transition: all 0.3s ease; }
  .feedback-trigger:hover { background: var(--cor-primaria); padding-left: 20px; }
  .feedback-content { position: absolute; left: 100%; top: 0; background: white; padding: 20px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); width: 300px; transform: translateX(-20px); opacity: 0; visibility: hidden; transition: all 0.3s ease; }
  .feedback-widget.active .feedback-content { transform: translateX(10px); opacity: 1; visibility: visible; }
  .feedback-content h4 { margin: 0 0 15px 0; color: var(--cor-primaria); font-family: var(--fonte-titulo); }
  .feedback-options { display: flex; gap: 10px; margin-bottom: 15px; }
  .feedback-btn { flex: 1; padding: 8px; border: 2px solid #eee; background: white; border-radius: 10px; cursor: pointer; font-size: 12px; transition: all 0.3s ease; }
  .feedback-btn:hover { border-color: var(--cor-secundaria); }
  .feedback-btn.selected { border-color: var(--cor-primaria); background: var(--cor-terciaria); }
  .feedback-content textarea { width: 100%; height: 60px; padding: 10px; border: 1px solid #ddd; border-radius: 8px; resize: none; margin-bottom: 15px; font-family: var(--fonte-texto); }
  @media (max-width: 768px) { .feedback-widget { left: 10px; } .feedback-content { width: 250px; } }`;
  document.head.appendChild(feedbackStyle);
}

document.addEventListener('DOMContentLoaded', createFeedbackWidget);

// ===== OTIMIZAÇÃO FINAL DE PERFORMANCE =====
document.addEventListener('DOMContentLoaded', function() {
  const criticalImages = [
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
  ];

  criticalImages.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  if (navigator.getBattery) {
    navigator.getBattery().then(battery => {
      if (battery.level < 0.2) document.body.classList.add('low-battery');
    });
  }

  // CSS modo economia de bateria
  const batteryStyle = document.createElement('style');
  batteryStyle.textContent = `
  .low-battery * { animation-duration: 0.1s !important; transition-duration: 0.1s !important; }
  .low-battery .hero { animation: none !important; }`;
  document.head.appendChild(batteryStyle);
});
