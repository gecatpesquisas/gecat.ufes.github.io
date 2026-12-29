/* Demonstração "A Americanas sinalizava?" (PT e EN). Dados: DFP consolidadas, CVM. */
(function () {
  const DATA = {"rows": [{"year": 2010, "income": 0.3242, "cash": 0.5271, "ta": -0.0305, "taLo": -0.0413, "taHi": 0.0942, "res": -0.0191, "resLo": -0.0122, "resHi": 0.1528, "n": 8}, {"year": 2011, "income": 0.3038, "cash": 0.7432, "ta": -0.055, "taLo": 0.0354, "taHi": 0.0781, "res": -0.0477, "resLo": 0.0513, "resHi": 0.0945, "n": 7}, {"year": 2012, "income": 0.3466, "cash": 0.3158, "ta": 0.0032, "taLo": -0.0216, "taHi": 0.0252, "res": 0.0056, "resLo": -0.013, "resHi": 0.045, "n": 7}, {"year": 2013, "income": 0.4026, "cash": 1.4103, "ta": -0.0909, "taLo": -0.0495, "taHi": 0.0286, "res": -0.0977, "resLo": -0.0093, "resHi": 0.059, "n": 7}, {"year": 2014, "income": 0.3552, "cash": -0.1663, "ta": 0.0369, "taLo": -0.0548, "taHi": 0.0324, "res": 0.026, "resLo": -0.0559, "resHi": 0.0474, "n": 7}, {"year": 2015, "income": 0.0645, "cash": 0.71, "ta": -0.0383, "taLo": -0.1144, "taHi": -0.027, "res": -0.0023, "resLo": -0.0789, "resHi": 0.0516, "n": 8}, {"year": 2016, "income": 0.0278, "cash": -1.199, "ta": 0.0598, "taLo": -0.0617, "taHi": -0.008, "res": 0.08, "resLo": -0.0418, "resHi": 0.0169, "n": 8}, {"year": 2017, "income": 0.0812, "cash": 0.437, "ta": -0.0171, "taLo": -0.0178, "taHi": 0.0366, "res": 0.0138, "resLo": -0.0401, "resHi": 0.0279, "n": 8}, {"year": 2018, "income": 0.2275, "cash": 1.4915, "ta": -0.0459, "taLo": -0.0284, "taHi": 0.0246, "res": -0.0334, "resLo": -0.0153, "resHi": 0.0346, "n": 8}, {"year": 2019, "income": 0.5813, "cash": 2.371, "ta": -0.0632, "taLo": -0.0497, "taHi": 0.0754, "res": -0.0457, "resLo": -0.0294, "resHi": 0.1304, "n": 10}, {"year": 2020, "income": 0.3149, "cash": 1.6056, "ta": -0.0388, "taLo": -0.1277, "taHi": 0.015, "res": -0.0055, "resLo": -0.0908, "resHi": 0.0515, "n": 13}, {"year": 2021, "income": 0.5438, "cash": -0.8256, "ta": 0.0287, "taLo": -0.0398, "taHi": 0.0359, "res": 0.0557, "resLo": 0.0068, "resHi": 0.0774, "n": 13}], "fixed": {"income": -6.2374, "cash": -2.5645, "ta": -0.077, "res": -0.0479}};
  const EN = document.documentElement.lang.toLowerCase().startsWith('en'), LOC = EN ? 'en-US' : 'pt-BR', t = (pt, en) => EN ? en : pt, $ = id => document.getElementById(id);
  const num = (v, d = 1) => { const s = Math.abs(v).toLocaleString(LOC, { minimumFractionDigits: d, maximumFractionDigits: d }); return (v < 0 && Number(Math.abs(v).toFixed(d)) !== 0 ? '\u2212' : '') + s; };
  const pct = v => num(v * 100) + '%', bi = v => (v < 0 ? '\u2212' : '') + t('R$\u00a0', 'BRL\u00a0') + num(Math.abs(v)) + t('\u00a0bi', '\u00a0bn');
  const INK = '#1d1d1b', SOFT = '#8b8b86', PALE = '#e4e4df', MARK = '#2f767b', PAPER = '#f7f8f7', rows = DATA.rows, fixed = DATA.fixed, last = rows.length - 1, H = 290;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const money = { domain: [-1.8, 2.8], ticks: [-1, 0, 1, 2], label: v => num(v, 0), unit: t('R$ bilhões', 'BRL billions') };
  const share = { domain: [-.13, .17], ticks: [-.1, -.05, 0, .05, .1, .15], label: v => num(v * 100, 0) + '%', unit: t('% do ativo inicial', '% of opening assets') };
  const res = { ...share, a: r => r.res, b: r => r.res, two: 0, lo: r => r.resLo, hi: r => r.resHi, band: 1, name: 'Americanas' };
  const STEPS = [
    { ...money, a: r => r.income, b: r => r.cash, two: 1, lo: () => 0, hi: () => 0, band: 0, name: t('lucro', 'income'),
      title: t('O que a empresa publicava', 'What the company published'),
      text: t('Lucro todos os anos, sempre abaixo de R$ 0,6 bilhão. O caixa operacional oscilava bem mais e foi negativo em 2014, 2016 e 2021.', 'Income every year, always below BRL 0.6 billion. Operating cash flow moved much more and was negative in 2014, 2016, and 2021.') },
    { ...share, a: r => r.ta, b: r => r.ta, two: 0, lo: () => 0, hi: () => 0, band: 0, name: 'accruals',
      title: t('A distância entre lucro e caixa são os accruals', 'The distance between income and cash is accruals'),
      text: t('Accrual positivo quer dizer lucro que ainda não virou caixa. Na Americanas, ele foi positivo em quatro dos doze anos: 2012, 2014, 2016 e 2021.', 'A positive accrual is income that has not yet become cash. At Americanas, it was positive in four of the twelve years: 2012, 2014, 2016, and 2021.') },
    { ...res, title: t('Quanto disso era anormal?', 'How much of it was abnormal?'),
      text: t('O modelo de Jones desconta o que a receita e o imobilizado explicam. O que sobra é o accrual anormal. A área cinza mostra a metade central dos pares do varejo. Em seis anos a Americanas ficou dentro dela e em cinco, abaixo.', 'The Jones model removes what revenue and PP&E explain. What is left is the abnormal accrual. The gray area shows the middle half of retail peers. Americanas was inside it in six years and below it in five.') },
    { ...res, focus: 6, title: t('Um ano se destaca: 2016', 'One year stands out: 2016'),
      text: t('O resíduo chegou a 8,0% do ativo, acima dos oito pares daquele ano. O caixa operacional foi de −R$ 1,2 bilhão. Era o fim da recessão iniciada em 2014, mas os pares passaram por ela e tiveram média de −2,0%. Não identificamos um fato específico da empresa que explique o número.', 'The residual reached 8.0% of assets, above all eight peers that year. Operating cash flow was −BRL 1.2 billion. It was the final year of the recession that began in 2014, but peers went through it too and averaged −2.0%. We did not identify a company-specific event that explains the number.') },
    { ...res, focus: last, title: t('2021 parecia comum', '2021 looked ordinary'),
      text: t('Este é o ano que a companhia depois refez. No balanço publicado, o resíduo foi de 5,6% do ativo, dentro da faixa dos pares: 7 dos 13 tinham resíduo menor e 6, maior.', 'This is the year the company later restated. In the published statements, the residual was 5.6% of assets, within the range of its peers: 7 of 13 had a smaller residual and 6 a larger one.') },
    { ...res, focus: last, fix: 1, title: t('A correção leva o ponto para baixo', 'The correction moves the point down'),
      text: t('Com os números reapresentados, o resíduo de 2021 cai de 5,6% para −4,8%. A diferença só ficou visível depois que a própria companhia refez as contas.', 'With the restated numbers, the 2021 residual falls from 5.6% to −4.8%. The difference became visible only after the company itself redid the accounts.') },
    { swap: 1, title: t('Por que o accrual não denunciou?', 'Why did the accrual not give it away?'),
      text: t('As verbas de propaganda aumentavam o lucro sem trazer caixa, o que eleva o accrual. O risco sacado aumentava o caixa operacional, o que o reduz. Um efeito escondia parte do outro. Essa é uma explicação possível, compatível com a correção dos dois números.', 'Advertising allowances raised income without bringing in cash, which increases the accrual. Supplier financing raised operating cash flow, which reduces it. One effect hid part of the other. This is one possible explanation, consistent with the correction of both numbers.') },
    { ...res, fix: 1, focus: 6, title: t('Então, sinalizava?', 'So, did it signal?'),
      text: t('Não de forma consistente. Em doze anos, o modelo de Jones destacou a Americanas só em 2016, e 2021 passou como um ano comum. Olhar apenas os accruals não bastava.', 'Not consistently. In twelve years, the Jones model singled out Americanas only in 2016, and 2021 passed as an ordinary year. Looking at accruals alone was not enough.') }
  ];

  const el = (tag, attrs, text) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text !== undefined) e.textContent = text; return e; };
  const box = $('am-chart'); let step = 0, shown = null, frame = 0, timer = 0, guess = '', chart = null;

  function layout() {
    const w = Math.max(280, box.clientWidth), left = 46, right = 78;
    return { w, left, right, x: i => left + 12 + i / last * (w - left - right - 18) };
  }
  // Posições em pixels de cada passo; a transição é feita entre elas.
  function pose(S) {
    const y = v => 26 + (S.domain[1] - v) / (S.domain[1] - S.domain[0]) * (H - 58);
    return { a: rows.map(r => y(S.a(r))), b: rows.map(r => y(S.b(r))), lo: rows.map(r => y(S.lo(r))), hi: rows.map(r => y(S.hi(r))), two: S.two, band: S.band, fix: S.fix || 0, fy: y(S.fix ? fixed.res : S.a(rows[last])), zero: y(0), y };
  }
  const mix = (p, q, k) => Array.isArray(p) ? p.map((v, i) => v + (q[i] - v) * k) : p + (q - p) * k;
  function paint(P, S, k) {
    const { w, left, right, x } = layout(), svg = el('svg', { width: w, height: H, viewBox: `0 0 ${w} ${H}`, role: 'img', 'aria-label': S.title + '. ' + S.text }), add = (g, a, s) => svg.appendChild(el(g, a, s)), end = pose(S);
    const line = v => v.map((y, i) => x(i) + ',' + y).join(' ');
    add('polygon', { points: line(P.hi) + ' ' + P.lo.map((y, i) => x(i) + ',' + y).reverse().join(' '), fill: PALE, opacity: P.band });
    add('line', { x1: left, x2: w - right, y1: P.zero, y2: P.zero, stroke: SOFT, 'stroke-width': .8 });
    add('line', { x1: left, x2: left, y1: 26, y2: H - 32, stroke: INK }); add('line', { x1: left, x2: w - right, y1: H - 32, y2: H - 32, stroke: INK });
    S.ticks.forEach(v => { const y = end.y(v); add('line', { x1: left - 5, x2: left, y1: y, y2: y, stroke: INK, opacity: k }); const e = add('text', { x: left - 9, y: y + 4, 'text-anchor': 'end', class: 'sim-axis', opacity: k }, S.label(v)); return e; });
    add('text', { x: 0, y: 12, class: 'sim-label', opacity: k }, S.unit);
    rows.forEach((r, i) => { add('line', { x1: x(i), x2: x(i), y1: H - 32, y2: H - 27, stroke: INK }); if (w > 620 || (r.year - 2010) % 3 === 0 || i === last) if (w > 620 || r.year !== 2019) add('text', { x: x(i), y: H - 12, 'text-anchor': 'middle', class: 'sim-axis' }, String(r.year)); });
    if (S.focus !== undefined) add('line', { x1: x(S.focus), x2: x(S.focus), y1: 26, y2: H - 32, stroke: MARK, 'stroke-width': 1, opacity: k });
    if (P.two > .01) { add('polyline', { points: line(P.b), fill: 'none', stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 3', opacity: P.two }); P.b.forEach((y, i) => add('rect', { x: x(i) - 3, y: y - 3, width: 6, height: 6, fill: PAPER, stroke: INK, 'stroke-width': 1.2, opacity: P.two })); }
    add('polyline', { points: line(P.a), fill: 'none', stroke: INK, 'stroke-width': 1.6 });
    P.a.forEach((y, i) => add('circle', { cx: x(i), cy: y, r: S.focus === i ? 3 + 2.5 * k : 3, fill: S.focus === i ? MARK : INK }));
    if (P.fix > .01) {
      add('line', { x1: x(last), x2: x(last), y1: P.a[last], y2: P.fy, stroke: MARK, 'stroke-width': 1.6 });
      add('circle', { cx: x(last), cy: P.fy, r: 5, fill: PAPER, stroke: MARK, 'stroke-width': 1.8 });
      add('text', { x: x(last) + 10, y: P.fy + 4, class: 'sim-label', opacity: P.fix * k }, t('corrigido', 'restated'));
    }
    if (S.two) { let a = P.a[last] + 4, b = P.b[last] + 4; if (Math.abs(a - b) < 16) b = a + 16; add('text', { x: x(last) + 10, y: a, class: 'sim-label', opacity: k }, S.name); add('text', { x: x(last) + 10, y: b, class: 'sim-label', opacity: k }, t('caixa', 'cash')); }
    else add('text', { x: x(last) + 10, y: P.a[last] + 4, class: 'sim-label', opacity: k }, S.fix ? t('publicado', 'published') : S.name);
    if (S.focus === 6) add('text', { x: x(6), y: P.a[6] - 12, 'text-anchor': 'middle', class: 'sim-value', opacity: k }, pct(rows[6].res));
    if (S.focus === last && !S.fix) add('text', { x: x(last) - 10, y: P.a[last] - 10, 'text-anchor': 'end', class: 'sim-value', opacity: k }, pct(rows[last].res));
    if (S.fix && S.focus === last) add('text', { x: x(last) - 8, y: P.fy + 20, 'text-anchor': 'end', class: 'sim-value', opacity: k }, pct(fixed.res));
    if (reveal < 1) {
      const d = el('defs', {}), c = el('clipPath', { id: 'am-clip' }); c.appendChild(el('rect', { x: 0, y: 0, width: x(0) - 6 + (x(last) - x(0) + 14) * reveal, height: H })); d.appendChild(c); svg.appendChild(d);
      svg.querySelectorAll('polyline,polygon,circle,rect[height="6"]').forEach(e => e.setAttribute('clip-path', 'url(#am-clip)')); svg.querySelectorAll('.sim-label').forEach((e, i) => { if (i) e.setAttribute('opacity', 0); });
    }
    box.replaceChildren(svg);
  }
  // Passo 7: publicado e corrigido em 2021.
  function swap(k) {
    const w = layout().w, svg = el('svg', { width: w, height: H, viewBox: `0 0 ${w} ${H}`, role: 'img', 'aria-label': t('Lucro, caixa e accrual de 2021, publicados e corrigidos', '2021 income, cash, and accrual, published and restated') }), add = (g, a, s) => svg.appendChild(el(g, a, s));
    const x = v => 14 + (v + 7) / 9 * (w - 42), r = rows[last];
    add('text', { x: 0, y: 12, class: 'sim-label' }, t('2021, R$ bilhões', '2021, BRL billions'));
    add('line', { x1: x(0), x2: x(0), y1: 26, y2: H - 32, stroke: SOFT, 'stroke-width': .8 });
    [[t('Lucro líquido', 'Net income'), r.income, fixed.income], [t('Caixa operacional', 'Operating cash flow'), r.cash, fixed.cash], ['Accrual', r.income - r.cash, fixed.income - fixed.cash]].forEach(([name, a, b], i) => {
      const y = 62 + i * 74, now = a + (b - a) * k;
      add('text', { x: x(-7), y: y - 22, class: 'sim-axis', 'font-weight': 600 }, name);
      add('line', { x1: x(a), x2: x(now), y1: y, y2: y, stroke: MARK, 'stroke-width': 1.6 });
      add('circle', { cx: x(a), cy: y, r: 5, fill: INK }); add('circle', { cx: x(now), cy: y, r: 5, fill: PAPER, stroke: MARK, 'stroke-width': 1.8 });
      add('text', { x: x(a), y: y + 21, 'text-anchor': 'middle', class: 'sim-value' }, num(a)); if (k > .6) add('text', { x: x(b), y: y + 21, 'text-anchor': 'middle', class: 'sim-value' }, num(b));
    });
    add('line', { x1: x(-7), x2: x(2), y1: H - 32, y2: H - 32, stroke: INK });
    [-6, -4, -2, 0, 2].forEach(v => { add('line', { x1: x(v), x2: x(v), y1: H - 32, y2: H - 27, stroke: INK }); add('text', { x: x(v), y: H - 12, 'text-anchor': 'middle', class: 'sim-axis' }, num(v, 0)); });
    box.replaceChildren(svg);
  }

  let auto = true, reveal = 1;
  // Começa sozinho quando aparece na tela, espera quando sai e para de vez quando a pessoa mexe.
  function whenSeen(box, start, pause) {
    if (calm || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(e => { if (e[e.length - 1].isIntersecting) start(); else pause(); }, { threshold: .6 }).observe(box);
  }
  function show(i, still, grow) {
    step = Math.max(0, Math.min(STEPS.length - 1, i));
    const S = STEPS[step], from = shown, start = performance.now(), length = still || calm ? 0 : grow ? 2600 : S.swap ? 1400 : 950;
    $('am-count').textContent = (step + 1) + t(' de ', ' of ') + STEPS.length;
    $('am-title').textContent = S.title; $('am-text').textContent = S.text;
    $('am-back').disabled = step === 0; $('am-next').textContent = step === STEPS.length - 1 ? t('Ver de novo', 'Start over') : t('Avançar', 'Next');
    $('am-guess').textContent = step === STEPS.length - 1 && guess ? t('Seu palpite no início: ', 'Your guess at the start: ') + guess + '.' : '';
    cancelAnimationFrame(frame);
    const goal = S.swap ? null : pose(S);
    const tick = now => {
      const raw = length ? Math.max(0, Math.min(1, (now - start) / length)) : 1, k = raw < .5 ? 4 * raw ** 3 : 1 - (-2 * raw + 2) ** 3 / 2;
      if (S.swap) swap(k); else { const P = {}; for (const q in goal) if (q !== 'y') P[q] = from ? mix(from[q], goal[q], k) : goal[q]; shown = P; reveal = grow ? raw : 1; paint(P, S, grow ? 1 : k); }
      if (raw < 1) frame = requestAnimationFrame(tick);
    };
    tick(start);
  }
  const words = document.querySelector('.am-words');
  function pause() { clearTimeout(timer); timer = 0; $('am-play').textContent = t('Assistir', 'Play'); words.setAttribute('aria-live', 'polite'); }
  function stop() { auto = false; pause(); }
  // Tempo de cada passo conforme o tamanho do texto.
  function next() {
    timer = setTimeout(() => { if (step === STEPS.length - 1) return stop(); show(step + 1); next(); }, 2600 + STEPS[step].text.length * 32);
  }
  function play() {
    if (timer) return;
    words.setAttribute('aria-live', 'off'); $('am-play').textContent = t('Pausar', 'Pause');
    if (step === 0 || step === STEPS.length - 1) show(0, false, true);
    next();
  }
  $('am-next').addEventListener('click', () => { stop(); show(step === STEPS.length - 1 ? 0 : step + 1); });
  $('am-back').addEventListener('click', () => { stop(); show(step - 1); });
  $('am-play').addEventListener('click', () => {
    if (timer) stop(); else play();
  });
  $('am-demo').addEventListener('keydown', e => { if (e.key === 'ArrowRight') { stop(); show(step + 1); } if (e.key === 'ArrowLeft') { stop(); show(step - 1); } });
  $('am-ask').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    guess = b.textContent.toLowerCase(); $('am-ask').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    pause(); auto = true; show(0, true); $('am-demo').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  }));
  show(0, true);
  whenSeen(box, () => { if (auto) play(); }, pause);
  let width = innerWidth; addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; shown = null; show(step, true); } });
})();
