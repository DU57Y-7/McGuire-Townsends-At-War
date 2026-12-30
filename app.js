(() => {
  const grid = document.getElementById('peopleGrid');
  const sourceList = document.getElementById('sourcesList');
  const dialog = document.getElementById('profileDialog');
  const profileContent = document.getElementById('profileContent');
  const nameSearch = document.getElementById('searchPeople');
  const numberSearch = document.getElementById('searchServiceNumber');
  const filter = document.getElementById('conflictFilter');
  const tierFilter = document.getElementById('tierFilter');
  const clearPeopleFilters = document.getElementById('clearPeopleFilters');
  const count = document.getElementById('peopleCount');
  const sourcePersonFilter = document.getElementById('sourcePersonFilter');
  const sourceWarFilter = document.getElementById('sourceWarFilter');
  const sourceTypeFilter = document.getElementById('sourceTypeFilter');
  const sourceClassFilter = document.getElementById('sourceClassFilter');
  const sourceCount = document.getElementById('sourceCount');
  const clearSourceFilters = document.getElementById('clearSourceFilters');
  const tabs = [...document.querySelectorAll('[data-view]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const sourceById = id => SOURCES.find(s => s.id === id);

  const tierLabels = {1:'Core family',2:'Spouses',3:'Descendants & cousins',4:'Extended family'};
  function renderPeople() {
    const nameQuery=nameSearch.value.trim().toLowerCase(), numberQuery=numberSearch.value.trim().toLowerCase();
    const conflict=filter.value, tier=tierFilter.value;
    const found=PEOPLE.filter(p=>(!conflict||p.conflict===conflict)&&(!tier||String(p.tier)===tier)&&(!nameQuery||[p.name,p.reference_name,p.formal_name].filter(Boolean).join(' ').toLowerCase().includes(nameQuery))&&(!numberQuery||String(p.service_number||'').toLowerCase().includes(numberQuery)));
    found.sort((a,b)=>a.tier-b.tier||(a.name||'').localeCompare(b.name||''));
    count.textContent=`${found.length} ${found.length===1?'person':'people'}`;
    const card=p=>`<a class="person-card" href="#person-${encodeURIComponent(p.id)}" data-person="${esc(p.id)}">
      <div class="card-top"><span class="person-id">${esc(p.id)}</span><span class="service-era">${p.conflict==='WWI'?'1914—1918':p.conflict==='WWII'?'1939—1945':'FAMILY'}</span></div>
      <h3>${esc(p.reference_name||p.name)}</h3><p class="card-number">${p.service_number && p.service_number !== '—' ? 'Service no. '+esc(p.service_number) : 'Family member'}</p>
      <div class="person-tags"><span class="person-tag tier-tag">Tier ${p.tier} · ${esc(tierLabels[p.tier]||'Unassigned')}</span></div>
      <div class="card-bottom"><span>${esc(p.relationship)}</span><span class="card-arrow">↗</span></div></a>`;
    grid.innerHTML=found.length ? '<div class="people-grid">'+found.map(card).join('')+'</div>' : '<div class="empty-state">No matching people found.</div>';
  }
  function updateSourcePersonOptions() {
    const war = sourceWarFilter.value;
    const relevantIds = new Set(SOURCES
      .filter(s => !s.hidden_in_register && (!war || s.war === war))
      .flatMap(s => s.people || []));
    const currentPerson = sourcePersonFilter.value;
    const relevantPeople = PEOPLE
      .filter(p => relevantIds.has(p.id))
      .sort((a, b) => (a.reference_name || a.name).localeCompare(b.reference_name || b.name));
    sourcePersonFilter.innerHTML = '<option value="">All people</option>' +
      relevantPeople.map(p => `<option value="${esc(p.id)}">${esc(p.reference_name || p.name)} · ${esc(p.service_number || 'Family member')}</option>`).join('');
    sourcePersonFilter.value = relevantIds.has(currentPerson) ? currentPerson : '';
  }

  function renderSources() {
    const personId = sourcePersonFilter.value, war = sourceWarFilter.value, docType = sourceTypeFilter.value, sourceClass = sourceClassFilter.value;
    const visibleSources = SOURCES.filter(s => !s.hidden_in_register);
    const filtered = visibleSources.filter(s => (!personId || s.people.includes(personId)) && (!war || s.war === war) && (!docType || s.document_type === docType || (s.additional_categories || []).includes(docType)) && (!sourceClass || s.source_class === sourceClass));
    sourceCount.textContent = `${filtered.length} of ${visibleSources.length} sources`;
    sourceList.innerHTML = filtered.map(s => {
      const names = s.people.map(id => { const p = PEOPLE.find(person => person.id === id); return p?.reference_name || p?.name; }).filter(Boolean);
      const isPdf = /\.pdf($|\?)/i.test(s.file);
      return `<article class="source-row"><span class="source-ref">${esc(s.id)}</span><div class="source-info"><h3>${esc(s.title)}</h3><p>${esc(s.document_type || s.type)} · ${esc(s.source_class || 'Unclassified')} source · ${esc(s.war || '')}${names.length ? ' · ' + esc(names.join(', ')) : ''}</p><small class="source-citation">${esc(s.citation || '')}</small></div><div class="source-actions">${s.file ? `<a class="source-open" href="${esc(s.file)}" target="_blank" rel="noopener">${'View Source'} <span>↗</span></a>` : !s.external_url ? '<span class="source-open muted">Citation only</span>' : ''}${s.external_url ? `<a class="source-open" href="${esc(s.external_url)}" target="_blank" rel="noopener">${ "View External Source" } ↗</a>` : ''}</div></article>`;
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
      ...(p.service_number && p.service_number !== '—' ? [['Service number', p.service_number]] : []), ['Conflict', p.conflict === 'WWI' ? 'First World War' : p.conflict === 'WWII' ? 'Second World War' : 'Family'],
      ['Family relationship', p.relationship], ['Family tier', `Tier ${p.tier} — ${tierLabels[p.tier] || 'Unassigned'}`], ['Family branch', p.branch], ['Archive ID', p.id]
    ];
    if (p.formal_name) details.splice(1, 0, ['Formal name in some records', p.formal_name]);
    profileContent.innerHTML = `
      <div class="profile-kicker">${esc(p.branch)} FAMILY · TIER ${p.tier} · ${tierLabels[p.tier] || 'FAMILY'}</div>
      <h2 id="profileName">${esc(p.name)}</h2>
      <p class="profile-subtitle">${esc(p.relationship)}${p.service_number && p.service_number !== '—' ? ` <span>·</span> ${esc(p.service_number)}` : ''}</p>
      <div class="profile-columns">
        <div class="profile-main">
          <section class="profile-card"><p class="eyebrow">BIOGRAPHY</p><p class="biography">${esc(p.summary)}</p>
            <dl class="detail-list">${details.map(([k,v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          </section>
          ${(p.photos || []).length ? `<section class="profile-card portrait-links"><div class="block-heading"><p class="eyebrow">PHOTOGRAPHIC RECORD</p><h3>Portraits</h3></div>${p.photos.map(photo => `<a class="profile-source" href="${esc(photo.file)}" target="_blank" rel="noopener"><span class="source-ref">${esc(photo.source_id || 'Photo')}</span><span><b>${esc(photo.caption)}</b><small>Open portrait source</small></span><span class="out-arrow">↗</span></a>`).join('')}</section>` : ''}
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
  sourcePersonFilter.addEventListener('change', renderSources);
  sourceWarFilter.addEventListener('change', () => {
    updateSourcePersonOptions();
    renderSources();
  });
  sourceTypeFilter.addEventListener('change', renderSources);
  sourceClassFilter.addEventListener('change', renderSources);
  clearSourceFilters.addEventListener('click', () => {
    sourcePersonFilter.value = '';
    sourceWarFilter.value = '';
    sourceTypeFilter.value = '';
    sourceClassFilter.value = '';
    renderSources();
  });
  nameSearch.addEventListener('input', renderPeople);
  numberSearch.addEventListener('input', renderPeople);
  filter.addEventListener('change', renderPeople);
  tierFilter.addEventListener('change', renderPeople);
  clearPeopleFilters.addEventListener('click', () => { nameSearch.value=''; numberSearch.value=''; filter.value=''; tierFilter.value=''; renderPeople(); });
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#person-')) openProfile(decodeURIComponent(location.hash.slice(8)));
  });

  updateSourcePersonOptions();
  sourceTypeFilter.innerHTML += [...new Set(SOURCES.flatMap(s => [s.document_type, ...(s.additional_categories || [])]).filter(Boolean))].sort().map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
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