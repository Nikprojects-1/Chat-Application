/* NexusChat - Notifications Module */
const NotificationsModule = {
  init() {
    this.renderList();
    this.renderDropdown();
    this.bindFilters();
    this.startLiveNotifications();
  },

  renderList(filter = 'all') {
    const list = document.getElementById('notification-list');
    if (!list) return;

    let notifs = DemoData.notifications;
    if (filter !== 'all') notifs = notifs.filter(n => n.type === filter);

    list.innerHTML = notifs.map(n => `
      <div class="notification-item ${n.read ? '' : 'unread'}" data-id="${n.id}">
        <div class="notification-icon" style="background:${n.color}22">${n.icon}</div>
        <div class="notification-content">
          <div class="notification-title">${App.escapeHtml(n.title)}</div>
          <div class="notification-text">${App.escapeHtml(n.text)}</div>
          <div class="notification-time">${n.time}</div>
        </div>
        ${!n.read ? '<span class="badge badge-primary">New</span>' : ''}
      </div>
    `).join('');

    list.querySelectorAll('.notification-item').forEach(item => {
      item.addEventListener('click', () => {
        const n = DemoData.notifications.find(x => x.id === item.dataset.id);
        if (n) n.read = true;
        item.classList.remove('unread');
      });
    });
  },

  renderDropdown() {
    const dropdown = document.getElementById('notif-dropdown-list');
    if (!dropdown) return;

    dropdown.innerHTML = DemoData.notifications.slice(0, 8).map(n => `
      <div class="notification-item ${n.read ? '' : 'unread'}">
        <div class="notification-icon" style="background:${n.color}22">${n.icon}</div>
        <div class="notification-content">
          <div class="notification-title">${App.escapeHtml(n.title)}</div>
          <div class="notification-text truncate">${App.escapeHtml(n.text.slice(0, 50))}</div>
        </div>
      </div>
    `).join('');
  },

  bindFilters() {
    document.querySelectorAll('[data-notif-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-notif-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderList(btn.dataset.notifFilter);
      });
    });

    document.getElementById('mark-all-read')?.addEventListener('click', () => {
      DemoData.notifications.forEach(n => n.read = true);
      this.renderList();
      App.showToast('All read', 'All notifications marked as read.');
    });
  },

  startLiveNotifications() {
    if (!document.querySelector('.toast-container')) return;
    const msgs = ['New message in Dev Squad', 'You were mentioned', 'Incoming voice call', 'File shared with you'];
    let i = 0;
    setInterval(() => {
      if (Math.random() > 0.7) {
        App.showToast('Notification', msgs[i % msgs.length], '🔔');
        i++;
      }
    }, 15000);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('notification-list') || document.getElementById('notif-dropdown-list')) {
    NotificationsModule.init();
  }
});
