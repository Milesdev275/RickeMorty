const iconPulse = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ecdc4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`;
    const iconGlobe = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`;
    const iconPortal = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12a4 4 0 0 1 8 0"/><line x1="12" y1="8" x2="12" y2="8"/></svg>`;

    let page    = 1;
    let loading = false;
    let hasMore = true;

    const grid    = document.getElementById('grid');
    const btnLoad = document.getElementById('btnLoad');

    const statusLabel = (s) => {
      const map = { alive: 'Vivo', dead: 'Morto', unknown: 'Desconhecido' };
      return map[s.toLowerCase()] ?? s;
    };

    const statusClass = (s) => {
      const map = { alive: 'alive', dead: 'dead', unknown: 'unknown' };
      return map[s.toLowerCase()] ?? 'unknown';
    };

    const renderCard = (char) => `
      <div class="card">
        <img src="${char.image}" alt="${char.name}" loading="lazy" />
        <div class="card-body">
          <div class="card-name">${char.name}</div>
          <div class="card-meta">
            <div class="meta-row">
              ${iconPulse}
              <span>${statusLabel(char.status)}</span>
            </div>
            <div class="meta-row">
              ${iconGlobe}
              <span>${char.species}</span>
            </div>
            <div class="meta-row">
              ${iconPortal}
              <span>${char.origin.name}</span>
            </div>
          </div>
        </div>
      </div>`;

    const renderSkeletons = (n = 8) =>
      Array.from({ length: n }, () => `<div class="skeleton"></div>`).join('');

    const loadPage = async () => {
      if (loading || !hasMore) return;
      loading = true;
      btnLoad.disabled = true;
      btnLoad.textContent = 'carregando...';

      if (page === 1) grid.innerHTML = renderSkeletons();

      try {
        const res  = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);
        const data = await res.json();

        if (page === 1) grid.innerHTML = '';
        data.results.forEach(c => grid.insertAdjacentHTML('beforeend', renderCard(c)));

        hasMore = !!data.info.next;
        page++;
      } catch (e) {
        grid.innerHTML = `<p style="color:#666;padding:20px">Erro ao carregar. Tente novamente.</p>`;
      }

      loading = false;
      btnLoad.disabled = !hasMore;
      btnLoad.textContent = hasMore ? 'carregar mais' : 'fim dos personagens';
    };

    btnLoad.addEventListener('click', loadPage);
    loadPage();