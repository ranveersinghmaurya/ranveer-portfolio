/* ===================== THEME TOGGLE ===================== */
const themeToggle = document.getElementById('themeToggle');
const htmlEl = document.documentElement;
const themeIcon = themeToggle.querySelector('i');

function applyTheme(theme) {
  if (theme === 'dark') {
    htmlEl.setAttribute('data-theme', 'dark');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
  } else {
    htmlEl.removeAttribute('data-theme');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
  }
}

// Load saved theme (default = light)
const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const isDark = htmlEl.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  applyTheme(newTheme);
  localStorage.setItem('portfolio-theme', newTheme);
});

/* ===================== MOBILE HAMBURGER MENU ===================== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ===================== ACTIVE NAV LINK ON SCROLL ===================== */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  let currentId = '';
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      currentId = section.id;
    }
  });

  navLinkEls.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${currentId}`) {
      link.classList.add('active-link');
    }
  });
}
window.addEventListener('scroll', updateActiveLink);

/* ===================== ANIMATED ROLE TEXT ===================== */
const roles = ['Software Developer', 'AI/ML Engineer', 'Problem Solver', 'Data Science Student'];
const roleTextEl = document.getElementById('roleText');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  roleTextEl.textContent = currentRole.substring(0, charIndex);

  let typeSpeed = isDeleting ? 40 : 90;

  if (!isDeleting && charIndex === currentRole.length) {
    typeSpeed = 1800; // pause at full word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeSpeed = 400;
  }

  setTimeout(typeRole, typeSpeed);
}
typeRole();

/* ===================== SCROLL REVEAL (Intersection Observer) ===================== */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* ===================== ANIMATED COUNTERS (Stats) ===================== */
const statNumbers = document.querySelectorAll('.stat-number');

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1500;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    el.textContent = value + (progress >= 1 ? '' : '');
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statNumbers.forEach(el => counterObserver.observe(el));

/* ===================== BACK TO TOP BUTTON ===================== */
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===================== COPY EMAIL BUTTON ===================== */
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailText = document.getElementById('emailText');

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailText.textContent.trim());
      const icon = copyEmailBtn.querySelector('i');
      icon.classList.remove('fa-copy');
      icon.classList.add('fa-check');
      setTimeout(() => {
        icon.classList.remove('fa-check');
        icon.classList.add('fa-copy');
      }, 1800);
    } catch (err) {
      console.error('Could not copy email:', err);
    }
  });
}

/* ===================== CONTACT FORM (mailto) ===================== */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:ranveer.kushwah117@gmail.com?subject=${subject}&body=${body}`;
  });
}

/* ===================== RESUME DOWNLOAD CHECK ===================== */
// If resume.pdf hasn't been added yet, this prevents a broken/confusing download
// and tells the user clearly instead of silently failing.
const resumeBtn = document.getElementById('resumeBtn');

if (resumeBtn) {
  resumeBtn.addEventListener('click', async (e) => {
    try {
      const res = await fetch(resumeBtn.getAttribute('href'), { method: 'HEAD' });
      if (!res.ok) {
        e.preventDefault();
        alert('Resume not added yet. Add resume.pdf to assets/documents/ to enable this button.');
      }
    } catch (err) {
      e.preventDefault();
      alert('Resume not added yet. Add resume.pdf to assets/documents/ to enable this button.');
    }
  });
}

/* ===================== FOOTER YEAR ===================== */
document.getElementById('currentYear').textContent = new Date().getFullYear();