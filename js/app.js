/* NexusChat - Core Application */
const App = {
  init() {
    this.initParticles();
    this.initSidebar();
    this.initReveal();
    this.initTheme();
    this.initToasts();
    this.setActiveNav();
    this.initKeyboardShortcuts();
    this.checkOffline();
  },

  initParticles() {
    const container = document.querySelector('.particles');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = `${Math.random() * 100}%`;
      p.style.top = `${Math.random() * 100}%`;
      p.style.animationDelay = `${Math.random() * 15}s`;
      p.style.animationDuration = `${10 + Math.random() * 10}s`;
      container.appendChild(p);
    }
  },

  initSidebar() {
    const btn = document.querySelector('.mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    if (!btn || !sidebar) return;

    btn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay?.classList.toggle('active');
    });
    overlay?.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  },

  initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  },

  initTheme() {
    const saved = localStorage.getItem('nexuschat-theme') || 'default';
    document.documentElement.setAttribute('data-theme', saved === 'default' ? '' : saved);
    document.querySelectorAll('[data-theme-select]').forEach(el => {
      el.addEventListener('click', () => {
        const theme = el.dataset.themeSelect;
        document.documentElement.setAttribute('data-theme', theme === 'default' ? '' : theme);
        localStorage.setItem('nexuschat-theme', theme);
        document.querySelectorAll('.theme-card').forEach(c => c.classList.remove('selected'));
        el.classList.add('selected');
        this.showToast('Theme updated', 'Your theme preference has been saved.');
      });
    });
  },

  initToasts() {
    if (!document.querySelector('.toast-container')) {
      const c = document.createElement('div');
      c.className = 'toast-container';
      document.body.appendChild(c);
    }
  },

  showToast(title, message, icon = '✨') {
    const container = document.querySelector('.toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span><div><strong>${title}</strong><p class="text-sm text-muted">${message}</p></div>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'slide-in-right 0.3s ease reverse';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  },

  setActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  },

  initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        window.location.href = 'search.html';
      }
      if (e.ctrlKey && e.key === ',') {
        e.preventDefault();
        window.location.href = 'settings.html';
      }
    });
  },

  checkOffline() {
    const update = () => {
      let banner = document.querySelector('.offline-banner');
      if (!navigator.onLine) {
        if (!banner) {
          banner = document.createElement('div');
          banner.className = 'offline-banner';
          banner.textContent = 'You are offline. Messages will sync when reconnected.';
          document.body.prepend(banner);
        }
      } else banner?.remove();
    };
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    update();
  },

  formatTime(date) {
    return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },

  renderAvatar(user, size = '') {
    const cls = size ? `avatar ${size}` : 'avatar';
    const status = user.status ? `<span class="status-dot ${user.status}"></span>` : '';
    return `<div class="${cls}" style="background:${user.color}">${user.initials}${status}</div>`;
  },

  getSidebarHTML(activePage = '') {
    const pages = [
      { section: 'Main', links: [
        { href: 'dashboard.html', icon: '📊', label: 'Dashboard' },
        { href: 'chats.html', icon: '💬', label: 'Messages', badge: 12 },
        { href: 'rooms.html', icon: '🏠', label: 'Rooms' },
        { href: 'contacts.html', icon: '👥', label: 'Contacts' }
      ]},
      { section: 'Communication', links: [
        { href: 'calls.html', icon: '📞', label: 'Calls' },
        { href: 'notifications.html', icon: '🔔', label: 'Notifications', badge: 24 },
        { href: 'status.html', icon: '⭕', label: 'Status' },
        { href: 'ai-assistant.html', icon: '🤖', label: 'AI Assistant' }
      ]},
      { section: 'Media & Files', links: [
        { href: 'media.html', icon: '🖼️', label: 'Media Gallery' },
        { href: 'shared-files.html', icon: '📁', label: 'Shared Files' },
        { href: 'search.html', icon: '🔍', label: 'Search' }
      ]},
      { section: 'More', links: [
        { href: 'analytics.html', icon: '📈', label: 'Analytics' },
        { href: 'workspace.html', icon: '💼', label: 'Workspace' },
        { href: 'community.html', icon: '🌐', label: 'Community' },
        { href: 'archived.html', icon: '📦', label: 'Archived' },
        { href: 'starred.html', icon: '⭐', label: 'Starred' },
        { href: 'meeting.html', icon: '📅', label: 'Meetings' },
        { href: 'settings.html', icon: '⚙️', label: 'Settings' },
        { href: 'themes.html', icon: '🎨', label: 'Themes' },
        { href: 'security.html', icon: '🔒', label: 'Security' },
        { href: 'profile.html', icon: '👤', label: 'Profile' }
      ]}
    ];

    let nav = '';
    pages.forEach(s => {
      nav += `<div class="nav-section"><div class="nav-section-title">${s.section}</div>`;
      s.links.forEach(l => {
        const active = activePage === l.href ? 'active' : '';
        const badge = l.badge ? `<span class="nav-badge">${l.badge}</span>` : '';
        nav += `<a href="${l.href}" class="nav-link ${active}"><span class="icon">${l.icon}</span>${l.label}${badge}</a>`;
      });
      nav += '</div>';
    });
    return nav;
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
