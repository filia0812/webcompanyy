document.addEventListener('DOMContentLoaded', () => {
  const navPills = document.querySelectorAll('.nav-pill');
  const panels = document.querySelectorAll('.page-panel');
  const exploreMoreBtn = document.getElementById('btn-explore-more');
  const viewProjectsBtn = document.getElementById('btn-view-projects');
  const backAboutBtn = document.getElementById('btn-back-about');

  // 1. Animasi Mengetik (Typing Effect) di halaman Home
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const fullSubtitleText = "Holla, I'm Filia! Welcome to my little corner on the internet";

  function playTypingEffect() {
    if (!heroSubtitle) return;
    heroSubtitle.innerHTML = '';
    const textSpan = document.createElement('span');
    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'typing-cursor';
    heroSubtitle.appendChild(textSpan);
    heroSubtitle.appendChild(cursorSpan);

    let idx = 0;
    clearInterval(heroSubtitle._typingTimer);
    heroSubtitle._typingTimer = setInterval(() => {
      textSpan.textContent = fullSubtitleText.slice(0, idx + 1);
      idx += 1;
      if (idx >= fullSubtitleText.length) {
        clearInterval(heroSubtitle._typingTimer);
      }
    }, 32);
  }

  playTypingEffect();

  // 2. Animasi Muncul Beruntun (Staggered Reveal) tiap pindah halaman
  function applyStagger(panelEl) {
    if (!panelEl) return;
    const animatedItems = panelEl.querySelectorAll(
      '.about-right-bio p, .about-action-row, .gallery-card, .light-timeline-card, .exp-list li, .white-card, .social-box'
    );
    animatedItems.forEach((item, index) => {
      item.style.animationDelay = `${Math.min(index * 70, 420)}ms`;
    });
  }

  applyStagger(document.querySelector('.page-panel.active'));

  function openSection(targetId, themeMode = null) {
    panels.forEach((panel) => {
      panel.classList.remove('active');
    });

    navPills.forEach((pill) => {
      pill.classList.remove('active');
    });

    const selectedPanel = document.getElementById(targetId);
    if (selectedPanel) {
      applyStagger(selectedPanel);
      void selectedPanel.offsetWidth;
      selectedPanel.classList.add('active');
    }

    if (targetId === 'home') {
      playTypingEffect();
    }

    const activePill = document.querySelector(`.nav-pill[data-target="${targetId}"]`);
    if (activePill) {
      activePill.classList.add('active');
    }

    const resolvedTheme = themeMode || (activePill ? activePill.getAttribute('data-theme') : 'dark');
    document.body.classList.remove('dark-mode', 'light-mode');
    document.body.classList.add(resolvedTheme === 'light' ? 'light-mode' : 'dark-mode');

    window.scrollTo(0, 0);
  }

  navPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.getAttribute('data-target');
      const theme = pill.getAttribute('data-theme');
      openSection(target, theme);
    });
  });

  if (exploreMoreBtn) {
    exploreMoreBtn.addEventListener('click', () => openSection('about', 'dark'));
  }

  if (viewProjectsBtn) {
    viewProjectsBtn.addEventListener('click', () => openSection('projects', 'dark'));
  }

  if (backAboutBtn) {
    backAboutBtn.addEventListener('click', () => openSection('about', 'dark'));
  }

  // 3. Efek 3D Tilt Interaktif saat kursor diarahkan ke foto profil & kartu galeri
  const tiltCards = document.querySelectorAll('.profile-frame, .gallery-card');
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translate3d(0, -4px, 0)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // 4. Tombol buka/tutup dokumentasi1.jpg & dokumentasi2.jpg di Portfolio
  const openDocsBtn = document.getElementById('btn-open-docs');
  const closeDocsBtn = document.getElementById('btn-close-docs');
  const documentationBox = document.getElementById('documentation-box');

  if (openDocsBtn && documentationBox) {
    openDocsBtn.addEventListener('click', () => {
      documentationBox.classList.toggle('open');
    });
  }

  if (closeDocsBtn && documentationBox) {
    closeDocsBtn.addEventListener('click', () => {
      documentationBox.classList.remove('open');
    });
  }

  // 5. Lightbox Modal pembuka foto
  const photoTriggers = document.querySelectorAll('.img-hover-zoom[data-src]');
  const modal = document.getElementById('photo-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');
  const closeModalBtn = document.getElementById('close-modal');

  if (modal && modalImg) {
    photoTriggers.forEach((el) => {
      el.addEventListener('click', () => {
        const imgSrc = el.getAttribute('data-src');
        const caption = el.getAttribute('data-caption') || '';
        modalImg.src = imgSrc;
        modalImg.alt = caption;
        if (modalCaption) {
          modalCaption.textContent = caption;
        }
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });

    function closePhotoModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      modalImg.src = '';
    }

    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', closePhotoModal);
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closePhotoModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closePhotoModal();
      }
    });
  }

  // 6. Form kontak
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const msg = document.getElementById('sender-msg').value.trim();
      window.location.href = `mailto:filialxndra@gmail.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(msg)}`;
    });
  }
});