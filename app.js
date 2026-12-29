(() => {
  const grid = document.getElementById('peopleGrid');
  const sourceList = document.getElementById('sourcesList');
  const dialog = document.getElementById('profileDialog');
  const profileContent = document.getElementById('profileContent');
  const search = document.getElementById('searchPeople');
  const filter = document.getElementById('conflictFilter');
  const count = document.getElementById('peopleCount');
  const sourcePersonFilter = document.getElementById('sourcePersonFilter');
  const sourceWarFilter = document.getElementById('sourceWarFilter');
  const sourceTypeFilter = document.getElementById('sourceTypeFilter');
  const sourceCount = document.getElementById('sourceCount');
  const tabs = [...document.querySelectorAll('[data-view]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const sourceById = id => SOURCES.find(s => s.id === id);

  function renderPeople() {
    const q = search.value.trim().toLowerCase();
    const f = filter.value;
    const found = PEOPLE.filter(p => (!f || p.conflict === f) &&
      [p.name,p.id,p.service_number,p.relationship,p.branch].join(' ').toLowerCase().includes(q));
    count.textContent = `${found.length} ${found.length === 1 ? 'person' : 'people'}`;
    grid.innerHTML = found.map(p => `
      <a class="person-card" href="#person-${encodeURIComponent(p.id)}" data-person="${esc(p.id)}">
        <div class="card-top"><span class="person-id">${esc(p.id)}</span><span class="service-era">${p.conflict === 'WWI' ? '1914—1918' : p.conflict === 'WWII' ? '1939—1945' : 'FAMILY'}</span></div>
        <h3>${esc(p.reference_name || p.name)}</h3>
        <p class="card-number">${esc(p.service_number)}</p>
        <div class="card-bottom"><span>${esc(p.relationship)}</span><span class="card-arrow">↗</span></div>
      </a>`).join('') || '<div class="empty-state">No matching people found.</div>';
  }

  function renderSources() {
    const personId = sourcePersonFilter.value, war = sourceWarFilter.value, docType = sourceTypeFilter.value;
    const visibleSources = SOURCES.filter(s => !s.hidden_in_register);
    const filtered = visibleSources.filter(s => (!personId || s.people.includes(personId)) && (!war || s.war === war) && (!docType || s.document_type === docType));
    sourceCount.textContent = `${filtered.length} of ${visibleSources.length} sources`;
    sourceList.innerHTML = filtered.map(s => {
      const names = s.people.map(id => { const p = PEOPLE.find(person => person.id === id); return p?.reference_name || p?.name; }).filter(Boolean);
      const isPdf = /\.pdf($|\?)/i.test(s.file);
      const related = (s.related_images || []).map(image => `<a href="${esc(image.file)}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:12px;margin-top:14px;padding:10px;border-left:2px solid var(--accent);background:rgba(120,100,70,.07);text-decoration:none;color:inherit;max-width:440px"><img src="${esc(image.file)}" alt="${esc(image.label)}" style="width:88px;height:112px;flex:0 0 88px;object-fit:contain;border:0"><span><b>${esc(image.label)}</b><small style="display:block">${esc(image.person)}</small><small style="display:block">Enhanced portrait crop from the full newspaper page above · same SLQ OneSearch source</small></span></a>`).join('');
      return `<article class="source-row"><span class="source-ref">${esc(s.id)}</span><div class="source-info"><h3>${esc(s.title)}</h3><p>${esc(s.document_type || s.type)} · ${esc(s.war || '')}${names.length ? ' · ' + esc(names.join(', ')) : ''}</p><small class="source-citation">${esc(s.citation || '')}</small>${related ? `<div style="display:flex;flex-wrap:wrap;gap:12px">${related}</div>` : ''}</div><div class="source-actions">${s.file ? `<a class="source-open" href="${esc(s.file)}" target="_blank" rel="noopener">${isPdf ? 'View document' : 'View full page'} <span>↗</span></a>` : !s.external_url ? '<span class="source-open muted">Citation only</span>' : ''}${s.external_url ? `<a class="source-open" href="${esc(s.external_url)}" target="_blank" rel="noopener">${esc(s.external_label || "Open external source")} ↗</a>` : ''}</div></article>`;
    }).join('');
  }

  function awardDisplay(p) {
    return (p.ribbons || []).map(([name, key]) => ({name, award: AWARDS[key]}));
  }

  function openProfile(id) {
    const p = PEOPLE.find(person => person.id === id);
    if (!p) return;
    const linked = SOURCES.filter(s => !s.hidden_in_register && (p.sources || []).includes(s.id));
    const awardList = awardDisplay(p);
    const awardRows = awardList.map(item => `<li>${item.award?.url
      ? `<a href="${esc(item.award.url)}" target="_blank" rel="noopener">${esc(item.name)}<span>↗</span></a>`
      : `<span>${esc(item.name)}</span>`}</li>`).join('');

    const ribbonItems = awardList.map(item => {
      if (!item || !item.award?.ribbon_url) return '';
      const href = item.award?.url || '#';
      return `<a class="ribbon-link" href="${esc(href)}" ${href !== '#' ? 'target="_blank" rel="noopener"' : ''} title="${esc(item.name)}" aria-label="Open ${esc(item.name)} award information">
        <img src="${esc(item.award.ribbon_url)}" alt="${esc(item.name)} ribbon" loading="lazy" referrerpolicy="no-referrer">
      </a>`;
    }).filter(Boolean);

    // Mounted display: each row has four bars; the shorter top row is centred.
    const rows = [];
    if (ribbonItems.length) {
      const firstRowSize = ribbonItems.length % 4 || 4;
      rows.push(ribbonItems.slice(0, firstRowSize));
      for (let i = firstRowSize; i < ribbonItems.length; i += 4) rows.push(ribbonItems.slice(i, i + 4));
    }
    const rack = rows.map(row => `<div class="ribbon-row">${row.join('')}</div>`).join('');
    const details = [
      ['Service number', p.service_number], ['Conflict', p.conflict === 'WWI' ? 'First World War' : p.conflict === 'WWII' ? 'Second World War' : 'Family profile'],
      ['Family relationship', p.relationship], ['Family branch', p.branch], ['Archive ID', p.id]
    ];
    if (p.formal_name) details.splice(1, 0, ['Formal name in some records', p.formal_name]);
    profileContent.innerHTML = `
      <div class="profile-kicker">${esc(p.branch)} FAMILY · ${esc(p.conflict === 'FAMILY' ? 'FAMILY PROFILE' : p.conflict)}</div>
      <h2 id="profileName">${esc(p.name)}</h2>
      <p class="profile-subtitle">${esc(p.relationship)} <span>·</span> ${esc(p.service_number)}</p>
      <div class="profile-columns">
        <div class="profile-main">
          <section class="profile-card"><p class="eyebrow">BIOGRAPHY</p><p class="biography">${esc(p.summary)}</p>
            <dl class="detail-list">${details.map(([k,v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          </section>
          ${(p.photos || []).length ? `<section class="profile-card"><div class="block-heading"><p class="eyebrow">PHOTOGRAPHIC RECORD</p><h3>Portraits under review</h3></div><div class="photo-gallery">${p.photos.map(photo => `<a href="${esc(photo.file)}" target="_blank" rel="noopener"><img src="${esc(photo.file)}" alt="${esc(photo.caption)}"><p>${esc(photo.caption)} · ${esc(photo.source)}</p></a>`).join('')}</div>${p.photo_note ? `<p class="photo-note">${esc(p.photo_note)}</p>` : ''}</section>` : ''}
          <section class="profile-card"><div class="block-heading"><p class="eyebrow">DOCUMENTARY RECORD</p><h3>Sources</h3></div>
            ${linked.length ? linked.map(s => { const href = s.file || s.external_url; return `<a class="profile-source" href="${esc(href || '#')}" ${href ? 'target="_blank" rel="noopener"' : ''}><span class="source-ref">${esc(s.id)}</span><span><b>${esc(s.title)}</b><small>${esc(s.document_type || s.type)}</small><small>${esc(s.citation || '')}</small></span>${href ? '<span class="out-arrow">↗</span>' : ''} </a>`; }).join('') : '<p class="muted">No source documents are currently linked.</p>'}
          </section>
        </div>
        ${awardList.length ? `<div class="profile-side">
          <section class="awards-card"><div class="awards-head"><div><p class="eyebrow">SERVICE HONOURS</p><h3>Awards</h3></div></div>
            <ol class="award-list">${awardList.map(item=>`<li>${item.award?.url ? `<a href="${esc(item.award.url)}" target="_blank" rel="noopener">${esc(item.name)}<span>↗</span></a>` : esc(item.name)}</li>`).join('')}</ol>
            <div class="ribbon-caption">RIBBON DISPLAY</div><div class="ribbon-rack">${rack}</div>
          </section>
        </div>` : ''}
      </div>`;
    dialog.classList.add('is-open');
    dialog.setAttribute('aria-hidden','false');
    document.body.classList.add('dialog-open');
    document.querySelector('.dialog-close').focus();
  }

  function closeProfile() {
    dialog.classList.remove('is-open');
    dialog.setAttribute('aria-hidden','true');
    document.body.classList.remove('dialog-open');
    if (location.hash.startsWith('#person-')) history.replaceState(null,'', '#people');
  }

  grid.addEventListener('click', event => {
    const link = event.target.closest('[data-person]');
    if (!link) return;
    event.preventDefault();
    const id = link.dataset.person;
    history.replaceState(null, '', `#person-${encodeURIComponent(id)}`);
    openProfile(id);
  });
  document.addEventListener('click', event => {
    if (event.target.closest('[data-close]')) closeProfile();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dialog.classList.contains('is-open')) closeProfile();
  });
  document.addEventListener('click', event => {
    const tab = event.target.closest('[data-view]');
    if (!tab) return;
    const view = tab.dataset.view;
    tabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    panels.forEach(panel => {
      const active = panel.dataset.panel === view;
      panel.hidden = !active;
      panel.style.display = active ? 'block' : 'none';
    });
    history.replaceState(null, '', view === 'sources' ? '#sources' : '#people');
    window.scrollTo({top:0,behavior:'smooth'});
  });
  search.addEventListener('input', renderPeople);
  sourcePersonFilter.addEventListener('change', renderSources);
  sourceWarFilter.addEventListener('change', renderSources);
  sourceTypeFilter.addEventListener('change', renderSources);
  filter.addEventListener('change', renderPeople);
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#person-')) openProfile(decodeURIComponent(location.hash.slice(8)));
  });

  sourcePersonFilter.innerHTML += PEOPLE.map(p => `<option value="${esc(p.id)}">${esc(p.reference_name || p.name)} · ${esc(p.service_number)}</option>`).join('');
  sourceTypeFilter.innerHTML += [...new Set(SOURCES.map(s => s.document_type).filter(Boolean))].sort().map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
  renderPeople();
  renderSources();
  if (location.hash === '#sources' || location.hash === '#people') {
    const view = location.hash.slice(1);
    tabs.forEach(tab => {
      const active = tab.dataset.view === view;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    panels.forEach(panel => {
      const active = panel.dataset.panel === view;
      panel.hidden = !active;
      panel.style.display = active ? 'block' : 'none';
    });
  } else {
    panels.forEach(panel => {
      const active = panel.dataset.panel === 'people';
      panel.hidden = !active;
      panel.style.display = active ? 'block' : 'none';
    });
  }
  if (location.hash.startsWith('#person-')) openProfile(decodeURIComponent(location.hash.slice(8)));
})();