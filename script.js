/**
 * SL.Detailing — Premium Detailing Studio
 * Interactive UI Scripts (Clean JS, No Dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Config & Contacts
  const TELEGRAM_URL = 'https://t.me/+380730230073';
  const PHONE_NUMBER = '+38 (073) 023-00-73';
  const ADDRESS_TEXT = 'Київ, вул. Садова 55, буд. 29';

  // --- 1. Sticky Header Effect ---
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 2. Mobile Drawer Navigation ---
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-menu-link');

  function toggleMobileNav() {
    const isOpen = mobileNav.classList.contains('open');
    if (isOpen) {
      mobileNav.classList.remove('open');
      burgerBtn.classList.remove('active');
      burgerBtn.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    } else {
      mobileNav.classList.add('open');
      burgerBtn.classList.add('active');
      burgerBtn.setAttribute('aria-expanded', 'true');
      mobileNav.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }

  if (burgerBtn && mobileNav) {
    burgerBtn.addEventListener('click', toggleMobileNav);
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        burgerBtn.classList.remove('active');
        burgerBtn.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  // --- 3. FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const answer = item.querySelector('.faq-answer');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherAnswer = other.querySelector('.faq-answer');
          if (otherAnswer) otherAnswer.style.maxHeight = null;
          other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove('active');
        answer.style.maxHeight = null;
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Open first FAQ item by default
  if (faqItems.length > 0) {
    const firstItem = faqItems[0];
    firstItem.classList.add('active');
    const firstAnswer = firstItem.querySelector('.faq-answer');
    firstItem.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'true');
    if (firstAnswer) {
      firstAnswer.style.maxHeight = firstAnswer.scrollHeight + 'px';
    }
  }

  // --- 5. Modal Dialog Management ---
  const modalBackdrop = document.getElementById('contactModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const openModalBtns = document.querySelectorAll('[data-open-modal]');
  const modalServiceSelect = document.getElementById('modalServiceSelect');
  let lastFocusedElement = null;

  function openModal(defaultService = '') {
    if (modalBackdrop) {
      lastFocusedElement = document.activeElement;
      if (defaultService && modalServiceSelect) {
        modalServiceSelect.value = defaultService;
      }
      modalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
      document.getElementById('modalName')?.focus();
    }
  }

  function closeModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
      if (lastFocusedElement instanceof HTMLElement) {
        lastFocusedElement.focus();
      }
    }
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || '';
      openModal(service);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  // Escape key to close modal
  document.addEventListener('keydown', (e) => {
    if (!modalBackdrop?.classList.contains('active')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusableElements = [...modalBackdrop.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      )].filter(element => element.offsetParent !== null);
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement?.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement?.focus();
      }
    }
  });

  // --- 6. Form Handlers (Main & Modal) -> Direct Telegram Dispatch ---
  function handleFormSubmit(form, isModal = false) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('[name="client_name"]')?.value.trim() || 'Клієнт';
      const phone = form.querySelector('[name="client_phone"]')?.value.trim() || '';
      const service = form.querySelector('[name="service"]')?.value || 'Консультація';
      const car = form.querySelector('[name="car_model"]')?.value.trim() || 'Не вказано';

      // Format clean message for Telegram
      const messageText = 
        `👋 Вітаю, SL.Detailing!\n` +
        `Хочу проконсультуватися / записатися на послугу:\n` +
        `• Послуга: ${service}\n` +
        `• Авто: ${car}\n` +
        `• Моє ім'я: ${name}\n` +
        `• Телефон: ${phone}\n\n` +
        `Чекаю на відповідь!`;

      // Encoded Telegram URL
      const encodedMsg = encodeURIComponent(messageText);
      const tgDirectUrl = `${TELEGRAM_URL}?text=${encodedMsg}`;

      const telegramWindow = window.open(tgDirectUrl, '_blank');
      if (!telegramWindow) {
        showToast('Не вдалося відкрити Telegram. Дозвольте спливаючі вікна або скористайтеся посиланням.');
        return;
      }

      telegramWindow.opener = null;
      showToast('Відкриваємо Telegram для надсилання повідомлення...');
      if (isModal) closeModal();
      form.reset();
    });
  }

  const mainForm = document.getElementById('mainBookingForm');
  if (mainForm) handleFormSubmit(mainForm, false);

  const modalForm = document.getElementById('modalBookingForm');
  if (modalForm) handleFormSubmit(modalForm, true);

  // --- 7. Toast Notification System ---
  const toast = document.getElementById('toastMsg');
  let toastTimer;

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // --- 8. Copy to Clipboard Utility ---
  const copyBtns = document.querySelectorAll('[data-copy]');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const type = btn.getAttribute('data-copy');
      const textToCopy = type === 'address' ? ADDRESS_TEXT : PHONE_NUMBER;

      try {
        if (!navigator.clipboard?.writeText) {
          showToast('Копіювання недоступне. Скопіюйте текст вручну.');
          return;
        }

        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(type === 'address' ? '📍 Адресу скопійовано в буфер!' : '📞 Номер телефону скопійовано!');
        }).catch(() => {
          showToast('Не вдалося скопіювати. Скопіюйте текст вручну.');
        });
      } catch {
        showToast('Не вдалося скопіювати. Скопіюйте текст вручну.');
      }
    });
  });

  // --- 9. Reveal on Scroll Animation ---
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }

  // --- 10. Active Navigation Link on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
});
