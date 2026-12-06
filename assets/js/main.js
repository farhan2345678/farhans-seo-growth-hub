/* ==========================================================================
   Farhan's SEO Growth Hub — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Scroll Effect
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    });
  }

  // 2. Mobile Navigation Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 3. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const otherAns = other.querySelector('.faq-answer');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // 4. Testimonial Slider
  const track = document.querySelector('.slider-track');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  if (track && prevBtn && nextBtn) {
    let currentIndex = 0;
    const slides = track.querySelectorAll('.testimonial-card');

    const getVisibleCount = () => {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    };

    const updateSlider = () => {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, slides.length - visible);
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      const cardWidth = slides[0].getBoundingClientRect().width;
      const gap = 24;
      track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;
    };

    nextBtn.addEventListener('click', () => {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, slides.length - visible);
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      updateSlider();
    });

    prevBtn.addEventListener('click', () => {
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, slides.length - visible);
      currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
      updateSlider();
    });

    window.addEventListener('resize', updateSlider);
  }

  // 5. Free SEO Audit Modal
  const auditModal = document.getElementById('auditModal');
  const openAuditBtns = document.querySelectorAll('[data-open-audit]');
  const closeAuditBtn = document.getElementById('closeAuditModal');

  if (auditModal) {
    openAuditBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        auditModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModal = () => {
      auditModal.classList.remove('open');
      document.body.style.overflow = '';
    };

    if (closeAuditBtn) closeAuditBtn.addEventListener('click', closeModal);
    auditModal.addEventListener('click', (e) => {
      if (e.target === auditModal) closeModal();
    });
  }

  // 6. Lead & Audit Form Handling (WhatsApp-ready + Instant Confirmation)
  const forms = document.querySelectorAll('.js-lead-form');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      const data = new FormData(form);
      const name = data.get('name') || 'Business Owner';
      const business = data.get('business') || 'My Business';
      const phone = data.get('phone') || '';
      const service = data.get('service') || 'Local SEO';

      if (status) {
        status.className = 'form-status success';
        status.innerHTML = `Thank you, <strong>${escapeHtml(String(name))}</strong>! Your request for <strong>${escapeHtml(String(business))}</strong> (${escapeHtml(String(service))}) has been received. Farhan will reach out to <strong>${escapeHtml(String(phone))}</strong> shortly — or <a href="https://wa.me/8801584061681?text=${encodeURIComponent(`Hi Farhan, I'm ${name} from ${business}. I submitted a request for ${service}.`)}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">chat on WhatsApp now</a>.`;
      }
      form.reset();
    });
  });

  // 7. Blog Category Filter (on blog.html)
  const filterBtns = document.querySelectorAll('[data-blog-filter]');
  const blogCards = document.querySelectorAll('[data-blog-category]');
  if (filterBtns.length && blogCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-blog-filter');
        filterBtns.forEach((b) => b.classList.remove('btn-navy'));
        filterBtns.forEach((b) => b.classList.add('btn-outline-navy'));
        btn.classList.remove('btn-outline-navy');
        btn.classList.add('btn-navy');

        blogCards.forEach((card) => {
          const cardCat = card.getAttribute('data-blog-category');
          card.style.display = cat === 'all' || cat === cardCat ? 'flex' : 'none';
        });
      });
    });
  }
});

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
