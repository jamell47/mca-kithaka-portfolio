/* =====================================================
   Kamenu Ward Campaign Site — main script
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- LOADING SCREEN ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hide'), 400);
  });

  /* ---------- CUSTOM CURSOR ---------- */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing(){
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = 'a, button, .glass-card, .masonry-item, input, textarea';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) ring.classList.add('grow');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) ring.classList.remove('grow');
  });

  /* ---------- BUTTON GLOW FOLLOW ---------- */
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      btn.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- NAVBAR SHRINK + ACTIVE LINK ---------- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    backToTop.classList.toggle('show', window.scrollY > 700);

    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });

  /* ---------- MOBILE MENU ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });

  /* ---------- BACK TO TOP ---------- */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  /* ---------- TYPING ANIMATION ---------- */
  const typedEl = document.getElementById('typedText');
  const phrases = [
    'Roads that reach every village.',
    'Clean water for every household.',
    'A voice that answers to Kamenu.',
    'Youth given real opportunity.'
  ];
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function typeLoop(){
    const current = phrases[phraseIdx];
    if (!deleting){
      charIdx++;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length){
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      charIdx--;
      typedEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0){
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 55);
  }
  typeLoop();

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- COUNTER ANIMATION ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 90));
        const tick = () => {
          current += step;
          if (current >= target){ el.textContent = target.toLocaleString(); return; }
          el.textContent = current.toLocaleString();
          requestAnimationFrame(tick);
        };
        tick();
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- PROGRESS BAR ANIMATION ---------- */
  const progressBars = document.querySelectorAll('.progress-fill');
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('animate');
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  progressBars.forEach(p => progressObserver.observe(p));

  /* ---------- GALLERY FILTER ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const masonryItems = document.querySelectorAll('.masonry-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      masonryItems.forEach(item => {
        const show = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('hidden', !show);
      });
    });
  });

  /* ---------- LIGHTBOX ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  masonryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('open');
    });
  });
  lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });

  /* ---------- TESTIMONIAL CAROUSEL ---------- */
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('carouselDots');
  const slides = track.children.length;
  let slideIdx = 0;

  for (let i = 0; i < slides; i++){
    const dot = document.createElement('button');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  }
  const dotEls = dotsWrap.querySelectorAll('button');

  function goToSlide(i){
    slideIdx = i;
    track.style.transform = `translateX(-${i * 100}%)`;
    dotEls.forEach((d, idx) => d.classList.toggle('active', idx === i));
  }
  let autoSlide = setInterval(() => {
    goToSlide((slideIdx + 1) % slides);
  }, 5000);
  track.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => goToSlide((slideIdx + 1) % slides), 5000);
  });

/* ---------- VIDEO PLAY BUTTON (placeholder) ---------- */
  const playBtn = document.getElementById('playBtn');
  playBtn.addEventListener('click', () => {
    playBtn.style.transform = 'scale(0.9)';
    setTimeout(() => { playBtn.style.transform = ''; }, 200);
  });

  /* ---------- KAMENU WARD MAP (Google Maps) ---------- */
  const mapBtn = document.getElementById('mapBtn');
  const mapCard = document.getElementById('mapCard');
  const mapFrame = document.getElementById('mapFrame');

  mapBtn.addEventListener('click', () => {
    // Build the Google Maps embed for Kamenu Ward, Thika, Kiambu, Kenya
    const iframe = document.createElement('iframe');
    iframe.src = 'https://maps.google.com/maps?width=100%25&height=400&hl=en&q=Kamenu%20Ward%2C%20Thika%2C%20Kiambu%2C%20Kenya&t=&z=14&ie=UTF8&iwloc=B&output=embed';
    iframe.width = '100%';
    iframe.height = '400';
    iframe.style.border = '0';
    iframe.loading = 'lazy';
    iframe.allowFullscreen = '';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.title = 'Map of Kamenu Ward, Thika, Kiambu, Kenya';
    iframe.setAttribute('aria-hidden', 'false');

    mapFrame.appendChild(iframe);
    mapFrame.classList.add('loaded');
    mapCard.classList.add('loaded');
    mapBtn.textContent = 'Open in Google Maps';
  });

  // If the user clicks the loaded map card again, open it in Google Maps directly
  mapFrame.addEventListener('click', () => {
    if (mapCard.classList.contains('loaded')){
      window.open('https://www.google.com/maps/search/?api=1&query=Kamenu+Ward,+Thika,+Kiambu,+Kenya', '_blank');
    }
  });

  /* ---------- CONTACT FORM ---------- */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = 'Thank you — the campaign team will be in touch soon.';
    contactForm.reset();
  });

  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    newsletterForm.querySelector('input').value = '';
    newsletterForm.querySelector('button').textContent = 'Subscribed ✓';
    setTimeout(() => { newsletterForm.querySelector('button').textContent = 'Subscribe'; }, 2500);
  });

  /* ---------- ANIMATED BACKGROUND (contour + network lines) ---------- */
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let w, h;
  function resize(){
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // contour ridge lines (evoking Kamenu's hill topography)
  const ridgeCount = 6;
  const ridges = Array.from({length: ridgeCount}, (_, i) => ({
    baseY: (h / (ridgeCount + 1)) * (i + 1),
    amp: 30 + Math.random() * 40,
    freq: 0.002 + Math.random() * 0.002,
    speed: 0.15 + Math.random() * 0.15,
    phase: Math.random() * 1000
  }));

  // floating network nodes
  const nodeCount = 22;
  const nodes = Array.from({length: nodeCount}, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.15,
    vy: (Math.random() - 0.5) * 0.15
  }));

  let t = 0;
  function drawBg(){
    ctx.clearRect(0, 0, w, h);

    // ridges
    ridges.forEach(r => {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 12){
        const y = r.baseY + Math.sin(x * r.freq + t * r.speed + r.phase) * r.amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(46,111,242,0.10)';
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // network nodes + connecting lines
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    });
    for (let i = 0; i < nodes.length; i++){
      for (let j = i + 1; j < nodes.length; j++){
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 160){
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(201,162,39,${0.12 * (1 - dist / 160)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(nodes[i].x, nodes[i].y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(245,247,250,0.35)';
      ctx.fill();
    }

    t += 1;
    requestAnimationFrame(drawBg);
  }
  drawBg();

  /* ---------- PARALLAX ON HERO PORTRAIT ---------- */
  const heroSection = document.querySelector('.hero');
  const portrait = document.querySelector('.hero-portrait');
  heroSection.addEventListener('mousemove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    portrait.style.transform = `translate(${px * 14}px, ${py * 14}px)`;
  });

});
