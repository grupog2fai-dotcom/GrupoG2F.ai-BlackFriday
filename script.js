(() => {
  const WHATSAPP_NUMBER = '5511962236635';
  const PIX_CODE =
    '00020126760014br.gov.bcb.pix0121grupog2f.ai@gmail.com0229E-book_Google_meu_negocio_G2F520400005303986540519.905802BR5925GABRIEL_ALEXANDRE_DO_CARM6009SAO_PAULO62270523EbookGooglemeunegcioG2F630497BD';

  document.documentElement.classList.add('js-ready');

  // 1. Dynamic UTM capture & WhatsApp link builder
  const params = new URLSearchParams(window.location.search);
  const utmParts = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
    .map((k) => (params.get(k) ? `${k}: ${params.get(k)}` : null))
    .filter(Boolean);
  const utmSuffix = utmParts.length ? ` (Origem: ${utmParts.join(' | ')})` : '';

  document.querySelectorAll('[data-wa-message]').forEach((el) => {
    const baseMsg = el.getAttribute('data-wa-message') || '';
    const fullMsg = `${baseMsg}${utmSuffix}`;
    el.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMsg)}`);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  // 2. Sticky header scroll state + active nav spy
  const header = document.querySelector('.site-header');
  const navLinks = Array.from(document.querySelectorAll('.header-nav a[href^="#"]'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    }
    const offset = window.scrollY + 140;
    let activeId = sections[0]?.id || 'inicio';
    for (const sec of sections) {
      if (sec.offsetTop <= offset) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('href') === `#${activeId}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 3. Mobile drawer
  const drawer = document.getElementById('mobileDrawer');
  const openBtn = document.getElementById('menuToggle');
  const closeBtn = document.getElementById('menuClose');
  const setDrawer = (open) => {
    if (!drawer || !openBtn) return;
    drawer.classList.toggle('is-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  openBtn?.addEventListener('click', () => setDrawer(true));
  closeBtn?.addEventListener('click', () => setDrawer(false));
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) setDrawer(false);
  });
  drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawer(false);
  });

  // 4. Pix Copia e Cola with toast
  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3400);
  };

  document.querySelectorAll('[data-copy-pix]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PIX_CODE);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = PIX_CODE;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast('Código Pix de R$ 19,90 copiado. Cole no app do seu banco e envie o comprovante no WhatsApp.');
    });
  });

  // 5. FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.getAttribute('data-open') === 'true';
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.setAttribute('data-open', 'false');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.setAttribute('data-open', 'true');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 6. Countdown to 30/11/2026 23:59:59 BRT (-03:00)
  const countdownEl = document.getElementById('bfCountdown');
  const deadline = new Date('2026-11-30T23:59:59-03:00').getTime();
  const updateCountdown = () => {
    if (!countdownEl) return;
    const diff = deadline - Date.now();
    if (diff <= 0) {
      countdownEl.textContent = 'Janela encerrada';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    countdownEl.textContent = `Restam ${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}min`;
  };
  updateCountdown();
  setInterval(updateCountdown, 30000);

  // 7. Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
