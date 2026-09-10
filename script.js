/**
 * ALVY Creative Studio - Interactive Core Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initLiveClock();
  initStickyHeader();
  initMobileMenu();
  initCounters();
  initScrollReveal();
  initBackToTop();
  initMagneticButtons();
});

/* --------------------------------------------------
   1. Live Local Studio Clock (EST / GMT+1)
-------------------------------------------------- */
function initLiveClock() {
  const clockElement = document.getElementById('studio-clock');
  if (!clockElement) return;

  function updateClock() {
    const now = new Date();
    // Format in GMT+1 / London/Paris time or local studio time
    const options = {
      timeZone: 'Europe/Paris',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    };
    const timeString = new Intl.DateTimeFormat('en-GB', options).format(now);
    clockElement.textContent = `PARIS / GMT+1 [${timeString} LIVE]`;
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* --------------------------------------------------
   2. Sticky Navbar Blur & Shrink Reaction
-------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------
   3. Mobile Hamburger & Fullscreen Drawer Menu
-------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('.mobile-drawer-link');

  if (!toggleBtn || !drawer) return;

  function toggleMenu() {
    const isOpen = drawer.classList.toggle('active');
    toggleBtn.classList.toggle('active', isOpen);
    toggleBtn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  toggleBtn.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('active');
      toggleBtn.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* --------------------------------------------------
   4. Metric Counter Increment Animation
-------------------------------------------------- */
function initCounters() {
  const counterElements = document.querySelectorAll('.counter-number');
  if (!counterElements.length) return;

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const targetAttr = el.getAttribute('data-target');
        const suffix = el.getAttribute('data-suffix') || '';
        const isFloat = targetAttr.includes('.');
        const targetVal = parseFloat(targetAttr);
        const duration = 2000; // ms
        const startTime = performance.now();

        function animate(currentTime) {
          const elapsedTime = currentTime - startTime;
          const progress = Math.min(elapsedTime / duration, 1);
          // Ease-out expo function
          const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          const currentVal = targetVal * easedProgress;

          if (isFloat) {
            el.textContent = currentVal.toFixed(1) + suffix;
          } else {
            el.textContent = Math.floor(currentVal) + suffix;
          }

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            el.textContent = targetAttr + suffix;
          }
        }

        requestAnimationFrame(animate);
        obs.unobserve(el);
      }
    });
  }, observerOptions);

  counterElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------
   5. Scroll Reveal Entrance Animations
-------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------
   6. Interactive Back-To-Top Trigger
-------------------------------------------------- */
function initBackToTop() {
  const backBtn = document.getElementById('back-to-top');
  if (!backBtn) return;

  backBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --------------------------------------------------
   7. Subtle Magnetic Follow & Hover Physics
-------------------------------------------------- */
function initMagneticButtons() {
  const magneticBtns = document.querySelectorAll('.magnetic-btn');

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = `translate(0px, 0px)`;
    });
  });
}
