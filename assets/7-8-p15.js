(window.ALT_MODES = window.ALT_MODES || {})['7-8-p15'] = 'a';
/* п.15 «Сайт.docx» — «Созвездие алтайских растений» (версия на одобрение, 2026-12-14).
   Слайды по СРЕДСТВАМ: у каждого средства своё созвездие из растений его состава (только экстракты растений —
   без прополиса, масел и прочего; составы — со страниц средств в магазине бренда glavparfumer.ru).
   Автосмена каждые 6,5 с + стрелки; клик по звезде — свойства растения + «Посмотреть средства с …» →
   каталог с подборкой всех средств, где это растение есть (catalog.html?ingr=…). */
(() => {
  // растения: описания — те же, что в составах линеек на сайте (с лендинга бренда); черника и клюква — мои тексты, показать бренду
  const PL = {
    brusnika: ['Брусника', 'Улучшает клеточный метаболизм, придаёт тонус, снимает раздражения.', 'брусникой'],
    grechiha: ['Гречиха', 'Содержит рутин, который замедляет старение кожи, уменьшает отёчность и укрепляет стенки сосудов.', 'гречихой'],
    kedr: ['Кедр', 'Алтайский кедр — природный «антибиотик»: укрепляет барьеры кожи и помогает регенерации.', 'кедром'],
    zemlyanika: ['Земляника', 'Богата витамином C: питает и увлажняет кожу, уменьшает покраснения.', 'земляникой'],
    oblepiha: ['Облепиха', 'Замедляет старение и защищает клетки от свободных радикалов.', 'облепихой'],
    kalina: ['Калина', 'Источник витамина K: укрепляет капилляры, помогает при сосудистой сеточке.', 'калиной'],
    romashka: ['Ромашка', 'Алтайская ромашка: выраженное успокаивающее и антисептическое действие.', 'ромашкой'],
    zhimolost: ['Жимолость', 'Глубоко увлажняет, повышает тонус и улучшает цвет лица, подтягивает.', 'жимолостью'],
    donnik: ['Донник', 'Стимулирует кровообращение, наполняя клетки кислородом.', 'донником'],
    shipovnik: ['Шиповник', 'Стимулирует обновление клеток эпидермиса, стойкий омолаживающий эффект.', 'шиповником'],
    pihta: ['Пихта', 'Укрепляет капилляры, улучшает тонус и структуру кожи.', 'пихтой'],
    chernika: ['Черника', 'Экстракт ягод черники богат антоцианами — сильными антиоксидантами, которые защищают тонкую кожу вокруг глаз.', 'черникой'],
    klyukva: ['Клюква', 'Экстракт ягод клюквы с витамином C освежает и тонизирует кожу.', 'клюквой'],
  };
  // растения в составе каждого средства (порядок — как в составе)
  const COMP = {
    'penka-norm': ['brusnika', 'grechiha', 'kedr'], 'krem-norm': ['brusnika', 'grechiha', 'kedr'], 'syv-norm': ['brusnika', 'grechiha', 'kedr'],
    'penka-dry': ['zemlyanika', 'oblepiha', 'kalina', 'romashka'], 'krem-dry': ['zemlyanika', 'oblepiha', 'kalina', 'romashka'], 'syv-dry': ['zemlyanika', 'oblepiha', 'kalina', 'romashka'],
    'penka-lift': ['zhimolost', 'pihta', 'donnik', 'shipovnik'], 'krem-lift': ['zhimolost', 'pihta', 'donnik', 'shipovnik'], 'syv-lift': ['zhimolost', 'pihta', 'donnik', 'shipovnik'],
    'eye-lift': ['chernika', 'klyukva'],
    'ruki-light': ['grechiha', 'kedr'], 'ruki-uvl': ['donnik', 'shipovnik', 'pihta'], 'ruki-pit': ['oblepiha', 'kalina', 'romashka'],
    'nogi-uvl': ['grechiha', 'kedr'], 'nogi-vos': ['oblepiha', 'kalina', 'romashka'], 'nogi-pit': ['donnik', 'shipovnik', 'pihta'],
  };
  // порядок слайдов: чередуем лицо / руки / ноги и линейки
  const ORDER = ['syv-lift', 'ruki-pit', 'krem-norm', 'nogi-pit', 'penka-dry', 'eye-lift', 'ruki-light', 'syv-dry', 'nogi-vos',
    'krem-lift', 'ruki-uvl', 'penka-norm', 'nogi-uvl', 'syv-norm', 'krem-dry', 'penka-lift'];
  // фигуры (поле 400×240) — свои для каждого вида средства, чтобы созвездия не повторялись
  const FIG = {
    2: [[[110, 150], [290, 90]], [[120, 90], [280, 160]]],
    3: [[[90, 170], [200, 70], [310, 160]], [[80, 90], [190, 170], [320, 100]], [[110, 70], [300, 80], [210, 180]]],
    4: [[[70, 160], [160, 80], [250, 150], [330, 70]], [[90, 80], [200, 130], [320, 80], [270, 190]], [[110, 180], [80, 80], [230, 60], [310, 160]]],
  };
  const LINKS = { 2: [[0, 1]], 3: [[0, 1], [1, 2]], 4: [[0, 1], [1, 2], [2, 3]] };
  const KIND = { penka: 0, krem: 1, syv: 2, eye: 0, ruki: 1, nogi: 2 };
  const STAR = 'M0,-11 L3,-3 L11,0 L3,3 L0,11 L-3,3 L-11,0 L-3,-3 Z';
  const word = n => n % 10 === 1 && n % 100 !== 11 ? 'средство' : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'средства' : 'средств');
  const withPlant = k => PRODUCTS.filter(p => (COMP[p.id] || []).includes(k));
  window.P15 = { PL, withPlant };   // для пузырей (7-8-pb.js)
  const B = window.PB_STAR || null;  // пузыри-картинки растений в созвездии (вариант пузырей В) — {ключ: картинка}
  const lineName = p => { const l = lineOf(p.line); return p.line === 'body' ? '' : ` · ${l.short}`; };

  // ---------- главная ----------
  const home = box => {
    const slides = ORDER.map(byId).filter(Boolean);
    let cur = 0, plant = null, timer = null, stopped = matchMedia('(prefers-reduced-motion: reduce)').matches, visible = false;
    box.innerHTML = `<div class="c15-stage">
        <button class="car-btn c15-arr c15-prev" aria-label="Предыдущее созвездие">←</button>
        <div class="c15-view" id="c15view"></div>
        <button class="car-btn c15-arr c15-next" aria-label="Следующее созвездие">→</button>
      </div>
      <div class="c15-dots" role="tablist">${slides.map((p, i) => `<button data-i="${i}" aria-label="${p.name}${lineName(p)}"></button>`).join('')}</div>
      <div class="c15-info" id="c15info" aria-live="polite"></div>`;
    const view = box.querySelector('#c15view'), info = box.querySelector('#c15info');
    const showPlant = k => {
      plant = k; const [n, t, g] = PL[k], list = withPlant(k), p = slides[cur], l = lineOf(p.line);
      view.querySelectorAll('.c15-star').forEach(s => s.classList.toggle('on', s.dataset.k === k));
      info.style.setProperty('--c', l.color);
      info.classList.toggle('c15-has-bub', !!(B && B[k]));
      info.innerHTML = `${B && B[k] ? `<img class="c15-bub" src="${B[k]}" alt="">` : ''}<div class="c15-h"><b>${n}</b><span class="c15-chip">в ${list.length} ${list.length === 1 ? 'средстве' : 'средствах'}</span></div>
        <p>${t}</p><a class="btn c15-go" href="catalog.html?ingr=${k}">Посмотреть средства с ${g} · ${list.length} →</a>`;
    };
    const show = (i, dir = 1) => {
      cur = (i + slides.length) % slides.length;
      const p = slides[cur], l = lineOf(p.line), ks = COMP[p.id], pts = FIG[ks.length][KIND[p.id.split('-')[0]] % FIG[ks.length].length];
      const html = `<div class="c15-slide" style="--c:${l.color}">
        <a class="c15-prod" href="product.html?id=${p.id}"><img src="${p.img}" alt=""><span><small>Созвездие средства</small><b>${esc(p.name)}</b><i>${p.line === 'body' ? l.short : 'линейка «' + l.short + '»'} · ${p.vol}</i></span></a>
        <svg viewBox="0 0 400 240" role="group" aria-label="Растения в составе: ${ks.map(k => PL[k][0]).join(', ')}">
          ${LINKS[ks.length].map(([a, b]) => `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}"/>`).join('')}
          ${ks.map((k, j) => { const [x, y] = pts[j]; return `<g class="c15-star" data-k="${k}" tabindex="0" role="button" aria-label="${PL[k][0]}" transform="translate(${x} ${y})" style="--d:${j * 0.12}s">
            <g class="c15-in"><circle class="c15-hit" r="34"/><circle class="c15-glow" r="16"/><path class="c15-shape" d="${STAR}"/>${B && B[k] ? `<image class="c15-bimg" href="${B[k]}" x="-27" y="-27" width="54" height="54"/>` : ''}<text y="${y < 120 ? (B ? -36 : -26) : (B ? 46 : 38)}">${PL[k][0]}</text></g></g>`; }).join('')}
        </svg></div>`;
      view.dataset.dir = dir > 0 ? 'f' : 'b';
      view.innerHTML = html;
      box.querySelectorAll('.c15-dots button').forEach((d, j) => d.classList.toggle('on', j === cur));
      showPlant(ks.includes(plant) ? plant : ks[0]);
    };
    const tick = () => { clearTimeout(timer); if (!stopped && visible) timer = setTimeout(() => { show(cur + 1); tick(); }, 6500); };
    const stop = () => { stopped = true; clearTimeout(timer); box.classList.add('c15-manual'); };
    box.querySelector('.c15-prev').onclick = () => { stop(); show(cur - 1, -1); };
    box.querySelector('.c15-next').onclick = () => { stop(); show(cur + 1); };
    box.querySelector('.c15-dots').onclick = e => { const d = e.target.closest('[data-i]'); if (d) { stop(); show(+d.dataset.i, +d.dataset.i >= cur ? 1 : -1); } };
    view.addEventListener('click', e => { const s = e.target.closest('.c15-star'); if (s) { stop(); showPlant(s.dataset.k); } });
    view.addEventListener('keydown', e => { const s = e.target.closest('.c15-star'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); stop(); showPlant(s.dataset.k); } });
    box.addEventListener('mouseenter', () => clearTimeout(timer)); box.addEventListener('mouseleave', tick);
    // свайп на телефоне
    let x0 = null;
    view.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    view.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) { stop(); show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); } });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? tick() : clearTimeout(timer); }, { threshold: .35 }).observe(box);
    show(0);
  };

  // ---------- каталог: подборка по растению ----------
  const k = new URLSearchParams(location.search).get('ingr');
  if (k && PL[k]) {
    const ids = new Set(withPlant(k).map(p => p.id));
    window.p15ok = p => ids.has(p.id);   // shop7: фильтр списка (patch в build7x SUB 7-8-p15)
    const bar = () => {
      const f1 = document.getElementById('f1'); if (!f1 || document.querySelector('.c15-bar')) return;
      const [n, t, g] = PL[k], c = ids.size;
      const b = document.createElement('div'); b.className = 'c15-bar'; b.style.setProperty('--c', 'var(--gold, #C9A227)');
      b.innerHTML = `<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="${STAR}"/></svg>
        <div><b>Средства с ${g}</b><span>${c} ${word(c)} · ${t}</span></div><a class="c15-reset" href="catalog.html">Сбросить</a>`;
      f1.parentNode.insertBefore(b, f1);
      // выбрали линейку — подборка по растению снимается
      f1.addEventListener('click', e => { if (e.target.closest('[data-l]')) { window.p15ok = null; b.remove(); } }, true);
    };
    addEventListener('DOMContentLoaded', () => { bar(); setTimeout(() => { if (window.p15ok && !/ingr=/.test(location.search)) history.replaceState(null, '', 'catalog.html?ingr=' + k); }, 0); });
    // shop7 переписывает адрес при каждой перерисовке — возвращаем растение в адрес, пока подборка активна
    const rs = history.replaceState.bind(history);
    history.replaceState = (s, t, u) => rs(s, t, window.p15ok && u && /catalog\.html/.test(u) ? 'catalog.html?ingr=' + k : u);
  }

  const start = () => { const box = document.getElementById('p15'); if (box) home(box); };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();
