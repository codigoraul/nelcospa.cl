function safe(fn) {
  try { fn(); } catch (e) { /* no romper el sitio */ }
}

// Menú móvil y desplegable de Servicios
safe(() => {
  const btn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('menu');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a') && window.matchMedia('(max-width: 900px)').matches) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  const sub = document.querySelector('.has-sub');
  const toggle = document.querySelector('.sub-toggle');
  if (sub && toggle) {
    const set = (v) => { sub.classList.toggle('open', v); toggle.setAttribute('aria-expanded', v ? 'true' : 'false'); };
    toggle.addEventListener('click', (e) => { e.stopPropagation(); set(!sub.classList.contains('open')); });
    document.addEventListener('click', (e) => { if (!sub.contains(e.target)) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  }
});

// Aparición suave (el contenido queda visible si algo falla)
safe(() => {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.05 });
  items.forEach((el) => io.observe(el));
  setTimeout(() => items.forEach((el) => el.classList.add('in')), 2500);
});

// Formulario: abre el correo con el mensaje armado
safe(() => {
  const form = document.getElementById('form');
  const note = document.getElementById('form-note');
  if (!form) return;
  const email = form.dataset.email;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const nombre = String(f.get('nombre') || '').trim();
    const contacto = String(f.get('contacto') || '').trim();
    const mensaje = String(f.get('mensaje') || '').trim();
    if (!nombre || !contacto || !mensaje) {
      if (note) note.textContent = 'Completa nombre, contacto y mensaje para continuar.';
      return;
    }
    const servicio = f.get('servicio');
    const subject = 'Consulta web: ' + servicio;
    const body = `Nombre: ${nombre}\nContacto: ${contacto}\nServicio: ${servicio}\n\n${mensaje}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (note) note.textContent = 'Si no se abrió tu correo, escríbenos a ' + email + '.';
  });
});

// Slider del hero: cambia cada 6 s, se detiene con "reducir movimiento" o pestaña oculta
safe(() => {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (slides.length < 2) return;
  let cur = 0;
  let timer = null;
  const show = (i) => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((el, n) => el.classList.toggle('active', n === cur));
    dots.forEach((el, n) => {
      el.classList.toggle('active', n === cur);
      el.setAttribute('aria-current', n === cur ? 'true' : 'false');
    });
  };
  const start = () => {
    stop();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => show(cur + 1), 6000);
  };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  dots.forEach((d) => d.addEventListener('click', () => { show(Number(d.dataset.i)); start(); }));
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  start();
});

// Contacto: preselecciona el servicio según ?servicio=
safe(() => {
  const sel = document.getElementById('servicio');
  if (!sel) return;
  const want = new URLSearchParams(window.location.search).get('servicio');
  if (!want) return;
  const opt = [...sel.options].find((o) => o.value.toLowerCase() === want.toLowerCase());
  if (opt) sel.value = opt.value;
  // ?material= (desde los tipos de áridos): deja el mensaje empezado
  const mat = new URLSearchParams(window.location.search).get('material');
  const txt = document.querySelector('textarea[name="mensaje"]');
  if (mat && txt && !txt.value) txt.value = `Hola, quiero cotizar ${mat}. Cantidad aproximada: ___ m³. Ubicación de la obra: ___`;
});

// Galería: visor ampliado
safe(() => {
  const dlg = document.getElementById('lightbox');
  const items = [...document.querySelectorAll('.g-item')].sort((a, b) => (+a.dataset.i || 0) - (+b.dataset.i || 0));
  if (!dlg || !items.length) return;
  const img = document.getElementById('lb-img');
  const cap = document.getElementById('lb-cap');
  let cur = 0;
  const show = (i) => {
    cur = (i + items.length) % items.length;
    img.src = items[cur].dataset.src;
    img.alt = items[cur].dataset.alt;
    cap.textContent = items[cur].dataset.alt;
  };
  items.forEach((el, i) => el.addEventListener('click', () => { show(i); dlg.showModal(); }));
  dlg.querySelector('.lb-close').addEventListener('click', () => dlg.close());
  dlg.querySelector('.lb-prev').addEventListener('click', () => show(cur - 1));
  dlg.querySelector('.lb-next').addEventListener('click', () => show(cur + 1));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
});
