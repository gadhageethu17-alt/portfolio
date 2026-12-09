/**
 * Gadha Anil — Portfolio Interactions & Animations
 * Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message, durationMs = 4200) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, durationMs);
  }

  /* ------------------------------------------------------------------------
     3. Sticky Header Shadow & Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navMenu.classList.toggle('open', isOpen);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    // Close mobile menu when a nav link or resume button inside menu is clicked
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('open') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (header) {
        header.classList.toggle('scrolled', window.scrollY > 12);
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     4. Active Section Highlighting in Navbar
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${activeId}`;
              link.classList.toggle('active', isMatch);
            });
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations (respecting prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Expandable Technical Knowledge Section
     ------------------------------------------------------------------------ */
  const toggleFutureSkillsBtn = document.getElementById('toggle-future-skills');
  const futureSkillsPanel = document.getElementById('future-skills-panel');

  if (toggleFutureSkillsBtn && futureSkillsPanel) {
    toggleFutureSkillsBtn.addEventListener('click', () => {
      const isExpanded = toggleFutureSkillsBtn.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;
      toggleFutureSkillsBtn.setAttribute('aria-expanded', String(nextState));
      futureSkillsPanel.hidden = !nextState;
      const labelSpan = toggleFutureSkillsBtn.querySelector('span');
      if (labelSpan) {
        labelSpan.textContent = nextState ? 'Collapse' : 'Expand';
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Resume PDF Detection, Download Guard & Local PDF Preview
     ------------------------------------------------------------------------ */
  const resumePath = 'assets/resume/Gadha_Anil_Resume.pdf';
  const resumeFrame = document.getElementById('resume-pdf-frame');
  const resumePlaceholder = document.getElementById('resume-placeholder-state');
  const resumeStatusText = document.getElementById('resume-status-text');
  const resumeDownloadButtons = document.querySelectorAll('.js-resume-download');
  const localUploadInput = document.getElementById('resume-local-upload');

  let resumeAvailable = false;

  function displayResumePdf(srcUrl, statusMessage) {
    if (resumeFrame && resumePlaceholder) {
      resumeFrame.src = srcUrl;
      resumeFrame.hidden = false;
      resumePlaceholder.hidden = true;
    }
    if (resumeStatusText && statusMessage) {
      resumeStatusText.textContent = statusMessage;
    }
  }

  // Check if the uploaded PDF exists when running over http/https
  if (window.location.protocol.startsWith('http')) {
    fetch(resumePath, { method: 'HEAD' })
      .then((response) => {
        if (response.ok) {
          resumeAvailable = true;
          displayResumePdf(resumePath, 'Resume PDF is ready for preview and download.');
        }
      })
      .catch(() => {
        resumeAvailable = false;
      });
  }

  // Prevent broken 404 download when no PDF has been uploaded yet
  resumeDownloadButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      if (!resumeAvailable && window.location.protocol.startsWith('http')) {
        event.preventDefault();
        showToast('Resume PDF not uploaded yet. Add Gadha_Anil_Resume.pdf to assets/resume/ to enable download.');
      }
    });
  });

  // Allow owner to preview a local PDF file in-browser
  if (localUploadInput) {
    localUploadInput.addEventListener('change', (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (file.type !== 'application/pdf') {
        showToast('Please select a valid PDF file to preview.');
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      displayResumePdf(objectUrl, `Previewing local file: ${file.name}`);
      showToast(`Previewing ${file.name} in browser.`);
    });
  }

  /* ------------------------------------------------------------------------
     8. Social Placeholder Notification
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-social-placeholder]').forEach((link) => {
    link.addEventListener('click', () => {
      const platform = link.getAttribute('data-social-placeholder');
      showToast(`${platform} link is a placeholder. Update its href in index.html with your profile URL.`);
    });
  });

  /* ------------------------------------------------------------------------
     9. Contact Form Validation & Submission
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (contactForm) {
    const fields = {
      name: {
        input: document.getElementById('full-name'),
        errorEl: document.getElementById('error-full-name'),
        validate: (val) => (val.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).'),
      },
      email: {
        input: document.getElementById('email-address'),
        errorEl: document.getElementById('error-email-address'),
        validate: (val) => {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailPattern.test(val.trim()) ? '' : 'Please enter a valid email address.';
        },
      },
      subject: {
        input: document.getElementById('subject'),
        errorEl: document.getElementById('error-subject'),
        validate: (val) => (val.trim().length >= 3 ? '' : 'Please enter a subject (at least 3 characters).'),
      },
      message: {
        input: document.getElementById('message'),
        errorEl: document.getElementById('error-message'),
        validate: (val) => (val.trim().length >= 10 ? '' : 'Please enter a message (at least 10 characters).'),
      },
    };

    function validateField(fieldObj) {
      if (!fieldObj.input || !fieldObj.errorEl) return true;
      const errorMsg = fieldObj.validate(fieldObj.input.value);
      fieldObj.errorEl.textContent = errorMsg;
      fieldObj.input.classList.toggle('input-error', Boolean(errorMsg));
      fieldObj.input.setAttribute('aria-invalid', String(Boolean(errorMsg)));
      return !errorMsg;
    }

    function showFormFeedback(type, text) {
      if (!formFeedback) return;
      formFeedback.className = `form-feedback feedback-${type}`;
      formFeedback.textContent = text;
      formFeedback.hidden = false;
    }

    // Real-time validation on blur / input after error
    Object.values(fields).forEach((fieldObj) => {
      if (!fieldObj.input) return;
      fieldObj.input.addEventListener('blur', () => validateField(fieldObj));
      fieldObj.input.addEventListener('input', () => {
        if (fieldObj.input.classList.contains('input-error')) {
          validateField(fieldObj);
        }
      });
    });

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (formFeedback) formFeedback.hidden = true;

      let allValid = true;
      let firstInvalid = null;

      Object.values(fields).forEach((fieldObj) => {
        const isValid = validateField(fieldObj);
        if (!isValid) {
          allValid = false;
          if (!firstInvalid) firstInvalid = fieldObj.input;
        }
      });

      if (!allValid) {
        if (firstInvalid) firstInvalid.focus();
        showFormFeedback('error', 'Please fix the highlighted fields before submitting.');
        return;
      }

      const actionUrl = contactForm.getAttribute('action') || '';
      if (actionUrl.includes('YOUR_FORMSPREE_ID') || !actionUrl.startsWith('http')) {
        showFormFeedback(
          'info',
          'Validation passed! To receive real submissions, replace YOUR_FORMSPREE_ID in index.html with your Formspree form endpoint.'
        );
        return;
      }

      // Submit to configured Formspree / backend endpoint
      if (submitBtn) submitBtn.disabled = true;
      try {
        const response = await fetch(actionUrl, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(contactForm),
        });

        if (response.ok) {
          contactForm.reset();
          showFormFeedback('success', 'Thank you for reaching out! Your message has been sent.');
        } else {
          showFormFeedback('error', 'Something went wrong while sending your message. Please try again later.');
        }
      } catch (_err) {
        showFormFeedback('error', 'Network error: unable to send message right now.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
});

