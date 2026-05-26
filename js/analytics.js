/* NexusChat - Analytics Module */
const AnalyticsModule = {
  init() {
    this.renderStats();
    this.renderBarChart();
    this.renderLineChart();
    this.renderTopRooms();
    this.renderCircularProgress();
  },

  renderStats() {
    const data = DemoData.analytics;
    const container = document.getElementById('analytics-stats');
    if (!container) return;

    const stats = [
      { label: 'Messages Sent', value: data.messagesSent.toLocaleString(), icon: '💬', color: 'purple' },
      { label: 'Active Users', value: data.activeUsers, icon: '👥', color: 'cyan' },
      { label: 'Group Activity', value: `${data.groupActivity}%`, icon: '📊', color: 'green' },
      { label: 'Media Shared', value: data.mediaShared.toLocaleString(), icon: '🖼️', color: 'orange' }
    ];

    container.innerHTML = stats.map(s => `
      <div class="glass-card quick-stat">
        <div class="quick-stat-icon ${s.color}">${s.icon}</div>
        <div>
          <div class="quick-stat-value">${s.value}</div>
          <div class="quick-stat-label">${s.label}</div>
        </div>
      </div>
    `).join('');
  },

  renderBarChart() {
    const chart = document.getElementById('bar-chart');
    if (!chart) return;

    const max = Math.max(...DemoData.analytics.weeklyMessages.map(d => d.count));
    chart.innerHTML = DemoData.analytics.weeklyMessages.map(d => {
      const h = (d.count / max) * 180;
      return `<div class="bar" style="height:${h}px" title="${d.count} messages">
        <span class="bar-label">${d.day}</span>
      </div>`;
    }).join('');
  },

  renderLineChart() {
    const svg = document.getElementById('line-chart');
    if (!svg) return;

    const data = DemoData.analytics.userGrowth;
    const w = 400, h = 180, pad = 20;
    const max = Math.max(...data);
    const points = data.map((v, i) => {
      const x = pad + (i / (data.length - 1)) * (w - pad * 2);
      const y = h - pad - (v / max) * (h - pad * 2);
      return `${x},${y}`;
    }).join(' ');

    svg.innerHTML = `
      <svg class="line-chart-svg" viewBox="0 0 ${w} ${h}">
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="#7C3AED" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <polygon points="${pad},${h-pad} ${points} ${w-pad},${h-pad}" fill="url(#lineGrad)"/>
        <polyline points="${points}" fill="none" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>
        ${data.map((v, i) => {
          const x = pad + (i / (data.length - 1)) * (w - pad * 2);
          const y = h - pad - (v / max) * (h - pad * 2);
          return `<circle cx="${x}" cy="${y}" r="4" fill="#06B6D4"/>`;
        }).join('')}
      </svg>
    `;
  },

  renderTopRooms() {
    const list = document.getElementById('top-rooms-list');
    if (!list) return;

    list.innerHTML = DemoData.analytics.topRooms.map((r, i) => `
      <div class="flex items-center gap-3" style="padding:0.75rem 0;border-bottom:1px solid var(--border)">
        <span class="text-muted">#${i + 1}</span>
        <div style="flex:1">
          <strong class="text-sm">${App.escapeHtml(r.name)}</strong>
          <div class="text-xs text-muted">${r.messages.toLocaleString()} messages · ${r.members} members</div>
        </div>
        <span class="badge ${r.growth >= 0 ? 'badge-success' : 'badge-danger'}">${r.growth >= 0 ? '+' : ''}${r.growth}%</span>
      </div>
    `).join('');
  },

  renderCircularProgress() {
    document.querySelectorAll('[data-progress]').forEach(el => {
      const p = el.dataset.progress;
      el.style.setProperty('--progress', p);
      const span = el.querySelector('span');
      if (span) span.textContent = `${p}%`;
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('analytics-stats')) AnalyticsModule.init();
});
