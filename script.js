(function () {
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header scroll separation
  function updateHeaderState() {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // Mobile navigation toggle
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // Segmented tabs for syllabus pillars
  const tabButtons = document.querySelectorAll('[role="tab"]');
  const tabPanels = document.querySelectorAll('[role="tabpanel"]');

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('aria-controls');

      tabButtons.forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-selected', 'false');
      });

      tabPanels.forEach((panel) => {
        panel.classList.remove('is-active');
        panel.hidden = true;
      });

      button.classList.add('is-active');
      button.setAttribute('aria-selected', 'true');

      const activePanel = document.getElementById(targetId);
      if (activePanel) {
        activePanel.hidden = false;
        activePanel.classList.add('is-active');
      }
    });
  });

  // Registration form handling
  const form = document.getElementById('registration-form');
  const formError = document.getElementById('form-error');
  const successBox = document.getElementById('registration-success');
  const successMessage = document.getElementById('success-message');
  const resetButton = document.getElementById('reset-form');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const whatsapp = form.whatsapp.value.trim();

      if (!nome || !email || !email.includes('@') || !whatsapp) {
        formError.textContent = 'Preencha nome, e-mail válido e WhatsApp para concluir a inscrição.';
        formError.hidden = false;
        return;
      }

      formError.hidden = true;
      successMessage.textContent = `${nome}, sua participação presencial na Nova Acrópole Pampulha (27 de janeiro de 2027, às 19h30) está reservada. Enviamos as orientações do encontro para ${email}.`;
      form.hidden = true;
      successBox.hidden = false;
    });
  }

  if (resetButton && form && successBox) {
    resetButton.addEventListener('click', () => {
      form.reset();
      successBox.hidden = true;
      form.hidden = false;
    });
  }

  // Subtle architectural geometry on hero canvas
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let angle = 0;
    let frameId = null;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawGeometry() {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.52;
      const baseRadius = Math.min(width, height) * 0.34;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = 'rgba(243, 147, 0, 0.22)';
      ctx.lineWidth = 1;

      // Outer and inner proportional circles
      [1, 0.72, 0.44].forEach((scale) => {
        ctx.beginPath();
        ctx.arc(0, 0, baseRadius * scale, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Slowly rotating inscribed square
      ctx.save();
      ctx.rotate(angle);
      const side = baseRadius * 0.72 * Math.SQRT2;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.strokeRect(-side / 2, -side / 2, side, side);
      ctx.restore();

      ctx.restore();
    }

    function animate() {
      angle += 0.0008;
      drawGeometry();
      frameId = window.requestAnimationFrame(animate);
    }

    resizeCanvas();
    drawGeometry();

    if (!reducedMotion) {
      frameId = window.requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
      resizeCanvas();
      drawGeometry();
    });

    window.addEventListener('beforeunload', () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    });
  }
})();
