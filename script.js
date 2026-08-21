// ===== Kumail Abbas Portfolio — script.js =====

document.addEventListener('DOMContentLoaded', () => {

  // ─── Developer Status Rotation ─────────────────────────────
  const statusStates = [
    { icon: 'code', text: 'Coding...', colorClass: 'color-green' },
    { icon: 'coffee', text: 'Caffeinating...', colorClass: 'color-amber' },
    { icon: 'bug', text: 'Debugging...', colorClass: 'color-red' },
    { icon: 'zap', text: 'Optimizing...', colorClass: 'color-blue' },
    { icon: 'terminal', text: 'Deploying...', colorClass: 'color-purple' },
  ];

  const statusIcons = {
    code: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    coffee: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`,
    bug: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>`,
    zap: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    terminal: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>`,
  };

  let currentStateIndex = 0;
  const statusTextEl = document.getElementById('dev-status-text');

  function rotateStatus() {
    currentStateIndex = (currentStateIndex + 1) % statusStates.length;
    const state = statusStates[currentStateIndex];

    statusTextEl.style.opacity = '0';
    statusTextEl.style.transform = 'translateY(8px)';

    setTimeout(() => {
      statusTextEl.className = 'status-text ' + state.colorClass;
      statusTextEl.innerHTML = statusIcons[state.icon] + ' ' + state.text;
      statusTextEl.style.opacity = '1';
      statusTextEl.style.transform = 'translateY(0)';
    }, 200);
  }

  setInterval(rotateStatus, 2200);

  // ─── Terminal Typing Animation ─────────────────────────────
  const codeSnippets = [
    "const developer = 'Kumail Abbas';",
    "function buildAmazingApps() {",
    "  return 'Flutter + React';",
    "}",
    "// Coffee.exe has stopped working",
    "git commit -m 'Another day, another bug fixed'",
    "console.log('Hello, World! 👋');",
    "SELECT * FROM skills WHERE passion = true;",
  ];

  let currentSnippet = 0;
  const terminalCodeEl = document.getElementById('terminal-code');

  function typeSnippet() {
    const snippet = codeSnippets[currentSnippet];
    terminalCodeEl.textContent = '';
    let charIndex = 0;

    function typeChar() {
      if (charIndex < snippet.length) {
        terminalCodeEl.textContent += snippet.charAt(charIndex);
        charIndex++;
        setTimeout(typeChar, 40 + Math.random() * 30);
      } else {
        setTimeout(() => {
          currentSnippet = (currentSnippet + 1) % codeSnippets.length;
          typeSnippet();
        }, 2500);
      }
    }

    typeChar();
  }

  typeSnippet();

  // ─── Mobile Menu Toggle ────────────────────────────────────
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('.nav-link');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  let menuOpen = false;

  mobileToggle.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    menuIcon.style.display = menuOpen ? 'none' : 'block';
    closeIcon.style.display = menuOpen ? 'block' : 'none';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      menuIcon.style.display = 'block';
      closeIcon.style.display = 'none';
    });
  });

  // ─── Smooth Scroll for all anchor links ────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ─── Active Nav Highlighting (Intersection Observer) ───────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { threshold: 0.35, rootMargin: '-80px 0px -40% 0px' }
  );

  sections.forEach(section => sectionObserver.observe(section));

  // ─── Scroll Reveal Animations ──────────────────────────────
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  // ─── Skill Bar Animations ─────────────────────────────────
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const skillObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targetWidth = entry.target.dataset.width;
          entry.target.style.width = targetWidth;
        }
      });
    },
    { threshold: 0.3 }
  );

  skillBars.forEach(bar => skillObserver.observe(bar));

  // ─── Header scroll class ──────────────────────────────────
  const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // ─── Contact Form Handling ────────────────────────────────
  const contactForm = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = this.elements['name'].value.trim();
    const email = this.elements['email'].value.trim();
    const subject = this.elements['subject'].value.trim();
    const message = this.elements['message'].value.trim();

    if (!name || !email || !subject || !message) {
      showFormMessage('Please fill in all fields.', 'error');
      return;
    }

    // Simulate send
    const btn = this.querySelector('.btn-submit');
    btn.textContent = '⚡ Sending...';
    btn.disabled = true;

    setTimeout(() => {
      showFormMessage('Thank you! Your message has been sent successfully. I will get back to you soon.', 'success');
      contactForm.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
    }, 1500);
  });

  function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = 'form-message ' + type;
    formMessage.style.display = 'block';

    setTimeout(() => {
      formMessage.style.display = 'none';
    }, 6000);
  }

});
