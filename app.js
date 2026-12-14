{
/* =========================================================
   CONFIGURACIÓN — número de WhatsApp del cliente (con código
   de país, sin + ni espacios). REEMPLAZAR.
   ========================================================= */
const WHATSAPP = '51999999999';

const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

/* ---------- Iconos de línea ---------- */
const I = {
  card:   '<path d="M3 7h18v10H3zM3 11h18"/>',
  swap:   '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
  quote:  '<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>',
  money:  '<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4"/>',
  key:    '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  wrench: '<path d="M14 6a4 4 0 0 0 5 5l-8 8a2 2 0 0 1-3-3z"/>',
  gear:   '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  wheel:  '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v6M5 15l5-2M19 15l-5-2"/>'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
document.querySelectorAll('.ico[data-i]').forEach(el => el.innerHTML = icon(el.dataset.i));

/* ---------- Pasos de compra ---------- */
const steps = [
  ['Cotiza', 'Elige tu modelo y recibe una cotización por WhatsApp o en tienda.'],
  ['Financia', 'Paga al contado o con crédito vehicular desde 10% de inicial.'],
  ['Recibe tu auto', 'Te entregamos tu auto con placa, SOAT y papeles en regla.'],
  ['Garantía', 'Disfruta tu garantía de fábrica y mantenimientos programados.']
];
document.getElementById('steps').innerHTML = steps.map(([t, d], i) =>
  `<li class="step"><div class="num">${i + 1}</div><h3>${t}</h3><p>${d}</p></li>`).join('');

/* ---------- Beneficios ---------- */
const feats = [
  ['shield', 'Garantía de fábrica', 'Hasta 5 años o 150,000 km según modelo.'],
  ['money', 'Financiamiento', 'Crédito vehicular con bancos aliados.'],
  ['wrench', 'Servicio técnico', 'Taller propio con técnicos certificados.'],
  ['gear', 'Repuestos originales', 'Stock permanente para entrega rápida.'],
  ['wheel', 'Prueba de manejo', 'Agenda tu test drive sin compromiso.']
];
document.getElementById('feats').innerHTML = feats.map(([i, t, d]) =>
  `<div class="feat"><span class="ico">${icon(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('');

/* ---------- Catálogo: 15 modelos de ejemplo ----------
   tipo: suv | sedan | hatch | pickup
   img: nombre del archivo en img/catalogo/ (sin .webp) */
const models = [
  { brand: 'BYD',        name: 'Dolphin',        type: 'hatch',  price: 27990, tag: 'Eléctrico', img: 'byd-dolphin' },
  { brand: 'BYD',        name: 'Seal',           type: 'sedan',  price: 44990, tag: 'Eléctrico', img: 'byd-seal' },
  { brand: 'BYD',        name: 'Song Plus DM-i', type: 'suv',    price: 37990, tag: 'Híbrido',   img: 'byd-song-plus-dm-i' },
  { brand: 'Chery',      name: 'Tiggo 4 Pro',    type: 'suv',    price: 18990, tag: 'Nuevo',     img: 'chery-tiggo-4-pro' },
  { brand: 'Chery',      name: 'Tiggo 7 Pro',    type: 'suv',    price: 25990, tag: '',          img: 'chery-tiggo-7-pro' },
  { brand: 'Geely',      name: 'Coolray',        type: 'suv',    price: 21490, tag: '',          img: 'geely-coolray' },
  { brand: 'Geely',      name: 'Emgrand',        type: 'sedan',  price: 15990, tag: 'Más vendido', img: 'geely-emgrand' },
  { brand: 'MG',         name: 'ZS',             type: 'suv',    price: 17990, tag: '',          img: 'mg-zs' },
  { brand: 'MG',         name: 'MG5',            type: 'sedan',  price: 14990, tag: '',          img: 'mg-mg5' },
  { brand: 'Changan',    name: 'CS55 Plus',      type: 'suv',    price: 23990, tag: '',          img: 'changan-cs55-plus' },
  { brand: 'Haval',      name: 'Jolion',         type: 'suv',    price: 22490, tag: 'Híbrido',   img: 'haval-jolion' },
  { brand: 'Great Wall', name: 'Poer',           type: 'pickup', price: 29990, tag: '4x4',       img: 'great-wall-poer' },
  { brand: 'JAC',        name: 'T8',             type: 'pickup', price: 26490, tag: '4x4',       img: 'jac-t8' },
  { brand: 'Jetour',     name: 'Dashing',        type: 'suv',    price: 27490, tag: 'Nuevo',     img: 'jetour-dashing' },
  { brand: 'GAC',        name: 'GS3',            type: 'suv',    price: 19990, tag: '',          img: 'gac-gs3' }
];
const TYPES = { all: 'Todos', suv: 'SUV', sedan: 'Sedán', hatch: 'Hatchback', pickup: 'Pick-up' };
const fmt = n => 'US$ ' + n.toLocaleString('en-US');

const renderCatalog = filter => {
  document.getElementById('catalog').innerHTML = models
    .filter(m => filter === 'all' || m.type === filter)
    .map(m => {
      const full = `${m.brand} ${m.name}`;
      return `<article class="car">
        <div class="car-pic">
          ${m.tag ? `<span class="badge">${m.tag}</span>` : ''}
          <img src="img/catalogo/${m.img}.webp" alt="${full}" width="900" height="600" loading="lazy" decoding="async">
        </div>
        <div class="car-body">
          <span class="car-brand">${m.brand} · ${TYPES[m.type]}</span>
          <h3>${full}</h3>
          <p class="car-price">Precio referencial desde<b>${fmt(m.price)}</b></p>
          <div class="car-actions">
            <a class="btn btn-line" href="#modelos">Ver modelo</a>
            <a class="btn btn-dark" href="${wa(`Hola, quiero cotizar el ${full}`)}" target="_blank" rel="noopener">Cotizar por WhatsApp</a>
          </div>
        </div>
      </article>`;
    }).join('');
};

const chips = document.getElementById('chips');
chips.innerHTML = Object.entries(TYPES).map(([k, v]) =>
  `<button class="chip" role="tab" data-k="${k}" aria-selected="${k === 'all'}">${v}</button>`).join('');
chips.addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (!b) return;
  chips.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-selected', c === b));
  renderCatalog(b.dataset.k);
});
renderCatalog('all');

/* ---------- Testimonios (de ejemplo) ---------- */
const testis = [
  ['Compra de SUV', 'Todo el proceso fue claro, desde la cotización hasta la entrega.', 'Cliente de ejemplo, Lima'],
  ['Financiamiento', 'Me aprobaron el crédito rápido y la cuota se ajustó a lo que buscaba.', 'Cliente de ejemplo, Arequipa'],
  ['Servicio técnico', 'Hago mis mantenimientos aquí y siempre cumplen con los tiempos.', 'Cliente de ejemplo, Trujillo']
];
document.getElementById('testis').innerHTML = testis.map(([l, q, n]) =>
  `<article class="testi"><div class="ph" data-ph="Foto o video del cliente"><span class="play">▶</span></div>
   <div class="t"><span class="lbl">${l}</span><q>${q}</q><small>${n}</small></div></article>`).join('');

/* ---------- Noticias ---------- */
const posts = [
  ['Guía', '¿Eléctrico, híbrido o gasolina? Cómo elegir tu próximo auto', 'Comparamos costos de uso, autonomía y mantenimiento para que decidas mejor.', '10 dic 2026'],
  ['Postventa', 'Cada cuánto hacer el mantenimiento de tu auto nuevo', 'Lo que incluye cada servicio y cómo cuidar tu garantía.', '02 dic 2026'],
  ['Novedades', 'Llegan nuevos SUV híbridos a nuestro showroom', 'Conoce las versiones, equipamiento y precios de lanzamiento.', '25 nov 2026']
];
document.getElementById('blog').innerHTML = posts.map(([c, t, d, f]) =>
  `<article class="post"><div class="ph" data-ph="Imagen del artículo"></div>
   <div class="t"><span class="cat">${c}</span><h3>${t}</h3><p>${d}</p>
   <div class="meta"><span>${f}</span><a href="#noticias">Leer más →</a></div></div></article>`).join('');

/* ---------- Enlaces de WhatsApp ---------- */
document.querySelectorAll('.wa-link').forEach(a => {
  a.href = wa(a.dataset.msg || 'Hola');
  a.target = '_blank';
  a.rel = 'noopener';
});
document.querySelector('.wa-float').innerHTML =
  '<svg viewBox="0 0 32 32" fill="#fff"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.6 5c2.1.9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>';

/* ---------- Hero: carrusel de modelos destacados ----------
   pos: encuadre de la foto (object-position) */
const HERO = [
  { name: 'SUV híbrido',     kind: 'SUV · Híbrido',     price: 32990, img: 'img/portada/suv-grafito.webp',     alt: 'SUV gris grafito en estudio oscuro', pos: '62% 60%' },
  { name: 'Sedán eléctrico', kind: 'Sedán · Eléctrico', price: 39990, img: 'img/portada/sedan-plateado.webp',  alt: 'Sedán eléctrico plateado en estudio oscuro', pos: '64% 62%' },
  { name: 'Jetour Dashing',  kind: 'SUV · Gasolina',    price: 27490, img: 'img/catalogo/jetour-dashing.webp', alt: 'Jetour Dashing', pos: '50% 55%' }
];
const CUOTAS = 36;
const heroSlides = document.getElementById('heroSlides');
const heroDots = document.getElementById('heroDots');
heroSlides.innerHTML = HERO.map((h, i) =>
  `<div class="slide${i ? '' : ' on'}" style="--pos:${h.pos}"><img src="${h.img}" alt="${h.alt}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></div>`).join('');
heroDots.innerHTML = HERO.map((h, i) =>
  `<button role="tab" aria-label="${h.name}" aria-selected="${!i}"></button>`).join('');
let heroI = 0, timer;
const showHero = i => {
  heroI = (i + HERO.length) % HERO.length;
  const h = HERO[heroI];
  heroSlides.querySelectorAll('.slide').forEach((s, k) => s.classList.toggle('on', k === heroI));
  heroDots.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-selected', k === heroI));
  document.getElementById('heroName').textContent = h.name;
  document.getElementById('heroKind').textContent = h.kind;
  document.getElementById('heroPrice').textContent = 'Desde ' + fmt(h.price);
  document.getElementById('heroFee').textContent = `${CUOTAS} cuotas de ${fmt(Math.ceil(h.price / CUOTAS))} sin intereses`;
  document.getElementById('heroWa').href = wa(`Hola, quiero información sobre el ${h.name} con cuotas sin intereses`);
};
// Avance automático cada 6 s; se pausa con el mouse encima y si el usuario prefiere menos movimiento
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const restart = () => { clearInterval(timer); if (!calm) timer = setInterval(() => showHero(heroI + 1), 6000); };
const go = i => { showHero(i); restart(); };
document.getElementById('heroPrev').addEventListener('click', () => go(heroI - 1));
document.getElementById('heroNext').addEventListener('click', () => go(heroI + 1));
heroDots.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) go([...heroDots.children].indexOf(b));
});
const heroCar = document.getElementById('heroCar');
heroCar.addEventListener('mouseenter', () => clearInterval(timer));
heroCar.addEventListener('mouseleave', restart);
showHero(0);
restart();

/* ---------- Menú móvil ---------- */
const burger = document.getElementById('burger'), nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
}
