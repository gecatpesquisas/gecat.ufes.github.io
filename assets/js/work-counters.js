/* Contador discreto de acessos e downloads por trabalho (GoatCounter).
   Eventos: "acesso-<id>" (resumo ou link aberto) e "download-<id>" (PDF aberto).
   Exige, no painel do GoatCounter, a opção "Allow adding visitor counts on your website".
   Enquanto ela estiver desligada, nada aparece na página. */
(function () {
  const BASE = 'https://gecat.goatcounter.com/counter/';
  const TEXT = {
    pt: { acesso: ['acesso', 'acessos'], download: ['download', 'downloads'], locale: 'pt-BR',
          tip: 'Acessos: visitas que abriram o resumo ou um link deste trabalho. Downloads: visitas que abriram o PDF.' },
    en: { acesso: ['view', 'views'], download: ['download', 'downloads'], locale: 'en-US',
          tip: 'Views: visits that opened the abstract or a link of this work. Downloads: visits that opened the PDF.' }
  };
  const ICON = {
    acesso: '<path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z"/><circle cx="8" cy="8" r="2"/>',
    download: '<path d="M8 2.5v7.5M4.8 7 8 10.2 11.2 7M3 13h10"/>'
  };
  const lang = document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'pt';
  const totals = {};       // chave -> Promise com o total
  const clicked = {};      // chave -> 1 se já clicado nesta página
  let enabled = null;      // Promise<boolean>

  function slug(text) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function read(path) {
    // O "t" muda a cada hora, para o navegador não reter resposta velha.
    // 404 também traz JSON com zero; bloqueio ou opção desligada rejeita.
    return fetch(BASE + encodeURIComponent(path) + '.json?t=' + Math.floor(Date.now() / 36e5))
      .then(r => { if (!r.ok && r.status !== 404) throw new Error(r.status); return r.json(); })
      .then(d => parseInt(String(d.count).replace(/\D/g, ''), 10) || 0);
  }
  function isEnabled() {
    return enabled || (enabled = read('TOTAL').then(() => true, () => false));
  }
  function total(key) {
    return totals[key] || (totals[key] = read(key).catch(() => 0));
  }
  function draw(el) {
    const kinds = el.dataset.kinds.split(' ');
    return isEnabled().then(ok => ok && Promise.all(kinds.map(k => total(k + '-' + el.dataset.work))).then(nums => {
      const t = TEXT[lang];
      el.innerHTML = kinds.map((k, i) => {
        const n = nums[i] + (clicked[k + '-' + el.dataset.work] || 0);
        return `<span><svg viewBox="0 0 16 16" aria-hidden="true">${ICON[k]}</svg>${n.toLocaleString(t.locale)} ${t[k][n === 1 ? 0 : 1]}</span>`;
      }).join('');
      el.title = t.tip;
      el.classList.add('is-ready');
    }));
  }

  const seen = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); draw(e.target.querySelector('.work-stats')); } });
  }, { rootMargin: '200px' });

  window.workCounters = {
    id: work => work.counter_id || slug(work.title),
    markup: (id, hasPdf) => `<div class="work-stats" data-work="${id}" data-kinds="acesso${hasPdf ? ' download' : ''}"></div>`,
    watch: root => root.querySelectorAll('.work-stats').forEach(el => seen ? seen.observe(el.closest('article')) : draw(el))
  };

  document.addEventListener('click', function (e) {
    const el = e.target.closest && e.target.closest('[data-work-event]');
    const card = el && el.closest('article');
    const stats = card && card.querySelector('.work-stats');
    if (!stats || !window.goatcounter || !window.goatcounter.count) return;
    const key = el.dataset.workEvent + '-' + stats.dataset.work;
    if (clicked[key]) return;
    clicked[key] = 1;
    window.goatcounter.count({ path: key, title: card.querySelector('.wp-title,.publication-title').textContent.trim(), event: true });
    draw(stats);
  });
})();
