document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');
  const backToTop = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  // Mobile nav toggle
  if (navToggle && drawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // Smooth scroll for anchor links
  const smoothTo = (el) => {
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 8;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        smoothTo(target);
      }
    });
  });

  // Program card buttons data-scroll
  document.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const sel = btn.getAttribute('data-scroll');
      const target = document.querySelector(sel);
      smoothTo(target);
    });
  });

  // Back to top visibility
  const onScroll = () => {
    if (!backToTop) return;
    if (window.scrollY > 600) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
  };
  onScroll();
  window.addEventListener('scroll', onScroll);

  if (backToTop) {
    backToTop.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: 'smooth' })
    );
  }

  // Lightweight contact form handler -> submit via email to info@foundersbasketball.org
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name')?.value?.trim() || '';
      const email = document.getElementById('email')?.value?.trim() || '';
      const topic = document.getElementById('topic')?.value || 'General';
      const message = document.getElementById('message')?.value?.trim() || '';

      const to = 'info@foundersbasketball.org';
      const subject = encodeURIComponent(`Founders Basketball Contact - ${topic} - ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}\n\n— Sent from foundersbasketball.web.app`
      );

      // Open default mail client with prefilled message
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;

      // Keep visual feedback
      formStatus.textContent = 'Opening your email client to send the message...';
      formStatus.style.display = 'block';
      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 5000);
    });
  }

  // Donate buttons -> mailto fallback
  document.querySelectorAll('[data-donate-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tier = btn.getAttribute('data-donate-tier');
      const email = 'info@foundersbasketball.org';
      const subject = encodeURIComponent(`Donation - $${tier}`);
      const body = encodeURIComponent(
        `I'd like to donate $${tier} to support Founders Basketball.\n\nPlease share the best way to process this contribution.`
      );
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    });
  });
});
