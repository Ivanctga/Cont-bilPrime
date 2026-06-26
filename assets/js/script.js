/**
 * CONTÁBIL PRIME — SCRIPT.JS
 * Funcionalidades:
 *  1. Menu Responsivo (hamburger mobile)
 *  2. Header scroll (shadow + active nav)
 *  3. Scroll suave (links âncora)
 *  4. Reveal on scroll (Intersection Observer)
 *  5. Máscara de telefone
 *  6. Validação de formulário
 *  7. Simulação de envio com feedback
 *  8. Botão back-to-top
 *  9. Active nav link por seção
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────
     1. MENU RESPONSIVO
  ────────────────────────────────────────── */
  const hamburger    = document.getElementById('hamburger');
  const mobileMenu   = document.getElementById('mobileMenu');
  const mobileLinks  = mobileMenu.querySelectorAll('.mobile-menu__link');

  function toggleMenu(open) {
    hamburger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  }

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('open');
    toggleMenu(!isOpen);
  });

  // Fecha menu ao clicar em um link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // Fecha menu ao clicar fora
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      toggleMenu(false);
    }
  });


  /* ──────────────────────────────────────────
     2. HEADER — SHADOW AO ROLAR
  ────────────────────────────────────────── */
  const header = document.getElementById('header');

  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();


  /* ──────────────────────────────────────────
     3. SCROLL SUAVE (POLYFILL SEGURO)
     O CSS já define scroll-behavior: smooth no html,
     mas garantimos compatibilidade para browsers antigos.
  ────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = header.offsetHeight;
      const targetTop    = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });


  /* ──────────────────────────────────────────
     4. REVEAL ON SCROLL (Intersection Observer)
  ────────────────────────────────────────── */
  const sectionsToReveal = document.querySelectorAll(
    '.servicos__grid > *, .diferenciais__grid > *, .depoimentos-swiper, .sobre__pillars > *, .contato__channels > *'
  );

  sectionsToReveal.forEach((el, i) => {
    el.classList.add('reveal');
    // Adiciona delay escalonado (max 5)
    const delay = Math.min(i % 6, 5);
    if (delay > 0) el.classList.add(`reveal-delay-${delay}`);
  });

  // Revela seções inteiras também
  document.querySelectorAll('.section-header, .sobre__content, .sobre__visual, .contato__info, .contato__form-wrap')
    .forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // Revela apenas uma vez
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  /* ──────────────────────────────────────────
     5. MÁSCARA DE TELEFONE
     Formata: (00) 00000-0000
  ────────────────────────────────────────── */
  const telefoneInput = document.getElementById('telefone');

  if (telefoneInput) {
    telefoneInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, ''); // Remove não-dígitos

      if (value.length > 11) value = value.slice(0, 11);

      // Formata progressivamente
      if (value.length > 6) {
        value = `(${value.slice(0,2)}) ${value.slice(2,7)}-${value.slice(7)}`;
      } else if (value.length > 2) {
        value = `(${value.slice(0,2)}) ${value.slice(2)}`;
      }

      e.target.value = value;
    });
  }


  /* ──────────────────────────────────────────
     6. VALIDAÇÃO DE FORMULÁRIO
  ────────────────────────────────────────── */
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * Valida um campo e exibe ou limpa a mensagem de erro.
   * @returns {boolean} true se válido
   */
  function validateField(field, errorEl, rules) {
    const value = field.value.trim();
    let errorMsg = '';

    if (rules.required && !value) {
      errorMsg = 'Este campo é obrigatório.';
    } else if (rules.email && value && !EMAIL_REGEX.test(value)) {
      errorMsg = 'Informe um e-mail válido.';
    } else if (rules.phone && value) {
      const digits = value.replace(/\D/g, '');
      if (digits.length < 10) errorMsg = 'Informe um telefone válido.';
    } else if (rules.minLength && value.length < rules.minLength) {
      errorMsg = `Mínimo de ${rules.minLength} caracteres.`;
    }

    // Atualiza UI
    field.classList.toggle('error', !!errorMsg);
    if (errorEl) errorEl.textContent = errorMsg;

    return !errorMsg;
  }

  // Valida em tempo real ao sair do campo (blur)
  function addBlurValidation(fieldId, errorId, rules) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(errorId);
    if (!field) return;
    field.addEventListener('blur', () => validateField(field, errorEl, rules));
    // Remove erro ao digitar novamente
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) {
        field.classList.remove('error');
        if (errorEl) errorEl.textContent = '';
      }
    });
  }

  addBlurValidation('nome',      'nome-error',      { required: true, minLength: 3 });
  addBlurValidation('email',     'email-error',     { required: true, email: true });
  addBlurValidation('telefone',  'telefone-error',  { required: true, phone: true });
  addBlurValidation('mensagem',  'mensagem-error',  { required: true, minLength: 10 });


  /* ──────────────────────────────────────────
     7. ENVIO DO FORMULÁRIO (SIMULADO)
  ────────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');
  const formError   = document.getElementById('formError');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Esconde feedbacks anteriores
      formSuccess.classList.remove('visible');
      formError.classList.remove('visible');

      // Valida todos os campos obrigatórios
      const nomeEl     = document.getElementById('nome');
      const emailEl    = document.getElementById('email');
      const telefoneEl = document.getElementById('telefone');
      const mensagemEl = document.getElementById('mensagem');

      const isNomeValid     = validateField(nomeEl,     document.getElementById('nome-error'),     { required: true, minLength: 3 });
      const isEmailValid    = validateField(emailEl,    document.getElementById('email-error'),    { required: true, email: true });
      const isTelValid      = validateField(telefoneEl, document.getElementById('telefone-error'), { required: true, phone: true });
      const isMensagemValid = validateField(mensagemEl, document.getElementById('mensagem-error'), { required: true, minLength: 10 });

      if (!isNomeValid || !isEmailValid || !isTelValid || !isMensagemValid) {
        // Foca o primeiro campo inválido
        const firstInvalid = contactForm.querySelector('.error');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Loading state
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      try {
        // Simula delay de envio (1.5 a 2.5s)
        await simulateApiCall(1500 + Math.random() * 1000);

        // Sucesso
        contactForm.reset();
        formSuccess.classList.add('visible');
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Esconde mensagem de sucesso após 8s
        setTimeout(() => formSuccess.classList.remove('visible'), 8000);

      } catch {
        // Erro
        formError.classList.add('visible');
        setTimeout(() => formError.classList.remove('visible'), 6000);

      } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      }
    });
  }

  /**
   * Simula uma chamada de API com possibilidade de falha (5% de chance).
   */
  function simulateApiCall(delay) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        Math.random() > 0.05 ? resolve() : reject(new Error('Network error'));
      }, delay);
    });
  }


  /* ──────────────────────────────────────────
     8. BOTÃO BACK TO TOP
  ────────────────────────────────────────── */
  const backToTop = document.getElementById('backToTop');

  function updateBackToTop() {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }

  window.addEventListener('scroll', updateBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ──────────────────────────────────────────
     9. ACTIVE NAV LINK POR SEÇÃO
  ────────────────────────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.style.color = '';
            link.style.fontWeight = '';

            if (href === `#${entry.target.id}`) {
              link.style.color = 'var(--color-navy)';
              link.style.fontWeight = '600';
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(section => sectionObserver.observe(section));


  /* ──────────────────────────────────────────
     10. DEPOIMENTOS CAROUSEL (SWIPER)
  ────────────────────────────────────────── */
  const depoimentosSwiper = new Swiper('.depoimentos-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      }
    }
  });

  /* ──────────────────────────────────────────
     11. EFEITO RIPPLE NOS BOTÕES
  ────────────────────────────────────────── */
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600); // tempo deve bater com a animação no CSS
    });
  });

  /* ──────────────────────────────────────────
     INIT COMPLETO
  ────────────────────────────────────────── */
  console.log('%cContábil Prime — Site carregado com sucesso!', 'color:#1E4D8C;font-weight:700;font-size:14px;');

}); // end DOMContentLoaded
