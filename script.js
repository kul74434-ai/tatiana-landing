(function () {
  const modal = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('modal-close');
  const successCloseBtn = document.getElementById('success-close');
  const formView = document.getElementById('modal-form-view');
  const successView = document.getElementById('modal-success-view');
  const successText = document.getElementById('success-text');
  const bookingForm = document.getElementById('booking-form');
  const formatButtons = document.querySelectorAll('.format-pill');
  const openTriggers = document.querySelectorAll('[data-open-modal]');

  let activeFormat = 'game';

  function setFormat(format) {
    activeFormat = format;
    formatButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.format === format);
    });
  }

  function openModal(format) {
    setFormat(format || 'game');
    formView.style.display = 'block';
    successView.classList.remove('is-visible');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const nameInput = document.getElementById('client-name');
    if (nameInput) {
      setTimeout(() => nameInput.focus(), 120);
    }
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openModal(trigger.dataset.openModal);
    });
  });

  formatButtons.forEach((btn) => {
    btn.addEventListener('click', () => setFormat(btn.dataset.format));
  });

  closeBtn.addEventListener('click', closeModal);
  successCloseBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('client-name').value.trim();
    const formatLabels = {
      game: 'тренинг-игры «Без границ» (старт 10 декабря)',
      trial: 'пробной недели тренинг-игры «Без границ»',
      consult: 'консультации с Татьяной Ашурковой',
    };
    const label = formatLabels[activeFormat] || formatLabels.game;

    successText.textContent = `${name ? name + ', спасибо!' : 'Спасибо!'} Мы свяжемся с вами в ближайшее время и пришлём детали ${label}.`;
    formView.style.display = 'none';
    successView.classList.add('is-visible');
    bookingForm.reset();
  });
})();
