{
/* =========================================================
   CONFIGURACIÓN — número de WhatsApp del cliente (con código
   de país, sin + ni espacios, p. ej. '51987654321').
   Vacío = modo demostración: los botones no abren ningún chat,
   solo muestran el mensaje que se enviaría.
   ========================================================= */
const WHATSAPP = '';

// origen: consulta | cotizacion | manejo | postventa | visita | reclamo | empresas (cambia el título de la vista previa)
const wa = (msg, origen = 'consulta') => WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
  : `#whatsapp-demo?${origen}&${encodeURIComponent(msg)}`;

// Modo demostración: en vez de escribir a un número de ejemplo, avisa qué pasaría
/* ---------- Vista previa de WhatsApp (modo demostración) ----------
   Un solo componente para toda la web: muestra el mensaje como lo vería
   el asesor en WhatsApp, con escritura animada, doble check y copiar. */
const WA_TITLES = {
  consulta: 'Vista previa de tu consulta',
  cotizacion: 'Vista previa de tu cotización',
  manejo: 'Solicitud de prueba de manejo',
  postventa: 'Solicitud de mantenimiento',
  visita: 'Solicitud de visita a tienda',
  reclamo: 'Registro de reclamo',
  empresas: 'Solicitud de propuesta corporativa'
};
const NOVARO_MARK = '<img src="favicon-192.png" alt="" width="44" height="44">';
// Formato de WhatsApp: *negrita*
const waFormat = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  .replace(/\*([^*\n]+)\*/g, '<b>$1</b>');
if (!WHATSAPP) {
  const demo = document.createElement('dialog');
  demo.className = 'wa-demo'; demo.setAttribute('aria-labelledby', 'waDemoTitle');
  demo.innerHTML = `<button class="dlg-close" type="button" aria-label="Cerrar">×</button>
    <span class="wa-demo-tag"><i></i>Modo demostración</span>
    <div><h2 id="waDemoTitle"></h2><p class="wa-demo-sub">Así se verá tu mensaje en WhatsApp.</p></div>
    <div class="wa-chat">
      <div class="wa-chat-head"><span class="wa-av">${NOVARO_MARK}</span><div><b>NOVARO · Ventas</b><small class="wa-status">WhatsApp Business</small></div></div>
      <div class="wa-chat-body" aria-live="polite">
        <div class="wa-typing" aria-label="Escribiendo"><span></span><span></span><span></span></div>
        <div class="wa-bubble" hidden><div class="wa-msg"></div><div class="wa-meta"><time></time>
          <svg class="wa-ticks" viewBox="0 0 18 12" aria-label="Enviado y leído"><path class="t1" d="M1 6.5l3.2 3.2L10.5 2.5"/><path class="t2" d="M7 9.7l.9.9L16.5 2.5"/></svg></div></div>
      </div>
    </div>
    <p class="wa-demo-note"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5M12 7.6v.1"/></svg>Esta demo no envía mensajes.</p>
    <div class="wa-demo-btns">
      <button class="btn btn-line wa-copy" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg><span>Copiar mensaje</span></button>
      <button class="btn btn-dark wa-demo-ok" type="button">Entendido</button>
    </div>
    <a class="wa-demo-sign" href="https://www.sigoapps.com" target="_blank" rel="noopener">Desarrollado por SIGO</a>`;
  document.body.append(demo);
  const $d = q => demo.querySelector(q);
  let raw = '', tmrs = [];
  const later = (fn, ms) => tmrs.push(setTimeout(fn, ms));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  demo.addEventListener('click', e => {
    if (e.target === demo || e.target.closest('.dlg-close, .wa-demo-ok')) demo.close();
  });
  demo.addEventListener('close', () => { tmrs.forEach(clearTimeout); tmrs = []; });
  $d('.wa-copy').addEventListener('click', async () => {
    const btn = $d('.wa-copy');
    try { await navigator.clipboard.writeText(raw); }
    catch { const t = document.createElement('textarea'); t.value = raw; demo.append(t); t.select(); document.execCommand('copy'); t.remove(); }
    btn.classList.add('ok'); btn.querySelector('span').textContent = '¡Copiado!';
    later(() => { btn.classList.remove('ok'); btn.querySelector('span').textContent = 'Copiar mensaje'; }, 2000);
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#whatsapp-demo"]');
    if (!a) return;
    e.preventDefault();
    const q = a.getAttribute('href').split('?')[1] || '';
    const k = q.indexOf('&'), origen = q.slice(0, k), msg = decodeURIComponent(q.slice(k + 1));
    raw = msg;
    tmrs.forEach(clearTimeout); tmrs = [];
    $d('#waDemoTitle').textContent = WA_TITLES[origen] || WA_TITLES.consulta;
    $d('.wa-msg').innerHTML = waFormat(msg);
    $d('time').textContent = new Date().toLocaleTimeString('es-PE', { hour: 'numeric', minute: '2-digit' });
    const bub = $d('.wa-bubble'), typ = $d('.wa-typing'), st = $d('.wa-status');
    const btn = $d('.wa-copy'); btn.classList.remove('ok'); btn.querySelector('span').textContent = 'Copiar mensaje';
    bub.hidden = true; bub.className = 'wa-bubble'; typ.hidden = false; st.textContent = 'escribiendo…';
    demo.showModal();
    $d('.wa-demo-ok').focus();
    const show = () => {
      typ.hidden = true; bub.hidden = false; st.textContent = 'WhatsApp Business';
      requestAnimationFrame(() => bub.classList.add('in'));
      later(() => bub.classList.add('sent'), reduce ? 0 : 450);
      later(() => bub.classList.add('read'), reduce ? 0 : 1100);
    };
    reduce ? show() : later(show, 1100);
  });
}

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

/* ---------- Colores y ficha técnica referencial por modelo ----------
   colors: [nombre, hex]. specs: [motor, transmisión, dato extra]
   La clave es el campo img del modelo. */
const C = {
  blanco: ['Blanco', '#f4f4f2'], negro: ['Negro', '#16171a'], gris: ['Gris grafito', '#4a4e55'],
  plata: ['Plata', '#b9bcc1'], rojo: ['Rojo', '#a3161c'], azul: ['Azul', '#1f3f73']
};
const DETAILS = {
  'byd-dolphin':        { colors: [['Azul surf', '#2f7f9a'], C.blanco, ['Rosa coral', '#d98a86'], C.gris], specs: ['Eléctrico 70 kW', 'Automática', 'Autonomía hasta 340 km'] },
  'byd-seal':           { colors: [['Plata ártico', '#c9ccd1'], ['Azul océano', '#26364f'], C.negro, C.blanco], specs: ['Eléctrico 230 kW', 'Automática', 'Autonomía hasta 570 km'] },
  'byd-song-plus-dm-i': { colors: [C.gris, C.blanco, ['Azul cobalto', '#24406b'], C.negro, ['Rojo granate', '#6e1b22']], specs: ['Híbrido enchufable 1.5L', 'e-CVT', 'Hasta 100 km en modo eléctrico'] },
  'chery-tiggo-4-pro':  { colors: [C.blanco, C.gris, C.rojo, C.azul], specs: ['Gasolina 1.5L', 'CVT', 'Tracción 4x2'] },
  'chery-tiggo-7-pro':  { colors: [C.plata, C.negro, C.blanco, ['Azul noche', '#1d2b45']], specs: ['Gasolina 1.5T', 'CVT', 'Tracción 4x2'] },
  'geely-coolray':      { colors: [C.blanco, C.gris, ['Rojo deportivo', '#b3121c'], ['Azul celeste', '#3a78b5']], specs: ['Gasolina 1.5T', 'Doble embrague 7 vel.', 'Tracción 4x2'] },
  'geely-emgrand':      { colors: [C.plata, C.blanco, C.negro, C.rojo], specs: ['Gasolina 1.5L', 'CVT', 'Maletera de 465 L'] },
  'mg-zs':              { colors: [C.blanco, ['Azul eléctrico', '#1d4fa3'], C.rojo, C.plata], specs: ['Gasolina 1.5L', 'CVT', 'Tracción 4x2'] },
  'mg-mg5':             { colors: [C.plata, C.blanco, C.negro, ['Azul zafiro', '#1e3a6e']], specs: ['Gasolina 1.5L', 'CVT', 'Maletera de 401 L'] },
  'changan-cs55-plus':  { colors: [C.gris, C.blanco, C.azul, C.negro], specs: ['Gasolina 1.5T', 'Doble embrague 7 vel.', 'Tracción 4x2'] },
  'haval-jolion':       { colors: [C.blanco, ['Verde salvia', '#6f8a7a'], C.gris, C.negro], specs: ['Híbrido 1.5L HEV', 'DHT automática', 'Tracción 4x2'] },
  'great-wall-poer':    { colors: [C.blanco, C.plata, C.negro, ['Verde militar', '#4b5440']], specs: ['Diésel 2.0T', 'Manual 6 vel.', 'Tracción 4x4'] },
  'jac-t8':             { colors: [C.blanco, C.plata, C.gris, C.rojo], specs: ['Diésel 2.0T', 'Manual 6 vel.', 'Tracción 4x4'] },
  'jetour-dashing':     { colors: [C.gris, C.blanco, ['Azul hielo', '#9fc3d8'], C.negro], specs: ['Gasolina 1.5T', 'Doble embrague 7 vel.', 'Tracción 4x2'] },
  'gac-gs3':            { colors: [C.blanco, C.plata, ['Naranja atardecer', '#d66a2c'], C.negro], specs: ['Gasolina 1.5T', 'Doble embrague 7 vel.', 'Tracción 4x2'] }
};
const slug = m => m.img;

/* ---------- Financiamiento: tasas de ejemplo ----------
   TASA: tasa efectiva anual estándar. PROMO: modelos con tasa preferencial. */
const TASA = 0.129;
const PROMO = { 'byd-dolphin': 0.049, 'geely-emgrand': 0.059, 'chery-tiggo-4-pro': 0.069, 'jetour-dashing': 0.079 };
const PLAZOS = [12, 24, 36, 48, 60];
const tasaDe = m => PROMO[m.img] ?? TASA;
const pct = x => (x * 100).toLocaleString('es-PE', { maximumFractionDigits: 1 }) + '%';
// Cuota fija (sistema francés) con la tasa mensual equivalente a la anual
const simular = (precio, inicialPct, meses, tea) => {
  const inicial = Math.round(precio * inicialPct / 100);
  const monto = precio - inicial;
  const i = Math.pow(1 + tea, 1 / 12) - 1;
  const cuota = i ? monto * i / (1 - Math.pow(1 + i, -meses)) : monto / meses;
  const total = inicial + cuota * meses;
  return { inicial, monto, cuota, intereses: cuota * meses - monto, total };
};

const TYPES = { all: 'Todos', suv: 'SUV', sedan: 'Sedán', hatch: 'Hatchback', pickup: 'Pick-up' };
const PLURAL = { suv: ['SUV', 'SUV'], sedan: ['sedán', 'sedanes'], hatch: ['hatchback', 'hatchbacks'], pickup: ['pick-up', 'pick-ups'] };
const fmt = n => 'US$ ' + n.toLocaleString('en-US');

const swatches = (colors, big) => colors.map(([n, hex], i) =>
  `<span class="sw" style="--c:${hex}" data-name="${n}"${big ? ` role="radio" tabindex="${i ? -1 : 0}" aria-checked="${!i}" aria-label="${n}"` : ''}></span>`).join('');

/* ---------- Catálogo: filtros, orden, favoritos y comparador ---------- */
const FUELS = { electrico: 'Eléctrico', hibrido: 'Híbrido', gasolina: 'Gasolina', diesel: 'Diésel' };
const fuelOf = m => { const t = DETAILS[m.img].specs[0]; return /^Eléc/.test(t) ? 'electrico' : /^Híb/.test(t) ? 'hibrido' : /^Diés/.test(t) ? 'diesel' : 'gasolina'; };
const PRICES = { '': 'Todos', a: 'Hasta US$ 20,000', b: 'US$ 20,000 a 30,000', c: 'Más de US$ 30,000' };
const inPrice = (m, k) => !k || (k === 'a' ? m.price <= 20000 : k === 'b' ? m.price > 20000 && m.price <= 30000 : m.price > 30000);
const cuotaRef = m => simular(m.price, 20, 60, tasaDe(m)).cuota;
const SORTS = {
  dest:  ['Destacados', () => 0],
  asc:   ['Precio: menor a mayor', (a, b) => a.price - b.price],
  desc:  ['Precio: mayor a menor', (a, b) => b.price - a.price],
  cuota: ['Cuota mensual más baja', (a, b) => cuotaRef(a) - cuotaRef(b)],
  az:    ['Nombre (A-Z)', (a, b) => `${a.brand} ${a.name}`.localeCompare(`${b.brand} ${b.name}`)]
};
const st = { type: 'all', brand: '', fuel: '', price: '', sort: 'dest' };

// Favoritos: se guardan solo en este navegador (localStorage)
const FAV_KEY = 'novaro:favoritos';
const favs = new Set((() => { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } })());
const saveFavs = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch {} };

// Comparador: hasta 3 modelos
const cmp = [];
const CMP_MAX = 3;

const heart = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.4 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>';

const filtered = () => {
  const list = models.filter(m =>
    (st.type === 'all' || (st.type === 'fav' ? favs.has(m.img) : m.type === st.type)) &&
    (!st.brand || m.brand === st.brand) && (!st.fuel || fuelOf(m) === st.fuel) && inPrice(m, st.price));
  return st.sort === 'dest' ? list : [...list].sort(SORTS[st.sort][1]);
};
const countText = n => {
  const extra = st.brand || st.fuel || st.price;
  if (st.type === 'fav') return `${n} ${n === 1 ? 'favorito guardado' : 'favoritos guardados'}`;
  if (st.type !== 'all' && !extra) return `${n} ${n === 1 ? PLURAL[st.type][0] : PLURAL[st.type][1]} ${n === 1 ? 'disponible' : 'disponibles'}`;
  if (extra || st.type !== 'all') return `${n} ${n === 1 ? 'modelo encontrado' : 'modelos encontrados'}`;
  return `${n} modelos disponibles`;
};

const renderCatalog = () => {
  const list = filtered();
  document.getElementById('catCount').textContent = countText(list.length);
  const favChip = chips.querySelector('[data-k=fav] .n');
  if (favChip) favChip.textContent = favs.size ? `(${favs.size})` : '';
  const nf = [st.type !== 'all', st.brand, st.fuel, st.price].filter(Boolean).length;
  const fc = document.getElementById('fClear');
  fc.hidden = !nf;
  fc.querySelector('.n').textContent = nf > 1 ? ` (${nf})` : '';
  if (!list.length) {
    document.getElementById('catalog').innerHTML = st.type === 'fav' && !favs.size
      ? `<div class="cat-empty"><span class="cat-empty-ico">${heart}</span><h3>Aún no tienes favoritos</h3><p>Toca el corazón de un modelo para guardarlo aquí. Se guardan en este navegador.</p></div>`
      : `<div class="cat-empty"><h3>No encontramos modelos con estos filtros</h3><p>Prueba con otra marca, tipo de motor o rango de precio.</p><button class="btn btn-line" type="button" data-clear>Limpiar filtros</button></div>`;
    return;
  }
  document.getElementById('catalog').innerHTML = list.map(m => {
    const full = `${m.brand} ${m.name}`;
    const { colors, specs } = DETAILS[m.img];
    const fav = favs.has(m.img), inCmp = cmp.includes(m.img);
    return `<article class="car">
      <a class="car-pic" href="#modelo/${slug(m)}" aria-label="Ver ficha del ${full}">
        ${m.tag ? `<span class="badge">${m.tag}</span>` : ''}
        <img src="img/catalogo/${m.img}.webp" alt="${full}" width="900" height="600" loading="lazy" decoding="async">
      </a>
      <button class="fav" type="button" data-fav="${m.img}" aria-pressed="${fav}" aria-label="Guardar ${full} en favoritos">${heart}</button>
      <div class="car-body">
        <span class="car-brand">${m.brand} · ${TYPES[m.type]}</span>
        <h3>${full}</h3>
        <ul class="car-specs"><li>${specs[0]}</li><li>${specs[1]}</li></ul>
        <div class="car-colors" aria-label="${colors.length} colores disponibles: ${colors.map(c => c[0]).join(', ')}">
          <span class="sws" aria-hidden="true">${swatches(colors)}</span>
          <span class="sw-label">${colors.length} colores</span>
        </div>
        <div class="car-price-row">
          <p class="car-price"><span class="lg">Precio referencial desde</span><span class="sm">Desde</span><b>${fmt(m.price)}</b></p>
          <p class="car-cuota"><b>${fmt(Math.round(cuotaRef(m)))}</b>/mes<small>20% inicial, 60 meses</small></p>
        </div>
        ${PROMO[m.img] ? `<span class="rate-tag">Tasa preferencial ${pct(PROMO[m.img])}</span>` : ''}
        <div class="car-actions">
          <a class="btn btn-line" href="#modelo/${slug(m)}">Ver modelo</a>
          <a class="btn btn-accent" href="#cotizar/${slug(m)}">Cotizar</a>
        </div>
        <label class="cmp-check"><input type="checkbox" data-cmp="${m.img}"${inCmp ? ' checked' : ''}><span>Comparar</span></label>
      </div>
    </article>`;
  }).join('');
};

const chips = document.getElementById('chips');
chips.innerHTML = Object.entries(TYPES).map(([k, v]) =>
  `<button class="chip" role="tab" data-k="${k}" aria-selected="${k === 'all'}">${v}</button>`).join('') +
  `<button class="chip chip-fav" role="tab" data-k="fav" aria-selected="false">${heart}Favoritos <span class="n"></span></button>`;
const opts = (o, sel) => Object.entries(o).map(([k, v]) => `<option value="${k}"${k === sel ? ' selected' : ''}>${v}</option>`).join('');
const fBrand = document.getElementById('fBrand'), fFuel = document.getElementById('fFuel'),
      fPrice = document.getElementById('fPrice'), fSort = document.getElementById('fSort');
fBrand.innerHTML = `<option value="">Todas</option>` + [...new Set(models.map(m => m.brand))].sort().map(b => `<option>${b}</option>`).join('');
fFuel.innerHTML = opts({ '': 'Todos', ...FUELS }, '');
fPrice.innerHTML = opts(PRICES, '');
fSort.innerHTML = opts(Object.fromEntries(Object.entries(SORTS).map(([k, v]) => [k, v[0]])), 'dest');
[[fBrand, 'brand'], [fFuel, 'fuel'], [fPrice, 'price'], [fSort, 'sort']].forEach(([el, k]) =>
  el.addEventListener('change', () => { st[k] = el.value; el.classList.toggle('on', k !== 'sort' && !!el.value); renderCatalog(); }));

const setFilter = k => {
  st.type = k;
  chips.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-selected', c.dataset.k === k));
  renderCatalog();
};
const clearFilters = () => {
  Object.assign(st, { brand: '', fuel: '', price: '' });
  fBrand.value = fFuel.value = fPrice.value = '';
  [fBrand, fFuel, fPrice].forEach(el => el.classList.remove('on'));
  setFilter('all');
};
chips.addEventListener('click', e => {
  const b = e.target.closest('.chip');
  if (b) setFilter(b.dataset.k);
});
document.getElementById('fClear').addEventListener('click', clearFilters);
// Enlaces del footer (SUV, Sedán…) llevan al catálogo ya filtrado
document.querySelectorAll('[data-filter]').forEach(a =>
  a.addEventListener('click', () => setFilter(a.dataset.filter)));

const catalogEl = document.getElementById('catalog');
catalogEl.addEventListener('click', e => {
  if (e.target.closest('[data-clear]')) return clearFilters();
  const f = e.target.closest('[data-fav]');
  if (!f) return;
  const id = f.dataset.fav;
  favs.has(id) ? favs.delete(id) : favs.add(id);
  saveFavs();
  f.setAttribute('aria-pressed', favs.has(id));
  f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop');
  if (st.type === 'fav') renderCatalog();
  else { const n = chips.querySelector('[data-k=fav] .n'); n.textContent = favs.size ? `(${favs.size})` : ''; }
});
catalogEl.addEventListener('change', e => {
  const c = e.target.closest('[data-cmp]');
  if (!c) return;
  const id = c.dataset.cmp, i = cmp.indexOf(id);
  if (c.checked) {
    if (cmp.length >= CMP_MAX) { c.checked = false; return cmpBarMsg(`Puedes comparar hasta ${CMP_MAX} modelos. Quita uno para agregar otro.`); }
    cmp.push(id);
  } else if (i > -1) cmp.splice(i, 1);
  renderCmpBar();
});
// En la tarjeta: al pasar el mouse por un color, la etiqueta muestra su nombre
catalogEl.addEventListener('mouseover', e => {
  const sw = e.target.closest('.car-colors .sw');
  if (!sw) return;
  sw.closest('.car-colors').querySelector('.sw-label').textContent = sw.dataset.name;
});
catalogEl.addEventListener('mouseout', e => {
  const box = e.target.closest('.car-colors');
  if (!box || box.contains(e.relatedTarget)) return;
  box.querySelector('.sw-label').textContent = `${box.querySelectorAll('.sw').length} colores`;
});

// Barra inferior del comparador
const cmpBar = document.getElementById('cmpBar');
let cmpTmr;
const cmpBarMsg = t => {
  const m = cmpBar.querySelector('.cmp-msg');
  m.textContent = t; m.hidden = false;
  clearTimeout(cmpTmr); cmpTmr = setTimeout(() => m.hidden = true, 3500);
};
const renderCmpBar = () => {
  cmpBar.hidden = !cmp.length;
  document.body.classList.toggle('has-cmp', cmp.length > 0);
  const slots = [...Array(CMP_MAX)].map((_, i) => {
    const m = models.find(x => x.img === cmp[i]);
    return m
      ? `<li class="cmp-slot"><img src="img/catalogo/${m.img}.webp" alt=""><span>${m.brand} ${m.name}</span><button type="button" data-rm="${m.img}" aria-label="Quitar ${m.brand} ${m.name} del comparador">×</button></li>`
      : `<li class="cmp-slot empty"><span>Agrega un modelo</span></li>`;
  }).join('');
  cmpBar.querySelector('.cmp-slots').innerHTML = slots;
  const go = cmpBar.querySelector('.cmp-go');
  go.textContent = `Comparar (${cmp.length})`;
  go.setAttribute('aria-disabled', cmp.length < 2);
  go.href = cmp.length >= 2 ? `#comparar/${cmp.join(',')}` : '#modelos';
};
cmpBar.addEventListener('click', e => {
  const rm = e.target.closest('[data-rm]');
  if (rm) { cmp.splice(cmp.indexOf(rm.dataset.rm), 1); syncCmpChecks(); renderCmpBar(); return; }
  if (e.target.closest('.cmp-clear')) { cmp.length = 0; syncCmpChecks(); renderCmpBar(); return; }
  const go = e.target.closest('.cmp-go');
  if (go && cmp.length < 2) { e.preventDefault(); cmpBarMsg('Elige al menos 2 modelos para comparar.'); }
});
const syncCmpChecks = () => catalogEl.querySelectorAll('[data-cmp]').forEach(c => c.checked = cmp.includes(c.dataset.cmp));

renderCatalog();

/* ---------- Testimonios (de ejemplo) ---------- */
const testis = [
  ['Compra de SUV', 'Todo el proceso fue claro, desde la cotización hasta la entrega.', 'Carla M., Lima', 'testimonio-compra-suv', 'Pareja recibiendo las llaves de su SUV'],
  ['Financiamiento', 'Me aprobaron el crédito rápido y la cuota se ajustó a lo que buscaba.', 'Lucía R., Arequipa', 'testimonio-financiamiento', 'Clienta sonriendo en el showroom'],
  ['Servicio técnico', 'Hago mis mantenimientos aquí y siempre cumplen con los tiempos.', 'Jorge P., Trujillo', 'testimonio-servicio-tecnico', 'Cliente en el taller de servicio técnico']
];
document.getElementById('testis').innerHTML = testis.map(([l, q, n, img, alt]) =>
  `<article class="testi"><div class="pic"><img src="img/fotos/${img}.webp" alt="${alt}" width="1672" height="941" loading="lazy" decoding="async"></div>
   <div class="t"><span class="lbl">${l}</span><q>${q}</q><small>${n}</small></div></article>`).join('');

/* ---------- Noticias ---------- */
const posts = [
  ['Guía', '¿Eléctrico, híbrido o gasolina? Cómo elegir tu próximo auto', 'Comparamos costos de uso, autonomía y mantenimiento para que decidas mejor.', '10 dic 2026', 'noticia-electricos', 'SUV eléctrico cargando en la tienda', [
    'Si recorres menos de 80 km al día y puedes cargar en casa, un eléctrico es el que menos cuesta por kilómetro: la energía y el mantenimiento son más baratos porque tiene muchas menos piezas que se desgastan.',
    'Un híbrido enchufable te deja hacer la semana en modo eléctrico y salir a carretera sin pensar en la carga. Un híbrido convencional no se enchufa, pero gasta mucho menos combustible en ciudad.',
    'La gasolina sigue siendo la opción de menor precio de compra y la más simple si viajas lejos con frecuencia. Un asesor puede comparar contigo el costo total a 5 años de cada alternativa.'
  ]],
  ['Postventa', 'Cada cuánto hacer el mantenimiento de tu auto nuevo', 'Lo que incluye cada servicio y cómo cuidar tu garantía.', '02 dic 2026', 'noticia-mantenimiento', 'Técnico revisando el motor de un auto', [
    'La mayoría de modelos pide un servicio cada 10,000 km o cada 12 meses, lo que ocurra primero. El primero suele ser a los 1,000 o 5,000 km según la marca.',
    'Cada servicio incluye cambio de aceite y filtros, revisión de frenos, suspensión, batería y actualización del software cuando corresponde.',
    'Para mantener la garantía, haz los servicios en un taller autorizado y guarda el registro en tu manual o en tu cuenta. Puedes agendar tu cita por WhatsApp.'
  ]],
  ['Novedades', 'Llegan nuevos SUV híbridos a nuestro showroom', 'Conoce las versiones, equipamiento y precios de lanzamiento.', '25 nov 2026', 'noticia-suv-hibridos', 'SUV híbridos en el showroom', [
    'Esta temporada sumamos nuevas versiones híbridas de SUV compactos y medianos, con consumos que bajan hasta un 40% frente a sus pares a gasolina.',
    'Todas llegan con cámara 360°, asistentes de manejo y pantalla con Apple CarPlay y Android Auto desde la versión de entrada.',
    'Agenda una prueba de manejo para conocerlas en persona y pregunta por los precios de lanzamiento.'
  ]]
];
document.getElementById('blog').innerHTML = posts.map(([c, t, d, f, img, alt], i) =>
  `<article class="post"><div class="pic"><img src="img/fotos/${img}.webp" alt="${alt}" width="1672" height="941" loading="lazy" decoding="async"></div>
   <div class="t"><span class="cat">${c}</span><h3>${t}</h3><p>${d}</p>
   <div class="meta"><span>${f}</span><a href="#noticia/${i + 1}" aria-label="Leer más: ${t}">Leer más →</a></div></div></article>`).join('');

/* ---------- Enlaces de WhatsApp ---------- */
document.querySelectorAll('.wa-link').forEach(a => {
  a.href = wa(a.dataset.msg || 'Hola', a.dataset.origin);
  a.target = '_blank';
  a.rel = 'noopener';
});
document.querySelector('.wa-float').innerHTML =
  '<svg viewBox="0 0 32 32" fill="#fff"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.6 5c2.1.9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4z"/></svg>';

/* ---------- Hero: carrusel de modelos destacados ----------
   model: el img del modelo en el catálogo (precio y ficha salen de ahí).
   img: foto recortada (PNG/WebP con transparencia) en img/hero/.
   word: texto grande de fondo. feats: [icono, texto] */
/* tires: punto de apoyo de cada rueda visible en la foto (x %, y %, ancho %):
   delantera lejana, delantera cercana y trasera cercana. Sirven para alinear
   el auto al piso y dibujar la sombra de contacto. */
const HERO = [
  { model: 'byd-song-plus-dm-i', img: 'byd-song-plus', word: 'SONG PLUS', feats: [['plug', 'Híbrido enchufable'], ['gearbox', 'Automática']],
    tires: [[14.1, 84.1, 7.2], [52.1, 86.0, 8.4], [89.0, 81.2, 6.8]] },
  { model: 'byd-seal',           img: 'byd-seal',      word: 'SEAL',      feats: [['bolt', '100% eléctrico'], ['range', 'Hasta 570 km']],
    tires: [[14.3, 82.9, 7.0], [54.8, 84.8, 8.4], [89.6, 78.0, 6.8]] },
  { model: 'jetour-dashing',     img: 'jetour-dashing', word: 'DASHING',  feats: [['turbo', 'Turbo 1.5T'], ['gearbox', 'Doble embrague']],
    tires: [[15.2, 86.8, 6.9], [55.0, 88.4, 8.3], [89.4, 82.5, 6.9]] }
];
const HI = {
  plug:    '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  gearbox: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 7v10M12 7v10M16 7v5M8 12h8"/>',
  bolt:    '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  range:   '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/>',
  turbo:   '<circle cx="12" cy="12" r="8"/><path d="M12 4c2 3 2 5 0 8s-2 5 0 8M4 12c3-2 5-2 8 0s5 2 8 0"/>'
};
const hIcon = n => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HI[n]}</svg>`;
const WHEELS = 0.865;                              // dónde tocan las ruedas dentro de la foto del auto
const heroSlides = document.getElementById('heroSlides');
heroSlides.innerHTML = HERO.map((h, i) => {
  const m = models.find(x => x.img === h.model);
  const t = h.tires, near = Math.max(...t.map(x => x[1]));
  // 4.ª rueda (oculta): completa el paralelogramo de apoyo
  const hidden = [t[0][0] + t[2][0] - t[1][0], t[0][1] + t[2][1] - t[1][1]];
  const pts = [t[0], t[1], t[2], hidden].map(([x, y]) => `${x},${y + 0.3}`).join(' ');
  const core = [t[0], t[1], t[2], hidden].map(([x, y]) => `${x},${y - 1.2}`).join(' ');
  // bajo el auto: oscurece el piso visible entre las ruedas (bajo el zócalo y el parachoques)
  const under = (a, b, h, op) => `<polygon points="${a[0]},${a[1] - 0.6} ${b[0]},${b[1] - 0.6} ${b[0]},${b[1] - h} ${a[0]},${a[1] - h}" fill="#000" opacity="${op}" filter="url(#sh${i}a)"/>`;
  const shadow = `<svg class="car-shadow" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs><filter id="sh${i}a" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
      <filter id="sh${i}b" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation=".45"/></filter></defs>
      <polygon points="${pts}" fill="#000" opacity=".75" filter="url(#sh${i}a)"/>
      <polygon points="${core}" fill="#000" opacity=".9" filter="url(#sh${i}b)"/>
      ${under(t[1], t[2], 8, .85)}${under(t[0], t[1], 7, .55)}
      ${t.map(([x, y, w]) => `<ellipse cx="${x}" cy="${y + 0.1}" rx="${w * 0.75}" ry="1.6" fill="#000" opacity=".8" filter="url(#sh${i}a)"/><ellipse cx="${x}" cy="${y}" rx="${w * 0.55}" ry=".8" fill="#000" filter="url(#sh${i}b)"/>`).join('')}
    </svg>`;
  // cada auto baja o sube lo justo para que su rueda más cercana toque la línea WHEELS
  return `<span class="slide${i ? '' : ' on'}" style="--dy:${(WHEELS * 100 - near).toFixed(2)}%">${shadow}<img src="img/hero/${h.img}.webp" alt="${m.brand} ${m.name}" width="1536" height="1024" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></span>`;
}).join('');
const pad = n => String(n).padStart(2, '0');
document.getElementById('heroTotal').textContent = pad(HERO.length);
let heroI = 0, timer;
const HERO_MS = 6000;
const fill = document.getElementById('heroFill');
const showHero = i => {
  heroI = (i + HERO.length) % HERO.length;
  const h = HERO[heroI], m = models.find(x => x.img === h.model), full = `${m.brand} ${m.name}`;
  heroSlides.querySelectorAll('.slide').forEach((s, k) => s.classList.toggle('on', k === heroI));
  document.getElementById('heroEyebrow').textContent = full.toUpperCase().replace(/DM-I$/, 'DM-i');
  document.getElementById('heroWord').textContent = h.word;
  document.getElementById('heroNow').textContent = pad(heroI + 1);
  document.getElementById('heroPrice').textContent = fmt(m.price);
  document.getElementById('heroFeats').innerHTML = h.feats.map(([ic, t]) => `<span>${hIcon(ic)}${t}</span>`).join('');
  document.getElementById('heroLink').href = `#modelo/${m.img}`;
  document.getElementById('heroLink').setAttribute('aria-label', `Ver ficha del ${full}`);
  document.getElementById('heroWa').href = wa(`Hola, quisiera información sobre el *${full}*.`);
  // Barra de progreso: muestra cuánto falta para el siguiente modelo
  fill.style.transition = 'none';
  fill.style.width = `${(heroI + (calm ? 1 : 0)) / HERO.length * 100}%`;
  if (!calm) requestAnimationFrame(() => requestAnimationFrame(() => {
    fill.style.transition = `width ${HERO_MS}ms linear`;
    fill.style.width = `${(heroI + 1) / HERO.length * 100}%`;
  }));
};
// Avance automático cada 6 s; se pausa con el mouse encima y si el usuario prefiere menos movimiento
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const restart = () => { clearInterval(timer); if (!calm) timer = setInterval(() => showHero(heroI + 1), HERO_MS); };
const go = i => { showHero(i); restart(); };
document.getElementById('heroPrev').addEventListener('click', () => go(heroI - 1));
document.getElementById('heroNext').addEventListener('click', () => go(heroI + 1));
const heroCar = document.getElementById('heroCar');
heroCar.addEventListener('mouseenter', () => { clearInterval(timer); fill.style.transition = 'none'; });
heroCar.addEventListener('mouseleave', () => go(heroI));
showHero(0);
restart();

// Apoya el auto sobre el piso del estudio. El fondo usa "cover", así que el piso cambia de
// altura según la pantalla: primero movemos el fondo para que el piso quede bajo las ruedas,
// y si el fondo ya no puede moverse más (dejaría un borde vacío), movemos el auto lo que falte.
const STUDIO = { w: 1672, h: 941, floor: 0.74 };   // floor: altura del piso en la foto (0 a 1)
const stage = document.getElementById('heroLink');
const mobile = matchMedia('(max-width: 860px)');
const placeCar = () => {
  stage.style.transform = '';
  if (mobile.matches) {
    // En móvil el estudio va solo detrás del auto (CSS), con el piso a la altura de las ruedas
    const w = stage.clientWidth, h = stage.clientHeight;
    const sc = Math.max(w / STUDIO.w, h / STUDIO.h), bh = STUDIO.h * sc;
    const y = Math.min(0, Math.max(h - bh, h * WHEELS - STUDIO.floor * bh));
    stage.style.setProperty('--bgy', `${Math.round(y)}px`);
    heroCar.style.backgroundPositionY = '';
    return;
  }
  const hr = heroCar.getBoundingClientRect(), sr = stage.getBoundingClientRect();
  const scale = Math.max(hr.width / STUDIO.w, hr.height / STUDIO.h);
  const bgH = STUDIO.h * scale;
  const wheelsY = sr.top - hr.top + sr.height * WHEELS;
  const wanted = wheelsY - STUDIO.floor * bgH;                  // posición ideal del fondo
  const bgY = Math.min(0, Math.max(hr.height - bgH, wanted));   // sin dejar bordes vacíos
  heroCar.style.backgroundPositionY = `${Math.round(bgY)}px`;
  const rest = Math.round(bgY - wanted);
  if (rest) stage.style.transform = `translateY(${rest}px)`;
};
addEventListener('resize', placeCar);
mobile.addEventListener('change', placeCar);
addEventListener('load', placeCar);
placeCar();

/* ---------- Preguntas frecuentes ---------- */
const faqs = [
  ['¿Qué garantía tienen los autos?', 'Todos los autos nuevos tienen garantía de fábrica de hasta 5 años o 150,000 km, según el modelo. La mantienes haciendo los mantenimientos en un taller autorizado.'],
  ['¿Cuánto necesito de cuota inicial?', 'Con crédito vehicular puedes empezar desde el 10% del precio. Evaluamos tu solicitud con bancos aliados en unas 24 horas.'],
  ['¿Puedo dejar mi auto usado como parte de pago?', 'Sí. Lo tasamos gratis en tienda y el monto se descuenta del precio del auto nuevo.'],
  ['¿Qué documentos necesito para comprar?', 'Tu DNI y, si financias, tus últimas boletas de pago o declaración de impuestos. Nosotros nos encargamos de la placa y el SOAT.'],
  ['¿En cuánto tiempo me entregan el auto?', 'Si el modelo y color están en stock, entre 3 y 7 días hábiles desde la firma, con placa y papeles en regla.']
];
document.getElementById('faq').innerHTML = faqs.map(([q, a], i) =>
  `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');

/* ---------- Iconos de redes sociales ---------- */
const SOCIAL = {
  fb: '<path fill="currentColor" stroke="none" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/>',
  ig: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".8" fill="currentColor"/>',
  tt: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.5 2.5 2 4 5 4.3"/>',
  yt: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor"/>'
};
document.querySelectorAll('.social a[data-s]').forEach(a =>
  a.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SOCIAL[a.dataset.s]}</svg>`);

/* ---------- Páginas informativas (se abren en la misma ventana que la ficha) ---------- */
const INFO = {
  tiendas: { title: 'Tiendas y horarios', html: `
    <p>Showrooms de lunes a sábado, de 9:00 a 19:00. Servicio técnico de lunes a viernes, de 8:00 a 18:00, y sábados hasta las 13:00.</p>
    <div class="stores">
      ${[['Lima', 'Av. Javier Prado Este 1450, San Isidro', 'Showroom y servicio técnico'],
         ['Arequipa', 'Av. Ejército 456, Cayma', 'Showroom y servicio técnico'],
         ['Trujillo', 'Av. América Sur 789', 'Showroom'],
         ['Cusco', 'Av. de la Cultura 321', 'Showroom'],
         ['Huancayo', 'Av. Ferrocarril 654', 'Showroom']].map(([c, d, t]) => `
      <div><h3>${c}</h3><p>${d}</p><p>${t}</p>
        <a class="link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d + ', ' + c)}" target="_blank" rel="noopener">Cómo llegar →</a></div>`).join('')}
    </div>
    <div class="ficha-cta"><a class="btn btn-accent" target="_blank" rel="noopener" href="${wa('Hola, quiero agendar una visita a una tienda.', 'visita')}">Agendar una visita</a></div>` },
  privacidad: { title: 'Política de privacidad', html: `
    <p>Usamos tus datos (nombre, teléfono y correo) solo para responder tus consultas, enviarte cotizaciones y gestionar tu compra o servicio.</p>
    <p>No vendemos ni compartimos tu información con terceros, salvo con los bancos aliados cuando solicitas un financiamiento y con tu autorización.</p>
    <p>Puedes pedir que actualicemos o eliminemos tus datos en cualquier momento escribiéndonos por WhatsApp.</p>` },
  reclamaciones: { title: 'Libro de reclamaciones', html: `
    <p>Si algo no salió como esperabas, queremos saberlo. Registra tu reclamo o queja y te responderemos en un plazo máximo de 15 días hábiles.</p>
    <p>Ten a mano tu DNI y, si aplica, el número de tu comprobante o de tu orden de servicio.</p>
    <div class="ficha-cta"><a class="btn btn-dark" target="_blank" rel="noopener" href="${wa('Hola, quiero registrar un reclamo.', 'reclamo')}">Registrar reclamo</a></div>` }
};

/* ---------- Ficha de modelo (ventana sobre la página) ----------
   Se abre con enlaces #modelo/<img>, así cada ficha tiene su propio link. */
const dlg = document.getElementById('ficha');
let lastFocus = null;
const openFicha = (id, vista) => {
  const m = models.find(x => slug(x) === id);
  if (!m) return;
  const d = DETAILS[m.img];
  const full = `${m.brand} ${m.name}`;
  const tea = tasaDe(m);
  const desde = simular(m.price, 20, 60, tea).cuota;
  dlg.innerHTML = `
    <button class="dlg-close" aria-label="Cerrar ficha">×</button>
    <div class="ficha">
      <div class="ficha-pic">
        ${m.tag ? `<span class="badge">${m.tag}</span>` : ''}
        <img src="img/catalogo/${m.img}.webp" alt="${full}" width="900" height="600">
      </div>
      <div class="ficha-info">
        <span class="car-brand">${m.brand} · ${TYPES[m.type]}</span>
        <h2 id="fichaTitle" tabindex="-1">${full}</h2>
        <p class="ficha-price">Precio referencial desde <b>${fmt(m.price)}</b>
          <span>o cuotas de ${fmt(Math.round(desde))} al mes* <small>(20% de inicial, 60 meses)</small></span>
          ${PROMO[m.img] ? `<span class="rate-tag">Tasa preferencial ${pct(tea)}</span>` : ''}</p>
        <div class="vista" data-v="ficha">
        <dl class="specs">
          <div><dt>Motor</dt><dd>${d.specs[0]}</dd></div>
          <div><dt>Transmisión</dt><dd>${d.specs[1]}</dd></div>
          <div><dt>Destacado</dt><dd>${d.specs[2]}</dd></div>
          <div><dt>Garantía</dt><dd>Hasta 5 años o 150,000 km</dd></div>
        </dl>
        <div class="ficha-colors">
          <p>Color: <strong id="colorName">${d.colors[0][0]}</strong></p>
          <div class="sws big" role="radiogroup" aria-label="Colores disponibles">${swatches(d.colors, true)}</div>
        </div>
        <div class="ficha-cta">
          <button class="btn btn-accent" type="button" data-go="sim">Cotizar</button>
          <a class="btn btn-line" target="_blank" rel="noopener" href="${wa(`Hola, quisiera agendar una *prueba de manejo* del *${full}*.\n\n¿Qué días y horarios tienen disponibles?`, 'manejo')}">Agendar prueba de manejo</a>
        </div>
        </div>
        <div class="vista sim" data-v="sim" hidden>
          <button class="back" type="button" data-go="ficha">← Volver a la ficha</button>
          <h3 id="simTitle" tabindex="-1">Simula tu cuota</h3>
          <label class="field">Cuota inicial <output id="simIniOut"></output>
            <input type="range" id="simIni" min="10" max="50" step="5" value="20"></label>
          <fieldset class="field"><legend>Plazo</legend>
            <div class="plazos">${PLAZOS.map(p => `<label><input type="radio" name="plazo" value="${p}"${p === 60 ? ' checked' : ''}><span>${p} meses</span></label>`).join('')}</div>
          </fieldset>
          <div class="sim-out" aria-live="polite">
            <div class="cuota"><span>Cuota mensual</span><b id="simCuota"></b><small id="simTasa"></small></div>
            <dl>
              <div><dt>Precio del auto</dt><dd>${fmt(m.price)}</dd></div>
              <div><dt>Cuota inicial</dt><dd id="simIniMonto"></dd></div>
              <div><dt>Monto a financiar</dt><dd id="simMonto"></dd></div>
              <div><dt>Total de intereses</dt><dd id="simInt"></dd></div>
              <div class="tot"><dt>Total a pagar</dt><dd id="simTotal"></dd></div>
            </dl>
          </div>
          <div class="ficha-cta">
            <a class="btn btn-accent" id="simWa" target="_blank" rel="noopener">Enviar mi cotización</a>
          </div>
        </div>
        <p class="note">*Simulación referencial con tasa efectiva anual referencial (${pct(TASA)} estándar), sin seguros ni gastos. Ficha y colores pueden variar según versión.</p>
      </div>
    </div>`;
  const setColor = sw => {
    dlg.querySelectorAll('.sws.big .sw').forEach(s => {
      const on = s === sw;
      s.setAttribute('aria-checked', on);
      s.tabIndex = on ? 0 : -1;
    });
    dlg.querySelector('#colorName').textContent = sw.dataset.name;
    color = sw.dataset.name;
    calc();
  };
  let color = '';
  const $ = q => dlg.querySelector(q);
  const calc = () => {
    const ini = +$('#simIni').value, n = +$('input[name=plazo]:checked').value;
    const r = simular(m.price, ini, n, tea);
    const f2 = x => fmt(Math.round(x));
    $('#simIniOut').textContent = `${ini}%`;
    $('#simCuota').textContent = f2(r.cuota);
    $('#simTasa').textContent = `${n} cuotas · tasa ${pct(tea)} anual${PROMO[m.img] ? ' (preferencial)' : ''}`;
    $('#simIniMonto').textContent = f2(r.inicial);
    $('#simMonto').textContent = f2(r.monto);
    $('#simInt').textContent = f2(r.intereses);
    $('#simTotal').textContent = f2(r.total);
    $('#simWa').href = wa([
      `Hola, quisiera cotizar el *${full}*.`, '',
      `*Color:* ${color}`,
      `*Precio:* ${fmt(m.price)}`,
      `*Inicial:* ${ini} % (${f2(r.inicial)})`,
      `*Plazo:* ${n} meses`,
      `*Cuota estimada:* ${f2(r.cuota)} al mes`, '',
      '¿Me pueden orientar sobre el financiamiento?'
    ].join('\n'), 'cotizacion');
  };
  const ver = v => {
    dlg.querySelectorAll('.vista').forEach(x => x.hidden = x.dataset.v !== v);
    $(v === 'sim' ? '#simTitle' : '#fichaTitle').focus();
  };
  dlg.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => ver(b.dataset.go)));
  $('.sim').addEventListener('input', calc);
  const group = dlg.querySelector('.sws.big');
  setColor(group.firstElementChild);
  group.addEventListener('click', e => { const sw = e.target.closest('.sw'); if (sw) setColor(sw); });
  group.addEventListener('keydown', e => {
    const all = [...group.children], i = all.indexOf(document.activeElement);
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (step === undefined || i < 0) return;
    e.preventDefault();
    const next = all[(i + step + all.length) % all.length];
    setColor(next); next.focus();
  });
  // Fondo del panel de la foto: degradado con los tonos de arriba y abajo de la misma foto,
  // así la foto se ve completa (sin recortes) y sin bandas de otro color
  const pic = $('.ficha-pic img');
  const paint = () => {
    try {
      const cv = document.createElement('canvas'); cv.width = 1; cv.height = 12;
      const cx = cv.getContext('2d'); cx.drawImage(pic, 0, 0, 1, 12);
      const px = y => `rgb(${[...cx.getImageData(0, y, 1, 1).data].slice(0, 3)})`;
      $('.ficha-pic').style.background = `linear-gradient(${px(0)}, ${px(0)} 30%, ${px(11)} 70%, ${px(11)})`;
    } catch (e) { /* si el navegador no deja leer la imagen, queda el gris por defecto */ }
  };
  pic.complete ? paint() : pic.addEventListener('load', paint);
  showDlg();
  if (vista === 'sim') ver('sim');
};
const showDlg = () => {
  dlg.querySelector('.dlg-close').addEventListener('click', () => closeFicha());
  if (!dlg.open) { lastFocus = document.activeElement; dlg.showModal(); }
  dlg.scrollTop = 0;
  dlg.querySelector('#fichaTitle').focus();
};
// Noticias y páginas informativas usan la misma ventana, en formato texto
const openText = (title, body, img, meta) => {
  dlg.innerHTML = `
    <button class="dlg-close" aria-label="Cerrar">×</button>
    <article class="doc">
      ${img ? `<img class="doc-pic" src="${img}" alt="" width="1672" height="941">` : ''}
      <div class="doc-body">
        ${meta ? `<span class="car-brand">${meta}</span>` : ''}
        <h2 id="fichaTitle" tabindex="-1">${title}</h2>
        ${body}
      </div>
    </article>`;
  showDlg();
};
const openPost = n => {
  const p = posts[n - 1];
  if (!p) return;
  const [c, t, , f, img, , body] = p;
  openText(t, body.map(x => `<p>${x}</p>`).join('') +
    `<div class="ficha-cta"><a class="btn btn-dark" target="_blank" rel="noopener" href="${wa('Hola, leí la nota "' + t + '" y quiero más información')}">Consultar con un asesor</a></div>`,
    `img/fotos/${img}.webp`, `${c} · ${f}`);
};
const openInfo = k => { const x = INFO[k]; if (x) openText(x.title, x.html); };
// Comparador: tabla con hasta 3 modelos lado a lado (#comparar/a,b,c)
const openCompare = ids => {
  const ms = ids.split(',').map(id => models.find(m => m.img === id)).filter(Boolean).slice(0, CMP_MAX);
  if (ms.length < 2) return;
  // si se llega por link directo, el comparador refleja esos modelos
  cmp.length = 0; cmp.push(...ms.map(m => m.img)); syncCmpChecks(); renderCmpBar();
  const best = f => Math.min(...ms.map(f));
  const minPrice = best(m => m.price), minCuota = best(m => Math.round(cuotaRef(m)));
  const row = (label, f) => `<tr><th scope="row">${label}</th>${ms.map(m => `<td>${f(m)}</td>`).join('')}</tr>`;
  dlg.innerHTML = `
    <button class="dlg-close" aria-label="Cerrar">×</button>
    <div class="cmp">
      <span class="car-brand">Comparador</span>
      <h2 id="fichaTitle" tabindex="-1">Compara ${ms.length} modelos</h2>
      <div class="cmp-scroll"><table class="cmp-table" style="--n:${ms.length}">
        <thead><tr><td></td>${ms.map(m => `<th scope="col">
          <img src="img/catalogo/${m.img}.webp" alt="" width="900" height="600">
          <span class="car-brand">${m.brand} · ${TYPES[m.type]}</span><b>${m.brand} ${m.name}</b></th>`).join('')}</tr></thead>
        <tbody>
          ${row('Precio referencial', m => `<b>${fmt(m.price)}</b>${m.price === minPrice ? '<span class="best">Menor precio</span>' : ''}`)}
          ${row('Cuota mensual*', m => `<b>${fmt(Math.round(cuotaRef(m)))}</b>${Math.round(cuotaRef(m)) === minCuota ? '<span class="best">Cuota más baja</span>' : ''}`)}
          ${row('Tasa anual', m => `${pct(tasaDe(m))}${PROMO[m.img] ? ' <span class="rate-tag">Preferencial</span>' : ''}`)}
          ${row('Motor', m => DETAILS[m.img].specs[0])}
          ${row('Transmisión', m => DETAILS[m.img].specs[1])}
          ${row('Destacado', m => DETAILS[m.img].specs[2])}
          ${row('Combustible', m => FUELS[fuelOf(m)])}
          ${row('Colores', m => `<span class="sws">${swatches(DETAILS[m.img].colors)}</span>`)}
          ${row('', m => `<div class="cmp-actions"><a class="btn btn-line" href="#modelo/${slug(m)}">Ver ficha</a><a class="btn btn-accent" href="#cotizar/${slug(m)}">Cotizar</a></div>`)}
        </tbody>
      </table></div>
      <p class="note">*Cuota referencial con 20% de inicial a 60 meses, sin seguros ni gastos.</p>
    </div>`;
  showDlg();
};
const closeFicha = () => {
  if (dlg.open) dlg.close();
};
dlg.addEventListener('close', () => {
  if (/^#(modelo|cotizar|noticia|info|comparar)\//.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
});
dlg.addEventListener('click', e => { if (e.target === dlg) closeFicha(); });
const fromHash = () => {
  const m = location.hash.match(/^#(modelo|cotizar|noticia|info|comparar)\/(.+)$/);
  if (!m) return closeFicha();
  const id = decodeURIComponent(m[2]);
  ({ modelo: openFicha, cotizar: x => openFicha(x, 'sim'), noticia: n => openPost(+n), info: openInfo, comparar: openCompare })[m[1]](id);
};
window.addEventListener('hashchange', fromHash);
fromHash();

/* ---------- Menú móvil ---------- */
const burger = document.getElementById('burger'), nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
}
