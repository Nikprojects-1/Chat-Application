/* NexusChat - Rooms Module */
const RoomsModule = {
  init() {
    this.renderRooms();
    this.renderCategories();
    this.bindFilters();
  },

  renderRooms(filter = '', category = 'all') {
    const grid = document.getElementById('rooms-grid');
    if (!grid) return;

    let rooms = DemoData.rooms;
    if (filter) rooms = rooms.filter(r => r.name.toLowerCase().includes(filter.toLowerCase()));
    if (category !== 'all') rooms = rooms.filter(r => r.type === category);

    grid.innerHTML = rooms.map(r => `
      <div class="glass-card room-card" data-room-id="${r.id}">
        <div class="room-card-header">
          <div class="avatar avatar-lg" style="background:${r.color}">${r.initials}</div>
          <div style="flex:1">
            <h4>${App.escapeHtml(r.name)}</h4>
            <span class="badge badge-primary">${r.type}</span>
          </div>
          ${r.pinned ? '<span title="Pinned">📌</span>' : ''}
        </div>
        <p class="text-sm text-muted mb-2">${App.escapeHtml(r.description)}</p>
        <div class="room-card-meta">
          <span class="badge badge-accent">${r.members} members</span>
          <span class="badge badge-success">${r.online} online</span>
          <span class="text-xs text-muted">${r.lastActivity}</span>
        </div>
        <div class="flex justify-between mt-3">
          <span class="text-xs text-muted">${r.messagesToday} msgs today</span>
          <a href="room-details.html?id=${r.id}" class="btn btn-sm btn-primary">Open</a>
        </div>
      </div>
    `).join('');
  },

  renderCategories() {
    const cats = ['all', ...new Set(DemoData.rooms.map(r => r.type))];
    const container = document.getElementById('room-categories');
    if (!container) return;

    container.innerHTML = cats.map(c => `
      <button class="filter-chip ${c === 'all' ? 'active' : ''}" data-category="${c}">
        ${c === 'all' ? 'All Rooms' : c}
      </button>
    `).join('');

    container.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        container.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        this.renderRooms(document.getElementById('room-search')?.value || '', chip.dataset.category);
      });
    });
  },

  bindFilters() {
    document.getElementById('room-search')?.addEventListener('input', (e) => {
      const active = document.querySelector('#room-categories .filter-chip.active');
      this.renderRooms(e.target.value, active?.dataset.category || 'all');
    });
  },

  renderRoomDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'room_1';
    const room = DemoData.rooms.find(r => r.id === id) || DemoData.rooms[0];
    const title = document.getElementById('room-title');
    if (title) title.textContent = room.name;

    const members = document.getElementById('room-members');
    if (members) {
      members.innerHTML = DemoData.users.slice(0, room.members > 20 ? 20 : room.members).map(u => `
        <div class="flex items-center gap-3 mb-3">
          ${App.renderAvatar(u, 'avatar-sm')}
          <div><strong class="text-sm">${App.escapeHtml(u.name)}</strong>
          <div class="text-xs text-muted">${u.status}</div></div>
        </div>
      `).join('');
    }

    const activity = document.getElementById('room-activity');
    if (activity) {
      activity.innerHTML = DemoData.activityLog.slice(0, 15).map(a => `
        <div class="activity-item">
          <div class="activity-icon" style="background:rgba(124,58,237,0.2)">${a.icon}</div>
          <div><strong>${App.escapeHtml(a.user)}</strong> ${a.action} <em>${App.escapeHtml(a.target)}</em>
          <div class="text-xs text-muted">${a.time}</div></div>
        </div>
      `).join('');
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('rooms-grid')) RoomsModule.init();
  if (document.getElementById('room-title')) RoomsModule.renderRoomDetails();
});
