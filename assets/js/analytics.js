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
