
async function loadWorkingPapers(lang){
  const base = lang === 'en' ? '../' : '';
  const response = await fetch(base + 'data/ssrn_papers.json', { cache: 'no-cache' });
  const data = await response.json();
  const list = document.getElementById('working-paper-list');
  if(!list) return;

  const labels = {
    pt: { proceedings:'Anais (resumo)', program:'Programação ANPCONT', abstract:'Ver resumo', hide:'Ocultar resumo', ssrn:'SSRN', doi:'DOI', year:'Working Paper' },
    en: { proceedings:'Proceedings (abstract)', program:'ANPCONT program', abstract:'Show abstract', hide:'Hide abstract', ssrn:'SSRN', doi:'DOI', year:'Working Paper' }
  }[lang];

  function slug(text){
    return text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  }

  list.innerHTML = data.papers.map((p, i) => {
    const id = 'wp-abstract-' + i;
    const abstractText = lang === 'en' ? p.abstract_en : p.abstract_pt;
    const venue = lang === 'en' ? p.venue_en : p.venue_pt;
    const safeSlug = slug(p.title);
    return `
      <article class="wp-item">
        <div class="wp-meta">${labels.year} · ${p.year}</div>
        <h2 class="wp-title">${p.title}</h2>
        <div class="wp-authors">${p.authors}</div>
        ${venue ? `<div class="wp-authors"><em>${venue}</em></div>` : ''}
        <div class="wp-actions">
          <button type="button" onclick="toggleWPAbstract('${id}', this, '${labels.abstract}', '${labels.hide}')">${labels.abstract}</button>
          ${p.pdf ? `<a href="${/^https?:/.test(p.pdf) ? p.pdf : base + p.pdf}" target="_blank" rel="noopener" data-goatcounter-click="wp-pdf-${safeSlug}">PDF</a>` : ''}
          ${p.program ? `<a href="${p.program}" target="_blank" rel="noopener" data-goatcounter-click="wp-program-${safeSlug}">${labels.program}</a>` : ''}
          ${p.proceedings ? `<a href="${p.proceedings}" target="_blank" rel="noopener" data-goatcounter-click="wp-proceedings-${safeSlug}">${labels.proceedings}</a>` : ''}
          ${p.ssrn ? `<a href="${p.ssrn}" target="_blank" rel="noopener" data-goatcounter-click="wp-ssrn-${safeSlug}">${labels.ssrn}</a>` : ''}
          ${p.doi ? `<a href="${p.doi}" target="_blank" rel="noopener" data-goatcounter-click="wp-doi-${safeSlug}">${labels.doi}</a>` : ''}
        </div>
        <div id="${id}" class="wp-abstract">${abstractText}</div>
      </article>
    `;
  }).join('');
}

function toggleWPAbstract(id, btn, showLabel, hideLabel){
  const el = document.getElementById(id);
  if(!el) return;
  const open = el.classList.toggle('open');
  btn.textContent = open ? hideLabel : showLabel;
}
