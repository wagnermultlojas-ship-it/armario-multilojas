/**
 * ============================================================================
 * Armário Nicho para Tanque com Rodinhas - Landing Page Scripts
 * Desenvolvedor Front-end Sênior & Especialista em Conversão (CRO)
 * ============================================================================
 */

// ============================================================================
// 1. CONFIGURAÇÃO DE CHECKOUT (ASAAS PAGAMENTOS)
// ============================================================================
/**
 * Link oficial de pagamento direto gerado na plataforma Asaas:
 * https://www.asaas.com/000/c/aoh04aq8m336hq4p (à vista) e https://www.asaas.com/000/c/oy4aqzm216sk8id3 (3x cartão)
 */
const CHECKOUT_PAYMENT_URL = "https://www.asaas.com/000/c/aoh04aq8m336hq4p";

// ============================================================================
// 2. CONFIGURAÇÃO DE ATENDIMENTO VIA WHATSAPP
// ============================================================================
/**
 * IMPORTANTE: Insira seu número de WhatsApp com DDD (somente números, com 55 do Brasil).
 * Exemplo: const WHATSAPP_NUMERO = "5511999999999";
 */
const WHATSAPP_NUMERO = "5511927629177";
const WHATSAPP_MENSAGEM = encodeURIComponent(
  "Olá! Gostaria de tirar dúvidas sobre o Armário Nicho para Tanque."
);

document.addEventListener("DOMContentLoaded", () => {
  initCheckoutIntegration();
  initWhatsAppIntegration();
  initHeroGallery();
  initFaqAccordion();
  initCountdownTimer();
  initStickyMobileCTA();
  initSmoothScroll();
  initScrollReveal();
  initDemoVideoAutoplay();
});

/**
 * Atualiza e vincula todos os botões de compra ao checkout do Asaas
 */
function initCheckoutIntegration() {
  const checkoutButtons = document.querySelectorAll(".btn-checkout, #btn-checkout, #btn-mercadopago");
  
  if (!checkoutButtons.length) return;

  checkoutButtons.forEach((button) => {
    // Garante que o href aponte para o link de checkout do Asaas
    const hrefAtual = button.getAttribute("href") || "";
    if (CHECKOUT_PAYMENT_URL && !hrefAtual.includes("asaas.com")) {
      button.setAttribute("href", CHECKOUT_PAYMENT_URL);
      button.setAttribute("target", "_blank");
      button.setAttribute("rel", "noopener noreferrer");
    }

    button.addEventListener("click", () => {
      // Disparo de evento de conversão (se houver Meta Pixel / GA4 / GTM)
      if (typeof fbq !== "undefined") {
        fbq("track", "InitiateCheckout", {
          content_name: "Armário Nicho para Tanque com Rodinhas",
          value: 199.90,
          currency: "BRL"
        });
      }
      if (typeof gtag !== "undefined") {
        gtag("event", "begin_checkout", {
          currency: "BRL",
          value: 199.90,
          items: [{ item_name: "Armário Nicho para Tanque com Rodinhas", price: 199.90 }]
        });
      }
      console.log("Direcionando para o Checkout do Asaas:", button.getAttribute("href"));
    });
  });
}

/**
 * Atualiza os links de WhatsApp (no rodapé e no botão flutuante)
 */
function initWhatsAppIntegration() {
  const waLinks = document.querySelectorAll(".whatsapp-contact-link");
  if (!waLinks.length) return;

  const isConfigured = WHATSAPP_NUMERO && !WHATSAPP_NUMERO.includes("SEUNUMEROAQUI");
  const targetUrl = `https://wa.me/${WHATSAPP_NUMERO}?text=${WHATSAPP_MENSAGEM}`;

  waLinks.forEach((link) => {
    if (isConfigured) {
      link.setAttribute("href", targetUrl);
    }

    link.addEventListener("click", (e) => {
      const currentHref = link.getAttribute("href");
      if (currentHref.includes("SEUNUMEROAQUI")) {
        e.preventDefault();
        alert(
          "⚠️ WHATSAPP NÃO CONFIGURADO:\n\n" +
          "Substitua o número de WhatsApp na linha 23 do arquivo 'js/main.js' " +
          "(variável WHATSAPP_NUMERO) pelo seu número com DDD (ex: 5511999999999)."
        );
      }
    });
  });
}

/**
 * Galeria Interativa do Hero (Alternância de Fotos Reais)
 */
function initHeroGallery() {
  const mainImg = document.getElementById("hero-main-img");
  const badgeText = document.getElementById("hero-img-badge-text");
  const thumbs = document.querySelectorAll(".gallery-thumb-btn");

  if (!mainImg || !thumbs.length) return;

  thumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const newSrc = btn.getAttribute("data-src");
      const newBadge = btn.getAttribute("data-badge");

      if (newSrc && mainImg.getAttribute("src") !== newSrc) {
        // Efeito de transição suave de opacidade
        mainImg.classList.add("opacity-40");
        setTimeout(() => {
          mainImg.setAttribute("src", newSrc);
          if (badgeText && newBadge) {
            badgeText.textContent = newBadge;
          }
          mainImg.classList.remove("opacity-40");
        }, 150);
      }

      // Atualiza borda e opacidade dos botões
      thumbs.forEach((t) => {
        t.classList.remove("ring-2", "ring-primary-600");
        t.classList.add("opacity-70");
      });
      btn.classList.remove("opacity-70");
      btn.classList.add("ring-2", "ring-primary-600");
    });
  });
}

/**
 * FAQ Accordion Interativo
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-btn");
    const answer = item.querySelector(".faq-answer");
    const icon = item.querySelector(".faq-icon");

    if (!button || !answer) return;

    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";

      // Fecha todos os outros itens para manter o accordion limpo
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          const otherButton = otherItem.querySelector(".faq-btn");
          const otherAnswer = otherItem.querySelector(".faq-answer");
          const otherIcon = otherItem.querySelector(".faq-icon");

          if (otherButton && otherAnswer) {
            otherButton.setAttribute("aria-expanded", "false");
            otherAnswer.classList.add("hidden");
            if (otherIcon) {
              otherIcon.textContent = "+";
              otherIcon.classList.remove("rotate-45");
            }
          }
        }
      });

      // Alterna o item atual
      if (isExpanded) {
        button.setAttribute("aria-expanded", "false");
        answer.classList.add("hidden");
        if (icon) {
          icon.textContent = "+";
          icon.classList.remove("rotate-45");
        }
      } else {
        button.setAttribute("aria-expanded", "true");
        answer.classList.remove("hidden");
        if (icon) {
          icon.textContent = "✕";
          icon.classList.add("rotate-45");
        }
      }
    });
  });
}

/**
 * Contador Regressivo de Urgência (Ex: 15 minutos renováveis)
 */
function initCountdownTimer() {
  const countdownEl = document.getElementById("countdown");
  if (!countdownEl) return;

  const STORAGE_KEY = "armario_nicho_offer_end";
  let targetTime;

  // Recupera ou cria novo tempo alvo (15 minutos)
  const savedTime = localStorage.getItem(STORAGE_KEY);
  const now = new Date().getTime();

  if (savedTime && Number(savedTime) > now) {
    targetTime = Number(savedTime);
  } else {
    targetTime = now + 15 * 60 * 1000; // 15 minutos
    localStorage.setItem(STORAGE_KEY, targetTime.toString());
  }

  const updateClock = () => {
    const current = new Date().getTime();
    const distance = targetTime - current;

    if (distance <= 0) {
      // Renova por mais 12 minutos para não zerar a página
      targetTime = current + 12 * 60 * 1000;
      localStorage.setItem(STORAGE_KEY, targetTime.toString());
      return;
    }

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const minStr = String(minutes).padStart(2, "0");
    const secStr = String(seconds).padStart(2, "0");

    countdownEl.textContent = `${minStr}:${secStr} min`;
  };

  updateClock();
  setInterval(updateClock, 1000);
}

/**
 * Barra Flutuante Mobile (Sticky Mobile CTA)
 * Aparece quando o usuário rola a tela e some na seção da oferta para não sobrepor
 */
function initStickyMobileCTA() {
  const stickyBar = document.getElementById("sticky-mobile-cta");
  const ofertaSection = document.getElementById("oferta");

  if (!stickyBar) return;

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY || window.pageYOffset;
    
    // Mostra após rolar 350px
    const shouldShow = scrollY > 350;

    // Se estiver exatamente na seção da oferta, esconde para não poluir
    let isInsideOffer = false;
    if (ofertaSection) {
      const rect = ofertaSection.getBoundingClientRect();
      if (rect.top <= window.innerHeight && rect.bottom >= 0) {
        isInsideOffer = true;
      }
    }

    if (shouldShow && !isInsideOffer) {
      stickyBar.classList.remove("translate-y-full");
    } else {
      stickyBar.classList.add("translate-y-full");
    }
  }, { passive: true });
}

/**
 * Rolagem Suave Inteligente para os botões de CTA
 */
function initSmoothScroll() {
  const scrollButtons = document.querySelectorAll(".cta-scroll-btn");

  scrollButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const targetId = btn.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }
    });
  });
}

/**
 * Animações ao Rolar a Tela (Scroll Reveal - Intersection Observer)
 * Aplica classe .is-revealed para disparar animações CSS suaves (fade-in, slide-up)
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if (!revealElements.length) return;

  // Respeita acessibilidade de usuários que preferem redução de movimento
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealElements.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target); // Anima uma única vez com transição fluida
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Garante que o vídeo HTML5 inicie em autoplay mesmo em modos de economia de bateria
 */
function initDemoVideoAutoplay() {
  const demoVideo = document.getElementById("demo-video");
  if (!demoVideo) return;

  // Tenta iniciar a reprodução com áudio mutado
  const playPromise = demoVideo.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Caso o navegador bloqueie autoplay inicial, tenta dar play quando o vídeo ficar visível na tela
      if ("IntersectionObserver" in window) {
        const videoObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              demoVideo.play().catch(() => {});
            }
          });
        }, { threshold: 0.25 });
        videoObserver.observe(demoVideo);
      }
    });
  }
}


