/* Registra cliques em links com data-goatcounter-click, inclusive os criados
   depois do carregamento. O count.js marca os links que ele mesmo já cuida
   (data-goatcounter-bound); esses são ignorados para não contar duas vezes. */
document.addEventListener('click', function (e) {
  const link = e.target.closest && e.target.closest('[data-goatcounter-click]');
  if (!link || link.dataset.goatcounterBound || !window.goatcounter || !window.goatcounter.count) return;
  window.goatcounter.count({
    path: link.getAttribute('data-goatcounter-click'),
    title: link.getAttribute('data-goatcounter-title') || link.textContent.trim(),
    event: true
  });
});

/* Total de acessos do site, no rodapé (soma do GoatCounter desde abril de 2026).
   Se o contador não responder, o rodapé fica como está. */
document.addEventListener('DOMContentLoaded', function () {
  const footer = document.querySelector('.footer .wrap');
  if (!footer) return;
  const en = document.documentElement.lang.toLowerCase().startsWith('en');
  fetch('https://gecat.goatcounter.com/counter/TOTAL.json?t=' + Math.floor(Date.now() / 36e5))
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(d => {
      const n = parseInt(String(d.count).replace(/\D/g, ''), 10);
      if (!n) return;
      const line = document.createElement('div');
      line.className = 'site-total';
      line.textContent = en
        ? n.toLocaleString('en-US') + ' site views since April 2026'
        : n.toLocaleString('pt-BR') + ' acessos ao site desde abril de 2026';
      footer.appendChild(line);
    })
    .catch(() => {});
});
