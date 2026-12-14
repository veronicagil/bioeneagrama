/* =========================================================
   Bioeneagrama · Verónica Gil — comportamiento de la web
   ========================================================= */

/* ---- Ajustes fáciles de cambiar ---- */
const WHATSAPP = '5491149169532';
const TEST_URL = '/test.html';
// Formulario de suscripción: se envía a tu Formspree (te llega al mail y queda en el panel de Formspree).
const SUSCRIPCION_URL = 'https://formspree.io/f/xnjwgnle';

/* Textos de los nueve eneatipos (los mismos que usa el test). */
const TIPOS = {
  1: { nombre: 'Integridad',  alias: 'El Organizador', resena: 'Energía orientada a la corrección y la integridad. Tiene una brújula interna muy clara de lo que está bien — y puede volverse muy exigente consigo mismo y con los demás cuando algo no cumple ese estándar.', motivacion: 'Ser bueno, íntegro, correcto', transformacion: 'Del perfeccionismo a la alegría' },
  2: { nombre: 'Generosidad', alias: 'El Servidor',    resena: 'Energía orientada al vínculo y al cuidado. Necesita sentirse querido y necesario — y puede perder de vista sus propias necesidades mientras atiende las de todos los demás.', motivacion: 'Ser amado y necesario', transformacion: 'Del servicio condicionado al altruismo' },
  3: { nombre: 'Éxito',       alias: 'El Realizador',  resena: 'Energía orientada al logro y la imagen. Tiene una gran capacidad para alcanzar metas y proyectar confianza — y puede confundir lo que logra con lo que verdaderamente es.', motivacion: 'Ser admirado y exitoso', transformacion: 'De la imagen a la autenticidad' },
  4: { nombre: 'Creatividad', alias: 'El Creativo',    resena: 'Energía orientada a la profundidad y la expresión. Tiene una sensibilidad muy afinada para lo bello y lo significativo — y puede quedarse atrapado en la intensidad de su mundo interior.', motivacion: 'Expresarse con profundidad y belleza', transformacion: 'Del mundo interior a la acción' },
  5: { nombre: 'Curiosidad',  alias: 'El Observador',  resena: 'Energía orientada al conocimiento y la autonomía. Analiza y comprende antes de actuar — y puede volverse tan reservado que el mundo pase sin que se involucre en él.', motivacion: 'Saber, ser competente', transformacion: 'De la sabiduría acumulada a la acción' },
  6: { nombre: 'Lealtad',     alias: 'El Colaborador', resena: 'Energía orientada a la seguridad y la lealtad. Es confiable y responsable, con una antena muy sensible para detectar amenazas — y puede paralizarse ante la duda o el miedo.', motivacion: 'Apoyo, seguridad y estructura', transformacion: 'De la lealtad a la paz interior' },
  7: { nombre: 'Entusiasmo',  alias: 'El Entusiasta',  resena: 'Energía orientada a la experiencia y la alegría. Tiene una vitalidad genuina y una capacidad real de ver posibilidades donde otros ven problemas — y puede evitar el dolor saltando siempre hacia lo siguiente.', motivacion: 'Ser feliz, disfrutar, vivir experiencias', transformacion: 'De la alegría dispersa a la sabiduría' },
  8: { nombre: 'Fuerza',      alias: 'El Luchador',    resena: 'Energía orientada al poder y la protección. Tiene presencia natural y valentía para enfrentar lo difícil — y puede volverse excesivamente intenso o controlador cuando siente que pierde terreno.', motivacion: 'Protegerse y decidir su camino', transformacion: 'De la justicia propia al altruismo' },
  9: { nombre: 'Armonía',     alias: 'El Pacificador', resena: 'Energía orientada a la armonía y la calma. Tiene una capacidad genuina para ver todos los lados y sostener el equilibrio — y puede olvidarse de sus propias necesidades para evitar el conflicto.', motivacion: 'Paz y armonía', transformacion: 'De la paz evitativa a la fe en sí mismo' }
};

document.documentElement.classList.add('js');
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wa = (txt) => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(txt);

/* ---- Botones de WhatsApp con mensaje precargado (atributo data-wa) ---- */
$$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

/* ---- Encabezado: sombra al bajar + menú del celular ---- */
const header = $('header.top');
const burger = $('.burger');
const onScroll = () => {
  header && header.classList.toggle('scrolled', scrollY > 8);
  const f = $('.wa-float');
  if (f) f.classList.toggle('show', scrollY > innerHeight * 0.6);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

function closeMenu() {
  document.body.classList.remove('menu-open');
  burger && burger.setAttribute('aria-expanded', 'false');
}
if (burger) {
  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('nav.menu a').forEach(a => a.addEventListener('click', closeMenu));
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  matchMedia('(min-width: 961px)').addEventListener('change', closeMenu);
}

/* ---- Sección activa en el menú ---- */
const navLinks = $$('nav.menu a[href^="#"], nav.menu a[href^="/#"]');
if (navLinks.length && 'IntersectionObserver' in window) {
  const map = new Map();
  navLinks.forEach(a => {
    const id = a.getAttribute('href').split('#')[1];
    const sec = document.getElementById(id);
    if (sec) map.set(sec, a);
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('on'));
        map.get(en.target).classList.add('on');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, sec) => io.observe(sec));
}

/* ---- Aparición suave ---- */
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('.rv, .espiral').forEach(el => io.observe(el));
} else {
  $$('.rv, .espiral').forEach(el => el.classList.add('in'));
}

/* ---- Ventana de cada eneatipo ---- */
const ficha = $('#ficha');
if (ficha) {
  let actual = 1;
  const pintar = (n) => {
    actual = n;
    const t = TIPOS[n];
    $('.ph', ficha).style.setProperty('--img', `url(/assets/img/enea-${n}.jpg)`);
    $('.ph span', ficha).textContent = n;
    $('h3', ficha).textContent = t.nombre;
    $('.alias', ficha).textContent = 'Eneatipo ' + n + ' · ' + t.alias;
    $('.resena', ficha).textContent = t.resena;
    $('.motivacion', ficha).textContent = t.motivacion;
    $('.transformacion', ficha).textContent = t.transformacion;
    $('.wa-lectura', ficha).href = wa('Hola Verónica, estuve leyendo sobre el eneatipo ' + n + ' (' + t.nombre + ') en tu web y quiero consultar por la sesión de lectura de bioeneagrama.');
  };
  $$('.tipo[data-n]').forEach(b => b.addEventListener('click', () => {
    pintar(+b.dataset.n);
    ficha.showModal();
  }));
  $('.cerrar', ficha).addEventListener('click', () => ficha.close());
  $('.prev', ficha).addEventListener('click', () => pintar(actual === 1 ? 9 : actual - 1));
  $('.next', ficha).addEventListener('click', () => pintar(actual === 9 ? 1 : actual + 1));
  ficha.addEventListener('click', e => { if (e.target === ficha) ficha.close(); });
  ficha.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') pintar(actual === 9 ? 1 : actual + 1);
    if (e.key === 'ArrowLeft') pintar(actual === 1 ? 9 : actual - 1);
  });
}

/* ---- Formulario de suscripción ---- */
$$('form.sus').forEach(form => {
  const msg = $('.msg', form);
  const nom = $('input[name="nombre"]', form);
  const mail = $('input[name="email"]', form);
  const btn = $('button[type="submit"]', form);
  const okMail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  const decir = (texto, tipo) => {
    msg.className = 'msg' + (tipo ? ' ' + tipo : '');
    msg.textContent = texto;
  };
  mail.addEventListener('input', () => mail.removeAttribute('aria-invalid'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = mail.value.trim();
    if (!email) { mail.setAttribute('aria-invalid', 'true'); mail.focus(); return decir('Escribí tu correo para poder enviarte las reflexiones.', 'err'); }
    if (!okMail(email)) { mail.setAttribute('aria-invalid', 'true'); mail.focus(); return decir('Revisá el correo: parece que falta algo (por ejemplo, nombre@gmail.com).', 'err'); }
    if ($('input[name="web"]', form).value) return decir('¡Gracias!', 'ok'); // trampa para robots

    btn.disabled = true;
    const original = btn.textContent;
    btn.textContent = 'Enviando…';
    decir('');
    try {
      const r = await fetch(SUSCRIPCION_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ _subject: 'Nueva suscripción a las reflexiones · ' + (nom.value.trim() || email), tipo: 'Suscripción al blog', nombre: nom.value.trim(), email, pagina: location.pathname })
      });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      decir('¡Listo! Ya estás en la lista. Te van a llegar las próximas reflexiones de Bioeneagrama.', 'ok');
    } catch (err) {
      msg.className = 'msg err';
      msg.innerHTML = 'No pudimos guardar tu correo en este momento. Probá de nuevo en un rato o <a href="' + wa('Hola Verónica, quiero recibir las reflexiones de Bioeneagrama. Mi correo es ' + email) + '" target="_blank" rel="noopener">escribime por WhatsApp</a>.';
    } finally {
      btn.disabled = false;
      btn.textContent = original;
    }
  });
});

/* ---- Año en el pie ---- */
$$('.anio').forEach(el => el.textContent = new Date().getFullYear());
