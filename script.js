document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('a[href^="#"]');
  const modal = document.getElementById('contacto');
  const closeButton = document.querySelector('.modal__close');
  const contactForm = document.querySelector('.contact__form');

  function openModal() {
    if (!modal) return;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
  }

  links.forEach(link => {
    const href = link.getAttribute('href');
    link.addEventListener('click', event => {
      if (href === '#contacto') {
        event.preventDefault();
        openModal();
        return;
      }

      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  closeButton?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });

  contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    alert('Gracias, tu mensaje ha sido enviado.');
    contactForm.reset();
    closeModal();
  });
});
