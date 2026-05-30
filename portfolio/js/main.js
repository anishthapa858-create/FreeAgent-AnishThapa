// =============================================
//  NAVBAR: Active link + hamburger
// =============================================
(function () {
  const links = document.querySelectorAll('.navbar__links a');
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  const hamburger = document.querySelector('.navbar__hamburger');
  const navLinks  = document.querySelector('.navbar__links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });
    // Close on link click (mobile)
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }
})();

// =============================================
//  TYPED TEXT ANIMATION (hero)
// =============================================
(function () {
  const el = document.getElementById('typed-role');
  if (!el) return;
  const roles = ['Web Developer', 'IT Student', 'Problem Solver', 'Tech Enthusiast'];
  let roleIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const current = roles[roleIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        setTimeout(() => { deleting = true; requestAnimationFrame(step); }, 2000);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }
    requestAnimationFrame(step);
  }

  let last = 0;
  function step(ts) {
    const delay = deleting ? 60 : 100;
    if (ts - last >= delay) { last = ts; type(); }
    else requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
})();

// =============================================
//  ANIMATED COUNTERS (hero stats)
// =============================================
(function () {
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCounter(e.target); observer.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
})();

// =============================================
//  SKILL BAR ANIMATION
// =============================================
(function () {
  const bars = document.querySelectorAll('.skill-bar__fill');
  if (!bars.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width;
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  bars.forEach(b => observer.observe(b));
})();

// =============================================
//  PROJECT FILTER
// =============================================
(function () {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('[data-category]');
  if (!btns.length) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        card.style.opacity = show ? '1' : '0';
      });
    });
  });
})();

// =============================================
//  FADE-UP SCROLL ANIMATION
// =============================================
(function () {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        e.target.style.transitionDelay = (i % 4) * 80 + 'ms';
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
})();

// =============================================
//  CONTACT FORM VALIDATION
// =============================================
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const textarea = document.getElementById('message');
  const counter  = document.getElementById('charCount');
  if (textarea && counter) {
    textarea.addEventListener('input', () => {
      counter.textContent = textarea.value.length + ' / 500';
    });
  }

  function showError(id, msg) {
    const input = document.getElementById(id);
    const err   = document.getElementById(id + 'Error');
    if (!input) return;
    input.classList.add('error');
    if (err) { err.textContent = msg; err.style.display = 'block'; }
  }
  function clearError(id) {
    const input = document.getElementById(id);
    const err   = document.getElementById(id + 'Error');
    if (!input) return;
    input.classList.remove('error');
    if (err) err.style.display = 'none';
  }

  // Real-time clearing
  ['fullName','email','subject','message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => clearError(id));
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Full Name
    const name = document.getElementById('fullName');
    if (!name.value.trim()) { showError('fullName', 'Full name is required.'); valid = false; }
    else if (name.value.trim().length < 2) { showError('fullName', 'Name must be at least 2 characters.'); valid = false; }
    else clearError('fullName');

    // Email
    const email = document.getElementById('email');
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) { showError('email', 'Email address is required.'); valid = false; }
    else if (!emailRx.test(email.value.trim())) { showError('email', 'Please enter a valid email address.'); valid = false; }
    else clearError('email');

    // Subject
    const subject = document.getElementById('subject');
    if (!subject.value.trim()) { showError('subject', 'Subject is required.'); valid = false; }
    else clearError('subject');

    // Phone (optional but validate if filled)
    const phone = document.getElementById('phone');
    if (phone && phone.value.trim()) {
      const phoneRx = /^[+\d\s\-()]{7,15}$/;
      if (!phoneRx.test(phone.value.trim())) { showError('phone', 'Enter a valid phone number.'); valid = false; }
      else clearError('phone');
    }

    // Message
    const message = document.getElementById('message');
    if (!message.value.trim()) { showError('message', 'Message is required.'); valid = false; }
    else if (message.value.trim().length < 10) { showError('message', 'Message must be at least 10 characters.'); valid = false; }
    else clearError('message');

    if (valid) {
      const successMsg = document.getElementById('formSuccess');
      if (successMsg) {
        form.reset();
        if (counter) counter.textContent = '0 / 500';
        successMsg.style.display = 'block';
        setTimeout(() => successMsg.style.display = 'none', 5000);
      }
    }
  });
})();

// =============================================
//  SMOOTH ANCHOR SCROLL
// =============================================
(function () {
  const NAV_H = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 68;
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - NAV_H, behavior: 'smooth' });
    });
  });
})();

// =============================================
//  PRINT RESUME
// =============================================
const printBtn = document.getElementById('printResume');
if (printBtn) printBtn.addEventListener('click', () => window.print());
