/* NexusChat - Search Module */
const SearchModule = {
  init() {
    this.bindSearch();
    this.renderSuggestions();
  },

  bindSearch() {
    const input = document.getElementById('global-search');
    const results = document.getElementById('search-results');
    if (!input || !results) return;

    let debounce;
    input.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => this.search(input.value, results), 300);
    });

    document.querySelectorAll('.filter-chip[data-search-type]').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip[data-search-type]').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.search(input.value, results, chip.dataset.searchType);
      });
    });
  },

  search(query, container, type = 'all') {
    if (!query || query.length < 2) {
      container.innerHTML = '<p class="text-muted">Type at least 2 characters to search...</p>';
      return;
    }

    const q = query.toLowerCase();
    let results = [];

    if (type === 'all' || type === 'messages') {
      results.push(...DemoData.searchIndex
        .filter(i => i.text && i.text.toLowerCase().includes(q))
        .slice(0, 30)
        .map(i => ({ type: 'message', ...i })));
    }
    if (type === 'all' || type === 'users') {
      results.push(...DemoData.users
        .filter(u => u.name.toLowerCase().includes(q))
        .slice(0, 15)
        .map(u => ({ type: 'user', ...u })));
    }
    if (type === 'all' || type === 'rooms') {
      results.push(...DemoData.rooms
        .filter(r => r.name.toLowerCase().includes(q))
        .slice(0, 15)
        .map(r => ({ type: 'room', ...r })));
    }

    if (!results.length) {
      container.innerHTML = '<p class="text-muted">No results found.</p>';
      return;
    }

    container.innerHTML = results.map(r => {
      if (r.type === 'message' || r.text) {
        const highlighted = App.escapeHtml(r.text).replace(
          new RegExp(`(${query})`, 'gi'),
          '<span class="search-highlight">$1</span>'
        );
        return `<div class="search-result-item glass-card">
          <div class="text-sm text-muted">${r.chatName || 'Chat'}</div>
          <p>${highlighted}</p>
          <span class="text-xs text-muted">${r.time || ''}</span>
        </div>`;
      }
      if (r.type === 'user' || r.name) {
        return `<div class="search-result-item glass-card flex items-center gap-3">
          <div class="avatar" style="background:${r.color}">${r.initials}</div>
          <div><strong>${App.escapeHtml(r.name)}</strong>
          <div class="text-xs text-muted">${r.status} · ${r.role || 'Member'}</div></div>
        </div>`;
      }
      return `<div class="search-result-item glass-card">
        <strong>${App.escapeHtml(r.name)}</strong>
        <div class="text-xs text-muted">${r.type} · ${r.members} members</div>
      </div>`;
    }).join('');
  },

  renderSuggestions() {
    const el = document.getElementById('search-suggestions');
    if (!el) return;
    const suggestions = ['project update', 'meeting', 'design mockup', 'deployment', 'analytics'];
    el.innerHTML = suggestions.map(s =>
      `<button class="filter-chip" onclick="document.getElementById('global-search').value='${s}';document.getElementById('global-search').dispatchEvent(new Event('input'))">${s}</button>`
    ).join('');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('global-search')) SearchModule.init();
});
